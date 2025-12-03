import React from "react";
import { motion } from "framer-motion";

const FAQSection = () => {
  const faqData = [
    {
      question: "What is Lotus Game Web App?",
      answer:
        "Lotus Game Web App is an online platform where users can explore, rate, and play different types of games including Action, Puzzle, Adventure, Arcade, and Strategy.",
    },
    {
      question: "Do I need an account to play games?",
      answer:
        "You can browse all games without an account, but to see game details, rate games, or access personalized features, you must create an account.",
    },
    {
      question: "How does the game rating system work?",
      answer:
        "Each game comes with a rating based on user feedback. You can sort games by Low to High or High to Low rating directly on the All Games page.",
    },
    {
      question: "Is my personal information secured?",
      answer:
        "Yes, we use Firebase Authentication and secure login methods. Your data is safely stored and protected with industry-standard security.",
    },
    {
      question: "Can I view games by category?",
      answer:
        "Absolutely! You can browse games by Action, Adventure, Puzzle, and more. Click any category in the slider to see category-wise games.",
    },
    {
      question: "Which technologies are used in this project?",
      answer:
        "This app is built using React, TailwindCSS, DaisyUI, Firebase Auth, Context API, and Framer Motion.",
    },
  ];

  return (
    <div className="py-12 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-center mb-8 gradient-text"
      >
        Frequently Asked Questions (FAQ)
      </motion.h2>

      <div className="space-y-4">
        {faqData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="collapse collapse-arrow shadow"
          >
            <input type="checkbox" />
            <div className="collapse-title gradient-text text-lg font-semibold">
              {item.question}
            </div>
            <div className="collapse-content gradient-text">
              <p className="">{item.answer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
