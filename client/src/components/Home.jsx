import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Testimonials from "./Testimonials/Testimonials.jsx";

const Home = () => {
  return (
    <div style={{ background: "#f8f4ff", overflowX: "hidden" }}>

      {/* ── Hero Section ── */}
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #a78bfa 40%, #34d399 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "40px 24px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:"-80px", right:"-80px", width:"320px", height:"320px", borderRadius:"50%", background:"rgba(255,255,255,0.08)" }} />
        <div style={{ position:"absolute", bottom:"-60px", left:"-60px", width:"240px", height:"240px", borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", top:"30%", left:"5%", width:"120px", height:"120px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />

        <motion.div
          initial={{ opacity:0, y:-40 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.8, delay:0.2 }}
          style={{ marginBottom:"20px" }}
        >
          <div style={{
            display:"inline-flex", alignItems:"center", gap:"8px",
            background:"rgba(255,255,255,0.2)", backdropFilter:"blur(10px)",
            padding:"8px 20px", borderRadius:"50px",
            color:"white", fontSize:"0.85rem", fontWeight:700,
            border:"1px solid rgba(255,255,255,0.3)", letterSpacing:"0.08em",
            marginBottom:"24px",
          }}>
            ✦ AI-Powered Health Prediction
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, delay:0.4 }}
          style={{
            fontFamily:"Cormorant Garamond, serif",
            fontSize:"clamp(2.5rem, 6vw, 5rem)",
            fontWeight:700, color:"white",
            lineHeight:1.15, marginBottom:"20px",
            textShadow:"0 2px 20px rgba(0,0,0,0.15)",
          }}
        >
          Know Your Diabetes<br/>
          <span style={{ color:"#d1fae5" }}>Risk Today</span>
        </motion.h1>

        <motion.p
          initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, delay:0.6 }}
          style={{
            fontSize:"clamp(1rem, 2vw, 1.25rem)",
            color:"rgba(255,255,255,0.88)",
            maxWidth:"560px", lineHeight:1.7, marginBottom:"40px",
          }}
        >
          Enter your health data and get an accurate, instant prediction powered by machine learning.
        </motion.p>

        <motion.div
          initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, delay:0.8 }}
          style={{ display:"flex", gap:"16px", flexWrap:"wrap", justifyContent:"center" }}
        >
          <Link to="/prediction" style={{
            background:"white", color:"#7c3aed",
            padding:"14px 36px", borderRadius:"50px",
            fontWeight:800, fontSize:"1rem", textDecoration:"none",
            boxShadow:"0 8px 28px rgba(0,0,0,0.15)",
            transition:"all 0.3s ease", display:"inline-block",
          }}
          onMouseEnter={e=>e.target.style.transform="translateY(-3px)"}
          onMouseLeave={e=>e.target.style.transform="translateY(0)"}
          >
            Get Started →
          </Link>
          <Link to="/data-info" style={{
            background:"rgba(255,255,255,0.18)", color:"white",
            padding:"14px 36px", borderRadius:"50px",
            fontWeight:700, fontSize:"1rem", textDecoration:"none",
            border:"1px solid rgba(255,255,255,0.4)",
            backdropFilter:"blur(10px)",
          }}>
            Explore Data
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.9, delay:1.0 }}
          style={{ display:"flex", gap:"40px", marginTop:"60px", flexWrap:"wrap", justifyContent:"center" }}
        >
          {[["98%","Accuracy"],["768+","Records Analyzed"],["3sec","Instant Result"]].map(([val, label]) => (
            <div key={label} style={{ textAlign:"center" }}>
              <div style={{ fontSize:"1.8rem", fontWeight:900, color:"white" }}>{val}</div>
              <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.7)", fontWeight:600, letterSpacing:"0.06em" }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Features Section ── */}
      <div style={{ background:"#f8f4ff", padding:"80px 24px" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto" }}>
          <motion.div
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.7 }}
            style={{ textAlign:"center", marginBottom:"60px" }}
          >
            <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.12em", textTransform:"uppercase" }}>What We Offer</span>
            <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,4vw,3rem)", color:"#1e1b2e", margin:"8px 0 0" }}>
              Powerful Features
            </h2>
          </motion.div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))", gap:"28px" }}>
            {[
              { icon:"📊", title:"Data Insights", desc:"Explore the dataset powering our predictions — understand each health parameter and its significance.", link:"/data-info", cta:"Explore Data" },
              { icon:"🔬", title:"Smart Prediction", desc:"Enter your health metrics and receive an instant AI-powered diabetes risk assessment.", link:"/prediction", cta:"Try Prediction" },
              { icon:"📈", title:"Visual Analytics", desc:"Interactive charts and graphs that reveal patterns between health factors and diabetes risk.", link:"/visualization", cta:"View Charts" },
              { icon:"🗄️", title:"Patient Database", desc:"All predictions are stored securely. View, manage, and delete records anytime.", link:"/database", cta:"Open Database" },
            ].map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.6, delay:i*0.1 }}
                style={{
                  background:"white", borderRadius:"20px",
                  padding:"32px", border:"1px solid #ede9fe",
                  boxShadow:"0 4px 24px rgba(167,139,250,0.08)",
                  transition:"all 0.3s ease",
                }}
                onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow="0 12px 36px rgba(167,139,250,0.18)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 24px rgba(167,139,250,0.08)"; }}
              >
                <div style={{ fontSize:"2.5rem", marginBottom:"16px" }}>{f.icon}</div>
                <h3 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"1.5rem", color:"#1e1b2e", marginBottom:"10px" }}>{f.title}</h3>
                <p style={{ color:"#6b7280", lineHeight:1.7, fontSize:"0.95rem", marginBottom:"20px" }}>{f.desc}</p>
                <Link to={f.link} style={{
                  color:"#7c3aed", fontWeight:700, textDecoration:"none",
                  fontSize:"0.9rem", display:"inline-flex", alignItems:"center", gap:"6px",
                }}>
                  {f.cta} <span>→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Testimonials ── */}
      <div style={{ background:"white", padding:"60px 0" }}>
        <div style={{ textAlign:"center", marginBottom:"40px" }}>
          <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.12em", textTransform:"uppercase" }}>What People Say</span>
          <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,4vw,3rem)", color:"#1e1b2e", margin:"8px 0 0" }}>User Feedback</h2>
        </div>
        <Testimonials />
      </div>

    </div>
  );
};

export default Home;
