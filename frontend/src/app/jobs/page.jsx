
import "../Style/Jobs.css";
import JobCard from "../Components/JobCard";
import Sliderbar from "../Components/Sliderbar";
import Image from "next/image";

import comp1 from "@/../public/Iconbg1.png";
import comp2 from "@/../public/Iconbg2.png";
import comp3 from "@/../public/Iconbg3.png";
import comp4 from "@/../public/Iconbg4.png";


const companies = [
  {
    name: "Instagram",
    desc: "Elit velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat",
    jobs: "8 open jobs",
    logo: comp1,
  },
  {
    name: "Tesla",
    desc: "At pellentesque amet odio cras imperdiet nisl. Ac magna aliquet massa leo",
    jobs: "18 open jobs",
    logo: comp2,
  },
  {
    name: "McDonald's",
    desc: "Odio aliquet tellus tellus maecenas. Faucibus in viverra venenatis phasellus",
    jobs: "12 open jobs",
    logo: comp3,
  },
  {
    name: "Apple",
    desc: "Et odio sem tellus ultrices posuere consequat. Tristique nascetur sapien",
    jobs: "9 open jobs",
    logo: comp4,
  },
];

export default function JobsPage() {
    
  return (
    <>
    <div>
        <h1 className=" flex justify-center text-7xl font-bold text-white mb-4 bg-black px-10 py-20">Jobs</h1>
    </div>
    
    <div className="w-full px-8 py-12">
        
  <div className="flex flex-col lg:flex-row gap-8">

    {/* Sidebar */}
    <div className="w-full lg:w-[320px] flex-shrink-0">
      <Sliderbar />
    </div>

    {/* Jobs */}
    <div className="flex-1">
      <div className="flex justify-between items-center mb-8">
        <p className="text-gray-500">
          Showing 6-6 of 10 results
        </p>

        <select className="border border-gray-300 rounded-lg px-4 py-2">
          <option>Sort by latest</option>
          <option>Newest</option>
          <option>Oldest</option>
        </select>
      </div>

      <div className="space-y-6">
        <JobCard />
        <JobCard />
        <JobCard />
        <JobCard />
        <JobCard />
        <JobCard />
        <JobCard />
       <JobCard />
      </div>
    </div>
  </div>
</div>



<section className="top-company">
      <div className="company-container">
        <h2 className="company-title">Top Company</h2>

        <p className="company-subtitle">
          At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
          Blandit a massa elementum
        </p>

        <div className="company-grid">
          {companies.map((company, index) => (
            <div className="company-card" key={index}>
              <div className="company-logo">
                <Image src={company.logo} alt={`${company.name} logo`} />
                
              </div>

              <h3>{company.name}</h3>

              <p>{company.desc}</p>

              <span className="job-count">
                {company.jobs}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
</>
  );
}