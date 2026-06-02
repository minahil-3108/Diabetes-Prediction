import React from "react";
import { motion } from "framer-motion";

const ContactUs = () => {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#f8f4ff 0%,#edfdf8 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:"48px 24px" }}>
      <div style={{ width:"100%", maxWidth:"1000px" }}>

        <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
          style={{ textAlign:"center", marginBottom:"48px" }}>
          <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase" }}>Reach Out</span>
          <h1 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,5vw,3.5rem)", color:"#1e1b2e", margin:"8px 0 0" }}>Get In Touch</h1>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"32px" }} className="flex flex-col md:grid">

          {/* Info Side */}
          <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7, delay:0.2 }}
            style={{ background:"linear-gradient(135deg,#a78bfa,#34d399)", borderRadius:"24px", padding:"40px", color:"white" }}>
            <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"2rem", marginBottom:"12px" }}>Let's Talk</h2>
            <p style={{ opacity:0.88, lineHeight:1.7, marginBottom:"36px", fontSize:"0.95rem" }}>
              Have a question about your health prediction or want to learn more about diabetes prevention? We're here to help.
            </p>
            {[
              { icon:"📍", label:"Address", val:"Government College University, Faisalabad" },
              { icon:"📧", label:"Email",   val:"info@sugarsense.com" },
              { icon:"📞", label:"Phone",   val:"+92 300 0000000" },
            ].map(({ icon, label, val }) => (
              <div key={label} style={{ display:"flex", alignItems:"flex-start", gap:"14px", marginBottom:"20px" }}>
                <span style={{ fontSize:"1.3rem" }}>{icon}</span>
                <div>
                  <div style={{ fontSize:"0.75rem", fontWeight:700, opacity:0.75, letterSpacing:"0.08em", textTransform:"uppercase" }}>{label}</div>
                  <div style={{ fontSize:"0.95rem", marginTop:"2px" }}>{val}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form Side */}
          <motion.div initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7, delay:0.3 }}
            style={{ background:"white", borderRadius:"24px", padding:"40px", border:"1px solid #ede9fe", boxShadow:"0 8px 40px rgba(167,139,250,0.1)" }}>
            <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
              {[
                { type:"text",  placeholder:"Your Name" },
                { type:"email", placeholder:"Your Email" },
              ].map(({ type, placeholder }) => (
                <input key={placeholder} type={type} placeholder={placeholder}
                  style={{ width:"100%", padding:"14px 18px", borderRadius:"12px", border:"1.5px solid #e5e7eb", fontSize:"0.95rem", outline:"none", background:"#fafafa", boxSizing:"border-box" }}
                  onFocus={e=>e.target.style.borderColor="#a78bfa"}
                  onBlur={e=>e.target.style.borderColor="#e5e7eb"}
                />
              ))}
              <textarea rows={6} placeholder="Your Message"
                style={{ width:"100%", padding:"14px 18px", borderRadius:"12px", border:"1.5px solid #e5e7eb", fontSize:"0.95rem", outline:"none", resize:"none", background:"#fafafa", boxSizing:"border-box" }}
                onFocus={e=>e.target.style.borderColor="#a78bfa"}
                onBlur={e=>e.target.style.borderColor="#e5e7eb"}
              />
              <button style={{
                padding:"14px", borderRadius:"50px", border:"none", cursor:"pointer",
                background:"linear-gradient(135deg,#a78bfa,#34d399)",
                color:"white", fontWeight:800, fontSize:"1rem",
                boxShadow:"0 6px 24px rgba(167,139,250,0.35)",
                transition:"all 0.3s ease",
              }}
              onMouseEnter={e=>e.target.style.transform="translateY(-2px)"}
              onMouseLeave={e=>e.target.style.transform="translateY(0)"}
              >
                Send Message ✦
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
