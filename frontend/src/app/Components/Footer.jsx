import "../Style/Footer.css";
import { BriefcaseBusiness } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-col">
          <div className="footer-logo">
            <BriefcaseBusiness size={24} />
            <span>Job</span>
          </div>

          <p className="footer-text">
            Quis enim pellentesque viverra tellus eget malesuada facilisis.
            Congue nibh vivamus aliquet nunc mauris a...
          </p>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Team</a></li>
            <li><a href="#">Partners</a></li>
            <li><a href="#">For Candidates</a></li>
            <li><a href="#">For Employers</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h3>Job Categories</h3>
          <ul>
            <li><a href="#">Telecommunications</a></li>
            <li><a href="#">Hotels & Tourism</a></li>
            <li><a href="#">Construction</a></li>
            <li><a href="#">Education</a></li>
            <li><a href="#">Financial Services</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter">
          <h3>Newsletter</h3>

          <p>
            Eu nunc pretium vitae platea. Non netus elementum vulputate.
          </p>

          <input
            type="email"
            placeholder="Email Address"
          />

          <button>Subscribe now</button>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © Copyright Job Portal 2024. Designed by Figma.guru
        </p>

        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}