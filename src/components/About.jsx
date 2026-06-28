
import "./About.css";

import aboutImg from "../assets/about.jfif";
import visionImg from "../assets/vision.jfif";

function AboutSection() {
  return (
    <>
     
      <section className="about-section">

        <div className="about-image">
          <img src={aboutImg} alt="About Hermosa" />
        </div>

        <div className="about-content">
          <h2>About Hermosa</h2>

          <p>
            Hermosa is a luxury accessories brand dedicated to elegance,
            confidence, and timeless fashion. We carefully select handbags,
            watches, and earrings that make every woman feel beautiful.
          </p>

          <p>
            Every collection reflects sophistication, premium quality,
            and modern trends for women who love luxury.
          </p>

        </div>

      </section>

     
      <section className="vision-section">

        <div className="vision-content">
          <h2>Our Vision</h2>

          <p>
            Our vision is to become Pakistan's most trusted luxury accessories
            destination by offering premium quality, affordable luxury,
            and an unforgettable shopping experience.
          </p>

          <p>
            We believe every woman deserves to feel confident and elegant,
            every single day.
          </p>

        </div>

        <div className="vision-image">
          <img src={visionImg} alt="Our Vision" />
        </div>

      </section>
    </>
  );
}

export default AboutSection;
