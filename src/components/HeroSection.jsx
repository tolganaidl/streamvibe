import React, { useEffect, useState } from "react";
import "./HeroSection.scss";

// Импортируем твои картинки
import img1 from "../assets/movies/Image1.png";
import img2 from "../assets/movies/Image2.png";
import img3 from "../assets/movies/Image3.png";
import img4 from "../assets/movies/Image4.png";

const images = [img1, img2, img3, img4];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${images[currentImage]})`,
      }}
    >
      <div className="hero-overlay">
        <h1>The Best Streaming Experience</h1>
        <p>
          StreamVibe is the best streaming experience for watching your favorite
          movies and shows on demand, anytime, anywhere. Enjoy a wide variety of
          content, including blockbusters, classic movies, and popular series.
        </p>
        <button>Start Watching Now</button>
      </div>
    </section>
  );
}
