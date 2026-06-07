import React from "react";
import Image from "next/image";
import ab1 from "@/../public/blog1.jpg";

import h1 from "@/../public/how1.png";
import h2 from "@/../public/how2.png";
import h3 from "@/../public/how3.png";
import h4 from "@/../public/how4.png";

import Faq from "../Components/Faq";
import Blog from "../Components/Blog";


const steps = [
  {
    icon: h1,
    title: "Create Account",
    description: "Nunc sed a nisl purus. Nibh dis faucibus proin lacus",
  },
  {
    icon: h2,
    title: "Upload Resume",
    description: "Felis eu ultrices a sed massa. Commodo fringilla sed tempor",
  },
  {
    icon: h3,
    title: "Find Jobs",
    description: "Commodo fringilla sed tempor risus laoreet ultricies ipsum",
  },
  {
    icon: h4,
    title: "Apply Job",
    description: "Nisi enim feugiat enim volutpat. Sem quis viverra",
  },
];



export default function Page() {
  return (
    <>
      {/* Banner */}
      <div>
        <h1 className="flex justify-center items-center text-6xl md:text-7xl font-bold text-white bg-black py-20">
          About Us
        </h1>
      </div>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Top Content */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-10">
          
          <div>
            <h2 className="text-5xl font-bold leading-tight text-black">
              Et nunc ut tempus duis nisl sed massa
            </h2>
          </div>

          <div>
            <p className="text-gray-600 leading-8">
              Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique.
              Sit congue non vitae odio sit erat in. Felis eu ultrices a sed
              massa. Commodo fringilla sed tempor risus laoreet ultricies
              ipsum. Habitasse morbi faucibus in iaculis lectus. Nisi enim
              feugiat enim volutpat. Sem quis viverra viverra odio mauris nunc.
            </p>
          </div>

        </div>

        {/* Large Image */}
        <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden">
          <Image
            src={ab1}
            alt="About Image"
            fill
            className="object-cover"
          />
        </div>

      </section>


      <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-20">
      <h2 className="text-6xl font-bold mb-6">
        How it works
      </h2>

      <p className="max-w-2xl mx-auto text-gray-500">
        At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
        Blandit a massa elementum id scelerisque rhoncus...
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-3xl shadow-sm p-10 text-center hover:shadow-lg transition"
          >
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full border-2 border-teal-500 flex items-center justify-center">
               <Image src={Icon} alt={step.title} width={30} height={30} className="text-teal-500" />
              </div>
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              {step.title}
            </h3>

            <p className="text-gray-500 leading-7">
              {step.description}
            </p>
          </div>
        );
      })}

    </div>
  </div>
</section>

<section className="max-w-4xl mx-auto px-6 py-20">
      
    <div className="w-full overflow-hidden rounded-3xl">
    <iframe
      className="w-[1155px] h-[600px] "
      src="https://www.youtube.com/embed/Tuw8hxrFBH8?si=0IjcBtMQ4W4csQK5"
      title="YouTube video player"
      allowFullScreen
    />
  </div>
</section>

<Faq />

<section className="bg-white py-10 px-6">
  <div className="relative mb-14">

  <h2 className="text-6xl font-bold text-center text-black mb-6">
    News and Blog
  </h2>

  <p className="mx-auto text-center text-gray-500 max-w-2xl text-lg leading-8">
    Metus faucibus sed turpis lectus feugiat tincidunt.
    Rhoncus sed tristique in dolor.
  </p>

</div>
     
      
    <Blog />

   
    
    </section>




    </>
  );
}