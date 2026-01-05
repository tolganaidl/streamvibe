import React from "react";
import { motion } from "framer-motion";
import "./Movies.css";

import avengersBg from "../assets/movies/avengers-bg.jpg";
import GenresSection from "../components/GenresSection";

export default function Movies() {
  return (
    <>
      {/* --- Hero секция --- */}
      <section className="movies-page">
        <motion.div
          className="movies-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          style={{ backgroundImage: `url(${avengersBg})` }}
        >
          <div className="overlay">
            <motion.div
              className="movies-content"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <h1 className="movies-title">Avengers: Endgame</h1>
              <p className="movies-desc">
                With the help of remaining allies, the Avengers must assemble once
                more in order to undo Thanos’s actions and restore balance to the
                universe, no matter what consequences may be in store.
              </p>

              <div className="movies-buttons">
                <button className="btn-play">▶ Play Now</button>
                <button className="btn-add">＋ Add to List</button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- GenresSection ниже Hero --- */}
      <GenresSection />
    </>
  );
}
