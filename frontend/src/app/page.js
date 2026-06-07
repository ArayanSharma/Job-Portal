'use client';

import Image from "next/image";
import Category from "./Components/Category";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import JobCard from "./Components/JobCard";
import Img1 from "../../public/img1.jpg";
import bannerImg from "../../public/bannerbg1.jpg";  
import Testimonials from "./Components/Testimonial";
import Footer from "./Components/Footer";
import Blog from "./Components/Blog";


export default function App() {
  return (
    <>
    <div >
      <Hero />
    </div>


    <div className="w-full py-20 px-8">
  <div className="flex justify-between items-end mb-12">
    <div>
      <h2 className="text-5xl font-bold text-black">
        Recent Jobs Available
      </h2>

      <p className="text-gray-800 mt-4">
        At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
      </p>
    </div>

    <a href="#" className="text-teal-500 text-2xl underline">
      View all
    </a>
  </div>

  <div className="space-y-6">
    <JobCard />
    <JobCard />
    <JobCard />
    <JobCard />
  </div>

<Category />

<section className="w-full py-24 px-6 lg:px-20 bg-white">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Image */}
        <div>
          <Image src={Img1} alt="About" className="rounded-3xl object-cover w-full h-[500px]"/>
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-5xl lg:text-6xl font-bold text-black leading-tight">
            Good Life Begins With
            <br />
            A Good Company
          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">
            Ultricies purus dolor viverra mi laoreet at cursus justo.
            Ultrices purus diam egestas amet faucibus tempor blandit.
            Elit velit mauris aliquam est diam. Leo sagittis
            consectetur diam morbi erat aenean.
          </p>

          <div className="flex items-center gap-6 mt-10">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-lg font-medium">
              Search Job
            </button>

            <a
              href="#"
              className="text-teal-500 font-medium underline"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-12 mt-24">

        <div>
          <h3 className="text-6xl font-bold text-teal-500">12k+</h3>
          <h4 className="text-3xl font-semibold mt-4">
            Clients worldwide
          </h4>
          <p className="text-gray-600 mt-4 leading-7">
            At eu lobortis pretium tincidunt amet lacus ut aenean
            aliquet. Blandit a massa elementum.
          </p>
        </div>

        <div>
          <h3 className="text-6xl font-bold text-teal-500">20k+</h3>
          <h4 className="text-3xl font-semibold mt-4">
            Active resume
          </h4>
          <p className="text-gray-600 mt-4 leading-7">
            At eu lobortis pretium tincidunt amet lacus ut aenean
            aliquet. Blandit a massa elementum.
          </p>
        </div>

        <div>
          <h3 className="text-6xl font-bold text-teal-500">18k+</h3>
          <h4 className="text-3xl font-semibold mt-4">
            Companies
          </h4>
          <p className="text-gray-600 mt-4 leading-7">
            At eu lobortis pretium tincidunt amet lacus ut aenean
            aliquet. Blandit a massa elementum.
          </p>
        </div>

      </div>
    </section>




    <section className="px-4 py-20">
      <div className="relative overflow-hidden rounded-[30px] bg-black min-h-[420px]">

        {/* Background Image */}
        <Image
          src={bannerImg}
          alt="Team"
          fill
          className="object-cover object-right opacity-70"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 flex items-center h-full">
          <div className="max-w-xl px-8 md:px-16">

            <h2 className="text-white text-5xl md:text-4xl font-bold  py-15 px-1">
              Create A Better
              <br />
              Future For Yourself
            </h2>

            <p className="text-gray-300 mt-1 text-lg">
              At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
              Blandit a massa elementum id scelerisque rhoncus...
            </p>

            <button className="mt-10 bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl font-semibold transition">
              Search Job
            </button>

          </div>
        </div>

      </div>
    </section>

    <Testimonials />
    
    <section className="bg-white py-10 px-6">
      <div className="blog-header">
              <div>
                <h2 className="text-6xl font-bold text-gray-900 mb-4"> News and Blog</h2>
                <p className="text-gray-500 max-w-xl leading-7 text-lg">
                  Metus faucibus sed turpis lectus feugiat tincidunt.
                  Rhoncus sed tristique in dolor.
                </p>
              </div>
      
              <a className="px-15 py-6" href="#">View all</a>
            </div>
    <Blog />
    </section>

</div>


    </>
  );
}