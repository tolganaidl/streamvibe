import React, { useState } from "react";
import "./FAQSection.css";
import { FaPlus, FaMinus } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    id: 1,
    question: "What is StreamVibe?",
    answer:
      "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
  },
  {
    id: 2,
    question: "How much does StreamVibe cost?",
    answer:
      "StreamVibe offers flexible subscription plans. Choose between monthly or yearly access for unlimited streaming.",
  },
  {
    id: 3,
    question: "What content is available on StreamVibe?",
    answer:
      "You can find a wide selection of movies, series, documentaries, and exclusive content from all around the world.",
  },
  {
    id: 4,
    question: "How can I watch StreamVibe?",
    answer:
      "You can watch StreamVibe on smartphones, tablets, smart TVs, laptops, and gaming consoles via the app or web browser.",
  },
  {
    id: 5,
    question: "How do I sign up for StreamVibe?",
    answer:
      "Simply visit our website, choose a subscription plan, and start streaming right away.",
  },
  {
    id: 6,
    question: "What is the StreamVibe free trial?",
    answer:
      "New users can enjoy a 7-day free trial with access to all content before committing to a plan.",
  },
  {
    id: 7,
    question: "How do I contact StreamVibe customer support?",
    answer:
      "You can contact our support team 24/7 through the Help section or via support@streamvibe.com.",
  },
  {
    id: 8,
    question: "What are the StreamVibe payment methods?",
    answer:
      "We accept credit/debit cards, PayPal, Apple Pay, and Google Pay.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-header">
        <div>
          <h2>Frequently Asked Questions</h2>
          <p>
            Got questions? We've got answers! Check out our FAQ section to find
            answers to the most common questions about StreamVibe.
          </p>
        </div>
        <button className="faq-btn">Ask a Question</button>
      </div>

      <div className="faq-grid">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-number">{String(faq.id).padStart(2, "0")}</div>
            <div className="faq-content">
              <h3>{faq.question}</h3>
              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.p
                    key="answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="faq-icon">
              {activeIndex === index ? <FaMinus /> : <FaPlus />}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

