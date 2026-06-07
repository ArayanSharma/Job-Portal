import "../Style/Contact.css";
import Image from "next/image";

import c1 from "@/../public/phone.png";
import c2 from "@/../public/mail.png";
import c3 from "@/../public/clock.png";
import c4 from "@/../public/map.png";

import cl1 from "@/../public/cl1.png";
import cl2 from "@/../public/cl2.png";
import cl3 from "@/../public/cl3.png";
import cl4 from "@/../public/cl4.png";


export default function Contact() {
  return (
<>
     <div>
            <h1 className="flex justify-center items-center text-6xl md:text-7xl font-bold text-white bg-black py-20">
              Contact Us
            </h1>
          </div>    

    <section className="contact-section">
      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-left">
          <h2>
            You Will Grow, You Will
            <br />
            Succeed. We Promise That
          </h2>

          <p>
            Pellentesque arcu facilisis nunc mi proin. Dignissim mattis in
            lectus tincidunt tincidunt ultrices. Diam convallis morbi
            pellentesque adipiscing
          </p>

          <div className="info-grid">

            <div className="info-item">
             <Image src={c1} alt="Phone" className="icon" />
              <h3>Call for inquiry</h3>
              <p>+257 388-6895</p>
            </div>

            <div className="info-item">
             <Image src={c2} alt="Email" className="icon" />
              <h3>Send us email</h3>
              <p>kramulous@sbcglobal.net</p>
            </div>

            <div className="info-item">
             <Image src={c3} alt="Clock" className="icon" />
              <h3>Opening hours</h3>
              <p>Mon - Fri: 10AM - 10PM</p>
            </div>

            <div className="info-item">
             <Image src={c4} alt="Map" className="icon" />
              <h3>Office</h3>
              <p>19 North Road Piscataway, NY 08854</p>
            </div>

          </div>
        </div>

        {/* Right Side Form */}
        <div className="contact-form-box">
          <h3>Contact Info</h3>

          <p className="form-subtitle">
            Nibh dis faucibus proin lacus tristique
          </p>

          <form>
            <div className="form-row">
              <div>
                <label>First Name</label>
                <input type="text" placeholder="Your name" />
              </div>

              <div>
                <label>Last Name</label>
                <input type="text" placeholder="Your last name" />
              </div>
            </div>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Your E-mail address"
            />

            <label>Message</label>
            <textarea
              placeholder="Your message..."
              rows="6"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>

    <div className="mt-16 w-full overflow-hidden">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7009.334881986703!2d77.250079!3d28.549714000000005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3cf0fa997a5%3A0x9f960e33bba19672!2sDigital%20Markitors%20-%20Best%20Digital%20Marketing%20and%20SEO%20Company%20in%20Delhi!5e0!3m2!1sen!2sin!4v1780538942667!5m2!1sen!2sin"
    className="w-full h-[600px] border-0"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="w-full bg-white py-8">
  <div className="max-w-6xl mx-auto flex flex-wrap justify-around items-center gap-25 ">
    <Image src={cl1} alt="Client 1" width={150} height={100} />
    <Image src={cl2} alt="Client 2" width={150} height={100} />
    <Image src={cl3} alt="Client 3" width={150} height={100} />
    <Image src={cl4} alt="Client 4" width={150} height={100} />
  </div>
</div>


    </>
  );
}