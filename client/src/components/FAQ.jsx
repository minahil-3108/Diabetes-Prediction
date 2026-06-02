import React, { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  { q:"What is this Project?",           a:"SugarSense is an AI-powered diabetes prediction platform. By entering health metrics, users receive personalized risk assessments generated through advanced machine learning algorithms." },
  { q:"What is BMI (Body Mass Index)?",   a:"BMI is weight (kg) divided by height (m) squared. It screens for underweight, healthy, overweight, and obese categories. Higher BMI is a major diabetes risk factor." },
  { q:"How to calculate BMI?",            a:"Divide your weight in kg by your height in cm squared, then multiply by 10,000. Example: 70kg ÷ (170cm)² × 10000 = 24.2 BMI." },
  { q:"What is DPF?",                     a:"Diabetes Pedigree Function estimates genetic predisposition to diabetes based on family history. A higher value indicates a stronger family history of diabetes." },
  { q:"What is Skin Thickness?",          a:"Triceps skinfold thickness in mm — an indirect measure of subcutaneous body fat, which relates to insulin resistance and diabetes risk." },
  { q:"What is Blood Pressure?",          a:"The force your blood uses to move through arteries. High diastolic BP (above 80 mm Hg) is associated with increased diabetes risk and complications." },
];

const AccordionItem = ({ q, a, index }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }} transition={{ duration:0.5, delay:index*0.07 }}
      style={{ marginBottom:"12px", borderRadius:"16px", overflow:"hidden", border:"1.5px solid", borderColor: open ? "#a78bfa" : "#ede9fe", background:"white", boxShadow: open ? "0 4px 20px rgba(167,139,250,0.12)" : "none", transition:"all 0.3s ease" }}>
      <button onClick={() => setOpen(!open)}
        style={{ width:"100%", padding:"20px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", background:"none", border:"none", cursor:"pointer", textAlign:"left", gap:"16px" }}>
        <span style={{ fontWeight:700, fontSize:"1rem", color: open ? "#7c3aed" : "#1e1b2e" }}>{q}</span>
        <span style={{ fontSize:"1.2rem", color:"#a78bfa", transform: open ? "rotate(180deg)" : "rotate(0deg)", transition:"transform 0.3s ease", flexShrink:0 }}>▾</span>
      </button>
      {open && (
        <div style={{ padding:"0 24px 20px", color:"#6b7280", lineHeight:1.75, fontSize:"0.95rem" }}>{a}</div>
      )}
    </motion.div>
  );
};

const FAQ = () => {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#f8f4ff 0%,#edfdf8 100%)", padding:"60px 24px" }}>
      <div style={{ maxWidth:"860px", margin:"0 auto" }}>
        <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
          style={{ textAlign:"center", marginBottom:"52px" }}>
          <span style={{ color:"#a78bfa", fontWeight:700, fontSize:"0.85rem", letterSpacing:"0.1em", textTransform:"uppercase" }}>Got Questions?</span>
          <h1 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"clamp(2rem,5vw,3.5rem)", color:"#1e1b2e", margin:"8px 0 12px" }}>
            Frequently Asked Questions
          </h1>
          <p style={{ color:"#6b7280", fontSize:"1rem" }}>Everything you need to know about SugarSense and diabetes prediction.</p>
        </motion.div>
        <div>
          {faqs.map((f, i) => <AccordionItem key={i} q={f.q} a={f.a} index={i} />)}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
