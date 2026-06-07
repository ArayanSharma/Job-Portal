import React from "react";
import Image from "next/image";
import {
  BriefcaseBusiness,
  Clock3,
  Wallet,
  MapPin,
  Bookmark,
} from "lucide-react";
import jobLogo from "../../../public/jobLogo.png";

const JobCard = () => {
  return (
<div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex justify-between items-center">
      {/* Left Side */}
      <div className="flex gap-6">
        {/* Company Logo */}
        <div className="mt-10">
          <Image
            src={jobLogo}
            alt="Company Logo"
            width={45}
            height={45}
          />
        </div>

        <div>
          {/* Time Badge */}
          <span className="inline-block bg-teal-50 text-teal-500 text-sm px-3 py-1 rounded-md">
            10 min ago
          </span>

          {/* Job Title */}
          <h2 className="text-4xl font-bold mt-4 text-black">
            Forward Security Director
          </h2>

          {/* Company Name */}
          <p className="text-gray-800 mt-1 text-lg">
            Bauch, Schuppe and Schulist Co
          </p>

          {/* Job Details */}
          <div className="flex flex-wrap gap-8 mt-8 text-gray-500">

            <div className="flex items-center gap-2">
              <BriefcaseBusiness
                size={18}
                className="text-teal-500"
              />
              <span>Hotels & Tourism</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock3
                size={18}
                className="text-teal-500"
              />
              <span>Full time</span>
            </div>

            <div className="flex items-center gap-2">
              <Wallet
                size={18}
                className="text-teal-500"
              />
              <span>$40000-$42000</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin
                size={18}
                className="text-teal-500"
              />
              <span>New-York, USA</span>
            </div>

          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col items-end justify-between h-full min-h-[140px]">
        <Bookmark
          size={22}
          className="text-gray-500 cursor-pointer"
        />

        <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-medium">
          Job Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;