

import "../Style/Blog.css";
import Image from "next/image";

import blog1 from "../../../public/blog1.jpg";
import blog2 from "../../../public/blog2.jpg";

export default function BlogSection() {
  return (
    <section className="blog-section">
      

      <div className="blog-grid">
        {/* Card 1 */}
        <div className="blog-card">
          <div className="blog-image">
            <Image src={blog1} alt="Blog" fill />
            <span className="blog-tag">News</span>
          </div>

          <p className="blog-date">30 March 2024</p>

          <h3>
            Revitalizing Workplace Morale: Innovative Tactics For
            Boosting Employee Engagement In 2024
          </h3>

          <a href="#" className="read-more">
            Read more →
          </a>
        </div>

        {/* Card 2 */}
        <div className="blog-card">
          <div className="blog-image">
            <Image src={blog2} alt="Blog" fill />
            <span className="blog-tag">Blog</span>
          </div>

          <p className="blog-date">30 March 2024</p>

          <h3>
            How To Avoid The Top Six Most Common Job Interview
            Mistakes
          </h3>

          <a href="#" className="read-more">
            Read more →
          </a>
        </div>
      </div>
    </section>
  );
}