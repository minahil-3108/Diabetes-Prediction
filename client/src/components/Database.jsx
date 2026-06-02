import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const API = "http://localhost:8000";

const Database = () => {
  const [records, setRecords]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [deleteMsg, setDeleteMsg] = useState("");

  const fetchRecords = async () => {
    setLoading(true); setError(null);
    try {
      const res = await axios.get(`${API}/records`);
      setRecords(res.data);
    } catch { setError("Cannot connect to server. Make sure backend is running on port 8000."); }
    finally { setLoading(false); }
  };

  useEffect(() => { window.scrollTo(0,0); fetchRecords(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete record #${id}?`)) return;
    try {
      await axios.delete(`${API}/records/${id}`);
      setDeleteMsg(`Record #${id} deleted.`);
      fetchRecords();
      setTimeout(() => setDeleteMsg(""), 3000);
    } catch { setDeleteMsg("Delete failed."); }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm("Delete ALL records? This cannot be undone.")) return;
    try {
      const res = await axios.delete(`${API}/records`);
      setDeleteMsg(res.data.message);
      fetchRecords();
      setTimeout(() => setDeleteMsg(""), 3000);
    } catch { setDeleteMsg("Failed to delete all."); }
  };

  const isHigh = (r) => r.result.toLowerCase().includes("high");

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#f8f4ff 0%,#edfdf8 100%)", padding:"48px 24px" }}>
      <div style={{ maxWidth:"1200px", margin:"0 auto" }}>

        <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
          style={{ textAlign:"center", marginBottom:"40px" }}>
          <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase" }}>SQL Database</span>
          <h1 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,5vw,3.5rem)", color:"#1e1b2e", margin:"8px 0 0" }}>Predictions Database</h1>
        </motion.div>

        {/* Stats + Actions */}
        <div style={{ background:"white", borderRadius:"20px", padding:"28px", border:"1px solid #ede9fe", boxShadow:"0 4px 24px rgba(167,139,250,0.08)", marginBottom:"24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"20px" }}>
          <div style={{ display:"flex", gap:"20px", flexWrap:"wrap" }}>
            {[
              { label:"Total",     val:records.length,                                  color:"#a78bfa" },
              { label:"High Risk", val:records.filter(r=>isHigh(r)).length,              color:"#f87171" },
              { label:"Low Risk",  val:records.filter(r=>!isHigh(r)).length,             color:"#34d399" },
            ].map(s => (
              <div key={s.label} style={{ textAlign:"center", padding:"12px 24px", borderRadius:"12px", background:"#fafafa", border:"1px solid #ede9fe" }}>
                <div style={{ fontSize:"1.8rem", fontWeight:900, color:s.color }}>{s.val}</div>
                <div style={{ fontSize:"0.75rem", color:"#9ca3af", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:"12px" }}>
            <button onClick={fetchRecords} style={{ padding:"10px 22px", borderRadius:"50px", border:"none", cursor:"pointer", background:"linear-gradient(135deg,#a78bfa,#34d399)", color:"white", fontWeight:700, fontSize:"0.9rem" }}>↻ Refresh</button>
            <button onClick={handleDeleteAll} disabled={records.length===0} style={{ padding:"10px 22px", borderRadius:"50px", border:"none", cursor:records.length===0?"not-allowed":"pointer", background:records.length===0?"#f3f4f6":"#fee2e2", color:records.length===0?"#9ca3af":"#dc2626", fontWeight:700, fontSize:"0.9rem" }}>🗑 Delete All</button>
          </div>
        </div>

        {deleteMsg && <div style={{ background:"#f0fdf4", border:"1px solid #86efac", color:"#16a34a", padding:"12px 20px", borderRadius:"12px", marginBottom:"16px", fontWeight:600 }}>✓ {deleteMsg}</div>}
        {error     && <div style={{ background:"#fef2f2", border:"1px solid #fca5a5", color:"#dc2626", padding:"12px 20px", borderRadius:"12px", marginBottom:"16px", fontWeight:600 }}>✕ {error}</div>}

        {loading && <div style={{ background:"white", borderRadius:"20px", padding:"60px", textAlign:"center", border:"1px solid #ede9fe" }}><p style={{ color:"#9ca3af" }}>Loading records...</p></div>}

        {!loading && !error && records.length===0 && (
          <div style={{ background:"white", borderRadius:"20px", padding:"60px", textAlign:"center", border:"1px solid #ede9fe" }}>
            <div style={{ fontSize:"3rem" }}>🗃️</div>
            <p style={{ color:"#6b7280", fontWeight:600, marginTop:"12px" }}>No records yet. Submit a prediction to get started.</p>
          </div>
        )}

        {!loading && records.length > 0 && (
          <div style={{ background:"white", borderRadius:"20px", overflow:"hidden", border:"1px solid #ede9fe", boxShadow:"0 4px 24px rgba(167,139,250,0.08)" }}>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"0.85rem" }}>
                <thead>
                  <tr style={{ background:"linear-gradient(135deg,#a78bfa,#34d399)" }}>
                    {["ID","Date & Time","Age","Pregnancies","Glucose","BP","Insulin","BMI","Skin","DPF","Result","Action"].map(h => (
                      <th key={h} style={{ padding:"14px 16px", color:"white", fontWeight:700, textAlign:h==="ID"||h==="Date & Time"?"left":"center", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {records.map((rec, idx) => (
                    <tr key={rec.id} style={{ background:idx%2===0?"white":"#faf9ff", borderBottom:"1px solid #f3f0ff" }}>
                      <td style={{ padding:"12px 16px", color:"#a78bfa", fontWeight:800 }}>#{rec.id}</td>
                      <td style={{ padding:"12px 16px", color:"#9ca3af", whiteSpace:"nowrap", fontSize:"0.8rem" }}>{rec.created_at}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.age}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.pregnancies}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.glucose}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.blood_pressure}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.insulin}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.bmi}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.skin_thickness}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center", color:"#374151" }}>{rec.dpf}</td>
                      <td style={{ padding:"12px 16px", textAlign:"center" }}>
                        <span style={{ padding:"4px 12px", borderRadius:"20px", fontSize:"0.75rem", fontWeight:700, background:isHigh(rec)?"#fee2e2":"#dcfce7", color:isHigh(rec)?"#dc2626":"#16a34a" }}>
                          {isHigh(rec) ? "⚠ High Risk" : "✓ Low Risk"}
                        </span>
                      </td>
                      <td style={{ padding:"12px 16px", textAlign:"center" }}>
                        <button onClick={() => handleDelete(rec.id)} style={{ padding:"6px 14px", borderRadius:"20px", border:"none", cursor:"pointer", background:"#fee2e2", color:"#dc2626", fontWeight:700, fontSize:"0.8rem" }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Database;
