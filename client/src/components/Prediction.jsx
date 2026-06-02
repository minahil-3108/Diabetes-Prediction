import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const fields = [
  { name:"Age",           label:"Age",            unit:"years" },
  { name:"Pregnancies",   label:"Pregnancies",    unit:"count" },
  { name:"Glucose",       label:"Glucose",        unit:"mg/dL" },
  { name:"BloodPressure", label:"Blood Pressure", unit:"mm Hg" },
  { name:"Insulin",       label:"Insulin",        unit:"μU/mL" },
  { name:"BMI",           label:"BMI",            unit:"kg/m²" },
  { name:"SkinThickness", label:"Skin Thickness", unit:"mm" },
  { name:"DPF",           label:"DPF",            unit:"score" },
];

const aboutParams = [
  { label:"Age",            desc:"Risk of diabetes increases with age." },
  { label:"Pregnancies",    desc:"Higher pregnancies may indicate higher risk due to insulin resistance." },
  { label:"Glucose",        desc:"High plasma glucose is a primary indicator of diabetes." },
  { label:"Blood Pressure", desc:"High BP is associated with increased diabetes complications." },
  { label:"Insulin",        desc:"Abnormal insulin signals insulin resistance." },
  { label:"BMI",            desc:"Higher BMI (obesity) is a major diabetes risk factor." },
  { label:"Skin Thickness", desc:"Indicates subcutaneous fat distribution related to diabetes." },
  { label:"DPF",            desc:"Estimates genetic diabetes risk from family history." },
];

const Prediction = () => {
  const [userInput, setUserInput]         = useState({ Age:"", Pregnancies:"", Glucose:"", BloodPressure:"", Insulin:"", BMI:"", SkinThickness:"", DPF:"" });
  const [prediction, setPrediction]       = useState(null);
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setButtonDisabled(true);
    try {
      const response = await axios.post("http://localhost:8000/predict", userInput);
      setPrediction(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
    setButtonDisabled(false);
  };

  useEffect(() => { window.scrollTo(0, 0); });
  const handleChange = (e) => setUserInput({ ...userInput, [e.target.name]: e.target.value });

  const isHigh = prediction && prediction.prediction.toLowerCase().includes("high");

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg, #f8f4ff 0%, #edfdf8 100%)", padding:"48px 24px" }}>
      <div style={{ maxWidth:"1100px", margin:"0 auto" }}>

        <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
          style={{ textAlign:"center", marginBottom:"48px" }}>
          <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase" }}>AI Health Tool</span>
          <h1 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,5vw,3.5rem)", color:"#1e1b2e", margin:"8px 0 0" }}>
            Diabetes Risk Prediction
          </h1>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"32px", alignItems:"start" }} className="flex flex-col md:grid">

          {/* Form Card */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7, delay:0.2 }}
            style={{ background:"white", borderRadius:"24px", padding:"36px", border:"1px solid #ede9fe", boxShadow:"0 8px 40px rgba(167,139,250,0.1)" }}>
            <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"1.6rem", color:"#1e1b2e", marginBottom:"28px", borderBottom:"2px solid #f0ebff", paddingBottom:"12px" }}>
              Enter Your Details
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
                {fields.map(({ name, label, unit }) => (
                  <div key={name}>
                    <label style={{ display:"block", fontSize:"0.8rem", fontWeight:700, color:"#6b7280", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.06em" }}>
                      {label} <span style={{ color:"#a78bfa" }}>({unit})</span>
                    </label>
                    <input
                      type="number" name={name} value={userInput[name]} onChange={handleChange}
                      style={{
                        width:"100%", padding:"10px 14px", borderRadius:"10px",
                        border:"1.5px solid #e5e7eb", fontSize:"0.95rem",
                        outline:"none", transition:"border 0.2s", boxSizing:"border-box",
                        background:"#fafafa",
                      }}
                      onFocus={e=>e.target.style.borderColor="#a78bfa"}
                      onBlur={e=>e.target.style.borderColor="#e5e7eb"}
                    />
                  </div>
                ))}
              </div>
              <button type="submit" disabled={buttonDisabled}
                style={{
                  marginTop:"28px", width:"100%", padding:"14px",
                  borderRadius:"50px", border:"none", cursor: buttonDisabled ? "not-allowed" : "pointer",
                  background: buttonDisabled ? "#e5e7eb" : "linear-gradient(135deg, #a78bfa, #34d399)",
                  color: buttonDisabled ? "#9ca3af" : "white",
                  fontWeight:800, fontSize:"1rem",
                  boxShadow: buttonDisabled ? "none" : "0 6px 24px rgba(167,139,250,0.35)",
                  transition:"all 0.3s ease",
                }}>
                {buttonDisabled ? "Analyzing..." : "✦ Predict Now"}
              </button>
            </form>
          </motion.div>

          {/* Right Side */}
          <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7, delay:0.3 }}>
            {!prediction ? (
              <div style={{ background:"white", borderRadius:"24px", padding:"36px", border:"1px solid #ede9fe", boxShadow:"0 8px 40px rgba(167,139,250,0.1)" }}>
                <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"1.6rem", color:"#1e1b2e", marginBottom:"20px" }}>
                  About the Parameters
                </h2>
                <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
                  {aboutParams.map(({ label, desc }) => (
                    <div key={label} style={{ display:"flex", gap:"12px", alignItems:"flex-start" }}>
                      <span style={{ minWidth:"8px", minHeight:"8px", width:"8px", height:"8px", borderRadius:"50%", background:"linear-gradient(135deg,#a78bfa,#34d399)", marginTop:"7px", flexShrink:0 }} />
                      <div>
                        <span style={{ fontWeight:700, color:"#1e1b2e", fontSize:"0.9rem" }}>{label}: </span>
                        <span style={{ color:"#6b7280", fontSize:"0.88rem" }}>{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{
                borderRadius:"24px", padding:"36px", textAlign:"center",
                background: isHigh ? "linear-gradient(135deg,#fff1f2,#ffe4e6)" : "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                border: `2px solid ${isHigh ? "#fca5a5" : "#86efac"}`,
                boxShadow:`0 8px 40px ${isHigh ? "rgba(239,68,68,0.12)" : "rgba(52,211,153,0.12)"}`,
              }}>
                <div style={{ fontSize:"3rem", marginBottom:"16px" }}>{isHigh ? "⚠️" : "✅"}</div>
                <img src={prediction.gif_url} alt="result" style={{ width:"100%", borderRadius:"16px", marginBottom:"20px" }} />
                <p style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"1.4rem", fontWeight:700, color: isHigh ? "#dc2626" : "#16a34a", lineHeight:1.4 }}>
                  {prediction.prediction}
                </p>
                <button onClick={() => setPrediction(null)}
                  style={{ marginTop:"20px", padding:"10px 28px", borderRadius:"50px", border:"none", cursor:"pointer", background: isHigh ? "#dc2626" : "#16a34a", color:"white", fontWeight:700, fontSize:"0.9rem" }}>
                  Try Again
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
