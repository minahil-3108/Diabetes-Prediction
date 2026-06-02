import pickle as pkl
import os
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# ─── Database Configuration ───────────────────────────────────────────────────
script_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(script_dir, 'diabetes_predictions.db')
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ─── Database Model ───────────────────────────────────────────────────────────
class PredictionRecord(db.Model):
    __tablename__ = 'predictions'

    id             = db.Column(db.Integer, primary_key=True, autoincrement=True)
    pregnancies    = db.Column(db.Float, nullable=False)
    glucose        = db.Column(db.Float, nullable=False)
    blood_pressure = db.Column(db.Float, nullable=False)
    skin_thickness = db.Column(db.Float, nullable=False)
    insulin        = db.Column(db.Float, nullable=False)
    bmi            = db.Column(db.Float, nullable=False)
    dpf            = db.Column(db.Float, nullable=False)
    age            = db.Column(db.Float, nullable=False)
    result         = db.Column(db.String(200), nullable=False)
    created_at     = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id':             self.id,
            'pregnancies':    self.pregnancies,
            'glucose':        self.glucose,
            'blood_pressure': self.blood_pressure,
            'skin_thickness': self.skin_thickness,
            'insulin':        self.insulin,
            'bmi':            self.bmi,
            'dpf':            self.dpf,
            'age':            self.age,
            'result':         self.result,
            'created_at':     self.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }

# Create tables on startup
with app.app_context():
    db.create_all()

# ─── ML Model Loading ─────────────────────────────────────────────────────────
scaler_path = os.path.join(script_dir, 'scaler.pkl')
scaler = pkl.load(open(scaler_path, 'rb'))

file_path = os.path.join(script_dir, 'nb.pkl')
with open(file_path, 'rb') as f:
    model = pkl.load(f)

# ─── Prediction Logic ─────────────────────────────────────────────────────────
def predict(Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, Bmi, Dpf, Age):
    input_data = pd.DataFrame([[Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, Bmi, Dpf, Age]])
    input_data = scaler.transform(input_data)
    prediction = model.predict(input_data)

    if prediction == 1:
        result = {
            'prediction': "You have high chances of Diabetes! Please consult a Doctor",
            'gif_url': "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTZlY2pwcDNtcnNhc2JwdDk4YnVqenRpcXl0OXFxdWRya3U0dmZ4aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o6wrebnKWmvx4ZBio/giphy.gif"
        }
    else:
        result = {
            'prediction': "You have low chances of Diabetes. Please maintain a healthy life style",
            'gif_url': "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2txb242N3pkMmp0ODRiangydm9raDY5OHBhYmw1Y2NobjM0cGZtNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/W1GG6RYUcWxoHl3jV9/giphy.gif"
        }

    return result

# ─── Routes ───────────────────────────────────────────────────────────────────

# POST /predict  — prediction karo aur DB mein save karo
@app.route('/predict', methods=['POST'])
def predictions():
    if request.method == 'POST':
        data = request.get_json()
        Age            = data.get('Age')
        Pregnancies    = data.get('Pregnancies')
        Glucose        = data.get('Glucose')
        BloodPressure  = data.get('BloodPressure')
        Insulin        = data.get('Insulin')
        Bmi            = data.get('BMI')
        SkinThickness  = data.get('SkinThickness')
        Dpf            = data.get('DPF')

        result = predict(Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, Bmi, Dpf, Age)

        # ── DB mein insert karo ──────────────────────────────────────────────
        record = PredictionRecord(
            pregnancies    = Pregnancies,
            glucose        = Glucose,
            blood_pressure = BloodPressure,
            skin_thickness = SkinThickness,
            insulin        = Insulin,
            bmi            = Bmi,
            dpf            = Dpf,
            age            = Age,
            result         = result['prediction']
        )
        db.session.add(record)
        db.session.commit()

        result['record_id'] = record.id   # response mein ID bhi bhejo
        return jsonify(result)

    return "Invalid request method"


# GET /records  — saari predictions fetch karo
@app.route('/records', methods=['GET'])
def get_records():
    records = PredictionRecord.query.order_by(PredictionRecord.created_at.desc()).all()
    return jsonify([r.to_dict() for r in records])


# GET /records/<id>  — ek specific record fetch karo
@app.route('/records/<int:record_id>', methods=['GET'])
def get_record(record_id):
    record = PredictionRecord.query.get(record_id)
    if not record:
        return jsonify({'error': 'Record not found'}), 404
    return jsonify(record.to_dict())


# DELETE /records/<id>  — ek record delete karo
@app.route('/records/<int:record_id>', methods=['DELETE'])
def delete_record(record_id):
    record = PredictionRecord.query.get(record_id)
    if not record:
        return jsonify({'error': 'Record not found'}), 404
    db.session.delete(record)
    db.session.commit()
    return jsonify({'message': f'Record {record_id} deleted successfully'})


# DELETE /records  — saare records delete karo
@app.route('/records', methods=['DELETE'])
def delete_all_records():
    count = PredictionRecord.query.count()
    PredictionRecord.query.delete()
    db.session.commit()
    return jsonify({'message': f'All {count} records deleted successfully'})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
