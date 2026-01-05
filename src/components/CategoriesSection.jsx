import React, { useRef } from "react";
import "./CategoriesSection.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import action from "../assets/movies/Action5.png";
import adventure from "../assets/movies/Adventure6.png";
import comedy from "../assets/movies/Comedy7.png";
import drama from "../assets/movies/Drama8.png";
import horror from "../assets/movies/Horror9.png";

const categories = [
  { title: "Action", image: action },
  { title: "Adventure", image: adventure },
  { title: "Comedy", image: comedy },
  { title: "Drama", image: drama },
  { title: "Horror", image: horror },
];

export default function CategoriesSection() {
  const scrollRef = useRef(null);

  const scroll = (dir = "right") => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth; // scroll by visible width
    scrollRef.current.scrollBy({ left: dir === "left" ? -width * 0.7 : width * 0.7, behavior: "smooth" });
  };

  return (
    <section className="categories-section">
      <div className="categories-inner"> {/* центрирующий контейнер */}
        <div className="categories-header">
          <h2>Explore our wide variety of categories</h2>
          <p>
            Whether you're looking for a comedy to make you laugh, a drama to make you think, or a documentary to
            learn something new
          </p>
        </div>

        <div className="slider-wrap">
          <button className="arrow-btn left" onClick={() => scroll("left")} aria-label="scroll left">
            <FaArrowLeft />
          </button>

          <div className="categories-slider" ref={scrollRef}>
            {categories.map((cat, i) => (
              <div className="category-card" key={i}>
                <div className="category-images">
                  {/* отображаем 4 мини-поста внутри карточки (как в макете) */}
                  <img src={cat.image} alt={cat.title} />
                  <img src={cat.image} alt={cat.title} />
                  <img src={cat.image} alt={cat.title} />
                  <img src={cat.image} alt={cat.title} />
                </div>
                <div className="category-footer">
                  <span>{cat.title}</span>
                  <span className="chev">{/* стрелка внутри карточки */}→</span>
                </div>
              </div>
            ))}
          </div>

          <button className="arrow-btn right" onClick={() => scroll("right")} aria-label="scroll right">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
