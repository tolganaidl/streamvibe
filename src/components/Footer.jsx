import React from "react";
import { motion } from "framer-motion";
import "./Footer.css";
import facebookIcon from "../assets/movies/Button1.png";
import twitterIcon from "../assets/movies/Button2.png";
import linkedinIcon from "../assets/movies/Button3.png";

export default function Footer() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.footer
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      <div className="footer-container">
        {[
          { title: "Home", items: ["Categories", "Devices", "Pricing", "FAQ"] },
          { title: "Movies", items: ["Gernes", "Trending", "New Release", "Popular"] },
          { title: "Shows", items: ["Gernes", "Trending", "New Release", "Popular"] },
          { title: "Support", items: ["Contact Us"] },
          { title: "Subscription", items: ["Plans", "Features"] },
        ].map((col, index) => (
          <motion.div
            className="footer-column"
            key={col.title}
            variants={fadeUp}
            transition={{ delay: index * 0.15 }}
          >
            <h4>{col.title}</h4>
            <ul>
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}

        <motion.div className="footer-column" variants={fadeUp} transition={{ delay: 0.7 }}>
          <h4>Connect With Us</h4>
          <div className="social-icons">
            {[facebookIcon, twitterIcon, linkedinIcon].map((icon, i) => (
              <motion.img
                key={i}
                src={icon}
                alt="Social Icon"
                whileHover={{ scale: 1.15, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="footer-bottom"
        variants={fadeUp}
        transition={{ delay: 0.9 }}
      >
        <p>© 2025 StreamVibe. All Rights Reserved</p>
        <div className="footer-links">
          <a href="#">Terms of Use</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookie Policy</a>
        </div>
      </motion.div>
    </motion.footer>
  );
}
