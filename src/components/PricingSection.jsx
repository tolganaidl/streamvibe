import React from "react";
import { motion } from "framer-motion";
import "./PricingSection.css";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const PricingSection = () => {
  const plans = [
    {
      title: "Basic Plan",
      description:
        "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
      price: "$9.99",
    },
    {
      title: "Standard Plan",
      description:
        "Access to a wider selection of movies and shows, including most new releases and exclusive content.",
      price: "$12.99",
    },
    {
      title: "Premium Plan",
      description:
        "Access to a widest selection of movies and shows, including all new releases and Offline Viewing.",
      price: "$14.99",
    },
  ];

  return (
    <section className="pricing-section">
      <div className="pricing-header">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Choose the plan that’s right for you
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          Join StreamVibe and select from our flexible subscription options
          tailored to suit your viewing preferences. Get ready for non-stop
          entertainment!
        </motion.p>

        <motion.div
          className="toggle-buttons"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <button className="active">Monthly</button>
          <button>Yearly</button>
        </motion.div>
      </div>

      <div className="pricing-cards">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            className="plan-card"
            custom={index}
            initial="hidden"
            whileInView="visible"
            variants={cardVariants}
            viewport={{ once: true }}
          >
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <div className="price">
              <span>{plan.price}</span>
              <small>/month</small>
            </div>
            <div className="buttons">
              <button className="btn-dark">Start Free Trial</button>
              <button className="btn-red">Choose Plan</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
