import React, { useRef } from "react";
import { motion } from "framer-motion";
import "./GenresSection.scss";

import ActionImg from "../assets/movies/Action5.png";
import AdventureImg from "../assets/movies/Adventure6.png";
import ComedyImg from "../assets/movies/Comedy7.png";
import DramaImg from "../assets/movies/Drama8.png";
import HorrorImg from "../assets/movies/Horror9.png";

export default function GenresSection() {
  const scrollRef = useRef(null);

  const genres = [
    { name: "Action", image: ActionImg },
    { name: "Adventure", image: AdventureImg },
    { name: "Comedy", image: ComedyImg },
    { name: "Drama", image: DramaImg },
    { name: "Horror", image: HorrorImg },
  ];

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount =
        direction === "left" ? -current.offsetWidth / 1.5 : current.offsetWidth / 1.5;

      current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="genres-section">
      <div className="container">
        {/* Заголовок и стрелки */}
        <div className="genres-header">
          <div>
            <span className="badge">Movies</span>
            <h2>Our Genres</h2>
          </div>

          <div className="genres-arrows">
            <button className="arrow-btn" onClick={() => scroll("left")}>
              <i className="ri-arrow-left-line"></i>
            </button>
            <div className="dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <button className="arrow-btn" onClick={() => scroll("right")}>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>

        {/* Скроллируемые карточки */}
        <div className="genres-grid" ref={scrollRef}>
          {genres.map((genre, index) => (
            <motion.div
              key={genre.name}
              className="genre-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <img src={genre.image} alt={genre.name} />
              <p>{genre.name}</p>
              <i className="ri-arrow-right-line arrow"></i>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
