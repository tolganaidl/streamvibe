import React from "react";
import "./FooterBanner.css";
import backgroundImage from "../assets/movies/Background Images.png";

export default function FooterBanner() {
  return (
    <section
      className="footer-banner"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="footer-banner-content">
        <h2>Start your free trial today!</h2>
        <p>
          This is a clear and concise call to action that encourages users to
          sign up for a free trial of StreamVibe.
        </p>

        
      </div>
    </section>
  );
}
