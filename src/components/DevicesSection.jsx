import React from "react";
import "./DevicesSection.css";
import { motion } from "framer-motion";

// Импорт иконок (твои файлы в src/assets/movies)
import smartphone from "../assets/movies/Icon1.png";
import tablet from "../assets/movies/Icon2.png";
import smarttv from "../assets/movies/Icon3.png";
import laptop from "../assets/movies/Icon4.png";
import gaming from "../assets/movies/Icon5.png";
import vr from "../assets/movies/Icon6.png";

const devices = [
  {
    icon: smartphone,
    title: "Smartphones",
    description:
      "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store.",
  },
  {
    icon: tablet,
    title: "Tablet",
    description:
      "StreamVibe is optimized for both Android and iOS tablets. Download our app from the Google Play Store or the Apple App Store.",
  },
  {
    icon: smarttv,
    title: "Smart TV",
    description:
      "Enjoy StreamVibe on your smart TV for the best home entertainment experience.",
  },
  {
    icon: laptop,
    title: "Laptops",
    description:
      "StreamVibe is compatible with Windows and macOS. Watch your favorite content anywhere.",
  },
  {
    icon: gaming,
    title: "Gaming Consoles",
    description:
      "Experience StreamVibe on PlayStation and Xbox with full controller support.",
  },
  {
    icon: vr,
    title: "VR Headsets",
    description:
      "Immerse yourself in StreamVibe with VR for an unforgettable experience.",
  },
];

const DevicesSection = () => {
  return (
    <section className="devices">
      <div className="devices-header">
        <h2>We Provide you streaming experience across various devices.</h2>
        <p>
          With StreamVibe, you can enjoy your favorite movies and TV shows
          anytime, anywhere. Our platform is designed to be compatible with a
          wide range of devices, ensuring that you never miss a moment of
          entertainment.
        </p>
      </div>

      <div className="devices-grid">
        {devices.map((device, index) => (
          <motion.div
            key={index}
            className="device-card"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={device.icon} alt={device.title} className="device-icon" />
            <h3>{device.title}</h3>
            <p>{device.description}</p>
            <a href="#" className="device-cta">
              Learn More
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default DevicesSection;
