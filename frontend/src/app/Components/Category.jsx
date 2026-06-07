import "../Style/Category.css";
import Image from "next/image";

import c1 from "@/../public/agriculture1.png";
import c2 from "@/../public/agriculture2.png";
import c3 from "@/../public/agriculture3.png";
import c4 from "@/../public/agriculture4.png";
import c5 from "@/../public/agriculture5.png";
import c6 from "@/../public/agriculture6.png";
import c7 from "@/../public/agriculture7.png";
import c8 from "@/../public/agriculture8.png";

const categories = [
  { name: "Agriculture", jobs: 1254, icon: c1 },
  { name: "Metal Production", jobs: 816, icon: c2 },
  { name: "Commerce", jobs: 2082, icon: c3 },
  { name: "Construction", jobs: 1520, icon: c4 },
  { name: "Hotels & Tourism", jobs: 1022, icon: c5 },
  { name: "Education", jobs: 1496, icon: c6 },
  { name: "Financial Services", jobs: 1529, icon: c7 },
  { name: "Transport", jobs: 1244, icon: c8 },
];

export default function Category() {
  return (
    <section className="category-section trxt-black">
      <div className="container">
        <h2 className="category-title " >Browse by Category</h2>

        <p className="category-subtitle">
          At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
          Blandit a massa elementum id scelerisque.
        </p>

        <div className="category-grid">
          {categories.map((item, index) => (
            <div className="category-card" key={index}>
              <div className="category-icon"><Image src={item.icon} alt={item.name} width={60} height={60}/></div>

              <h3>{item.name}</h3>

              <span className="job-badge">
                {item.jobs} jobs
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}