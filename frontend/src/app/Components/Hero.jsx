"use client";
import React from 'react'
import Searchbar from './Searchbar'
import Image from "next/image";
import heroimg from '../../../public/hero.jpg'
import logo1 from '../../../public/logo1.png'
import logo2 from '../../../public/logo2.png'
import logo3 from '../../../public/logo3.png'
import logo4 from '../../../public/logo4.png'
import logo5 from '../../../public/logo5.png'


import { Briefcase, Users, Building2, Search } from "lucide-react";

export default function Hero() {

  return (
    <section
  className="relative min-h-screen bg-cover bg-center"
  style={{
    backgroundImage: `url(${heroimg.src})`,
  }}
>
    <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        

        <h1 className="text-5xl md:text-7xl font-bold text-white">
            Find Your Dream Job Today!
        </h1>

        <p className="mt-4 text-lg text-gray-300">
            Connecting Talent with Opportunity: Your Gateway to Career Success
        </p>

    
        <Searchbar />

        
        <div className="flex flex-wrap justify-center gap-16 mt-16">
            <div className="flex items-center gap-4">
            <div className="bg-teal-500 p-4 rounded-full">
                <Briefcase className="text-white" size={38} />
            </div>
            <div className="text-left">
                <h3 className="text-white text-2xl font-bold">25,850</h3>
                <p className="text-gray-300">Jobs</p>
            </div>
            </div>

            <div className="flex items-center gap-4">
            <div className="bg-teal-500 p-4 rounded-full">
                <Users className="text-white" size={38} />
            </div>
            <div className="text-left">
                <h3 className="text-white text-2xl font-bold">10,250</h3>
                <p className="text-gray-300">Candidates</p>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <div className="bg-teal-500 p-4 rounded-full">
                <Building2 className="text-white" size={38} />
            </div>
            <div className="text-left">
                <h3 className="text-white text-2xl font-bold">18,400</h3>
                <p className="text-gray-300">Companies</p>
            </div>
            </div>
        </div>

        
        <div className="absolute bottom-0 left-0 w-full bg-black/80 py-8">
<div className="max-w-6xl mx-auto flex flex-wrap justify-around items-center gap-8">
    <Image src={logo1} alt="Spotify" width={100} height={100} />
    <Image src={logo2} alt="Slack" width={100} height={100} />
    <Image src={logo3} alt="Adobe" width={100} height={100} />
    <Image src={logo4} alt="Asana" width={100} height={100} />
    <Image src={logo5} alt="Linear" width={100} height={100} />
  </div>
</div>
        </div>
    </section>
  );
}
