import { FaInstagram, FaLinkedinIn, FaGithub, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: "#1e1b2e", color: "white", paddingTop: "60px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "40px", paddingBottom: "48px" }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px",
                background: "linear-gradient(135deg, #a78bfa, #34d399)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", color: "white", fontWeight: 900,
              }}>✦</div>
              <span style={{ fontFamily: "Cormorant Garamond,serif", fontSize: "1.3rem", fontWeight: 700, color: "white" }}>SugarSense</span>
            </div>
            <p style={{ color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.7 }}>
              An AI-powered platform for diabetes risk assessment. Empowering individuals with health insights through machine learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: "#a78bfa", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "20px" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {[["Home", "/"], ["Prediction", "/prediction"], ["Visualization", "/visualization"], ["Database", "/database"], ["FAQ", "/FAQ"]].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} style={{ color: "#9ca3af", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#a78bfa"}
                    onMouseLeave={e => e.target.style.color = "#9ca3af"}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: "#a78bfa", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "20px" }}>Contact Us</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#9ca3af", fontSize: "0.9rem" }}>
                <FaMapMarkerAlt style={{ color: "#a78bfa", marginTop: "3px", flexShrink: 0 }} />
                <span>Government College University Faisalabad, Pakistan</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#9ca3af", fontSize: "0.9rem" }}>
                <FaEnvelope style={{ color: "#34d399", flexShrink: 0 }} />
                <a href="mailto:info@sugarsense.com" style={{ color: "#9ca3af", textDecoration: "none" }}>info@sugarsense.com</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#9ca3af", fontSize: "0.9rem" }}>
                <FaPhone style={{ color: "#34d399", flexShrink: 0 }} />
                <span>+92 300 0000000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: "1px solid #2d2b3d", padding: "24px 0", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", margin: 0 }}>
            © 2026 SugarSense. All rights reserved.
          </p>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", margin: 0 }}>
            Developed by <span style={{ color: "#a78bfa", fontWeight: 700 }}>Software Engineers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
