"use client";

import "../Style/Testimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const testimonials = [
  {
    title: "Amazing services",
    text: "Metus faucibus sed turpis lectus feugiat tincidunt.",
    name: "Marco Kihn",
    role: "Happy Client",
    image: "/user1.jpg",
  },
  {
    title: "Everything simple",
    text: "Mus etiam et vestibulum venenatis viverra ut.",
    name: "Kristin Hester",
    role: "Happy Client",
    image: "/user2.jpg",
  },
  {
    title: "Awesome, thank you!",
    text: "Rhoncus sed tristique in dolor.",
    name: "Zion Cisneros",
    role: "Happy Client",
    image: "/user3.jpg",
  },
  {
    title: "Excellent Support",
    text: "Great platform and easy process.",
    name: "John Smith",
    role: "Happy Client",
    image: "/user1.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <h2>Testimonials from Our Customers</h2>
        <p>
          At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.
        </p>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>

              <h3>{item.title}</h3>

              <p className="review-text">{item.text}</p>

              <div className="client-info">
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>

              <div className="quote">❝</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}