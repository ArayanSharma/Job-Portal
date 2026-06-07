import "../Style/Sliderbar.css";

export default function Sliderbar() {
  return (
    <div className="sidebar">

      <h3>Search by Job Title</h3>
      <input
        type="text"
        placeholder="Job title or company"
        className="search-input"
      />

      <h3>Location</h3>
      <select className="location-select">
        <option>Choose city</option>
        <option>New York</option>
        <option>London</option>
        <option>Delhi</option>
      </select>

      <h3>Category</h3>

      <div className="filter-list">
        <label><input type="checkbox" /> Commerce <span>10</span></label>
        <label><input type="checkbox" /> Telecommunications <span>10</span></label>
        <label><input type="checkbox" /> Hotels & Tourism <span>10</span></label>
        <label><input type="checkbox" /> Education <span>10</span></label>
        <label><input type="checkbox" /> Financial Services <span>10</span></label>
      </div>

      <button className="show-btn">Show More</button>

      <h3>Job Type</h3>

      <div className="filter-list">
        <label><input type="checkbox" /> Full Time <span>10</span></label>
        <label><input type="checkbox" /> Part Time <span>10</span></label>
        <label><input type="checkbox" /> Freelance <span>10</span></label>
        <label><input type="checkbox" /> Seasonal <span>10</span></label>
        <label><input type="checkbox" /> Fixed-Price <span>10</span></label>
      </div>

      <h3>Experience Level</h3>

      <div className="filter-list">
        <label><input type="checkbox" /> No-experience <span>10</span></label>
        <label><input type="checkbox" /> Fresher <span>10</span></label>
        <label><input type="checkbox" /> Intermediate <span>10</span></label>
        <label><input type="checkbox" /> Expert <span>10</span></label>
      </div>

      <h3>Date Posted</h3>

      <div className="filter-list">
        <label><input type="checkbox" /> All <span>10</span></label>
        <label><input type="checkbox" /> Last Hour <span>10</span></label>
        <label><input type="checkbox" /> Last 24 Hours <span>10</span></label>
        <label><input type="checkbox" /> Last 7 Days <span>10</span></label>
        <label><input type="checkbox" /> Last 30 Days <span>10</span></label>
      </div>

      <h3>Salary</h3>

      <input
        type="range"
        min="0"
        max="10000"
        className="salary-range"
      />

      <div className="salary-box">
        <span>Salary: $0 - $9999</span>
        <button>Apply</button>
      </div>

      <h3>Tags</h3>

      <div className="tags">
        <span>engineering</span>
        <span>design</span>
        <span>ui/ux</span>
        <span>marketing</span>
        <span>management</span>
        <span>soft</span>
        <span>construction</span>
      </div>

      <div className="hire-banner">
        <h2>WE ARE HIRING</h2>
        <p>Apply Today!</p>
      </div>

    </div>
  );
}