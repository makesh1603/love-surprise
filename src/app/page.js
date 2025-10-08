"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const messages = [
    "Luseyyyy... ithoda love pani 3 agiduchi and now we are enter into the 4th year,i hope we can continue like this and end ❤️",
    "starting la frd ah pesunalum apala irudhu close ah ahuku aprm love ah change agum pothu konjam different ah irudhuchi...irudhalum ne accept panathuku aprm elamey change agiduchi....thanks for all that😭❤️🌟",
    "oct 13 enoda life change ana one day. I want to spend my life with you. 💖"
  ];

  const images = [
  "/love-3.jpg",
  "/love-2.jpg",
  "/love-1.jpg"
];


  const backgrounds = [
    "bg-gradient-to-br from-pink-400 via-pink-200 to-pink-100",
    "bg-gradient-to-br from-orange-300 to-red-200",
    "bg-gradient-to-br from-blue-300 to-purple-200"
  ];

  const [page, setPage] = useState(-1);
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (page >= 0 && index < messages[page].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + messages[page][index]);
        setIndex(index + 1);
      }, 35);
      return () => clearTimeout(timeout);
    }
  }, [index, page]);

  const handleNext = () => {
    setPage(page + 1);
    setText("");
    setIndex(0);
  };

  return (
    <main
      className={`flex flex-col items-center justify-center min-h-screen text-center text-white transition-all duration-700 ${
        page === -1 ? "bg-gradient-to-br from-pink-400 to-pink-200" : backgrounds[page]
      }`}
    >
      {page === -1 ? (
        <motion.div
          className="text-7xl cursor-pointer select-none"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          onClick={handleNext}
        >
          ❤️
        </motion.div>
      ) : (
        <>
          <motion.img
            key={images[page]}
            src={images[page]}
            alt="love"
            className="rounded-2xl shadow-xl mb-8 max-w-[80vw] max-h-[45vh] object-cover"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 1 }}
          />

          <motion.p
            key={page}
            className="text-xl md:text-2xl max-w-xl px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {text}
          </motion.p>

          {index === messages[page].length && page < messages.length - 1 && (
            <motion.button
              onClick={handleNext}
              className="mt-10 px-6 py-3 bg-pink-500 rounded-lg text-lg shadow-lg hover:bg-pink-600 transition-transform hover:scale-105"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Next
            </motion.button>
          )}
        </>
      )}
    </main>
  );
}
