import "./Hero.css";
import heroImg from "../assets/hermosa header.png";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="hero" />
    </section>
  );
}

export default Hero;