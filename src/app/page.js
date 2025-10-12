"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Star, Moon, Sun } from "lucide-react";

export default function Home() {
  const messages = [
    "Luseyyyy... ithoda love pani 3 years agiduchi and now we are enter into the 4th year,i hope we can continue like this and end ❤️",
    "starting la frd ah pesunalum apala irudhu close ah ahuku aprm love ah change agum pothu konjam different ah irudhuchi...irudhalum ne accept panathuku aprm elamey change agiduchi....thanks for all that😭❤️🌟",
    "oct 13 enoda life change ana one day. I want to spend my life with you. 💖"
  ];

  const images = [
    ["/love-2.jpg"],
    ["/love-4.jpg"],
    ["/love-1.jpg"]
  ];

  const [page, setPage] = useState(-1);
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [reply, setReply] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 800 });
  const [isSaving, setIsSaving] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (page >= 0 && page < messages.length && index < messages[page].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + messages[page][index]);
        setIndex(index + 1);
      }, 40);
      return () => clearTimeout(timeout);
    }
  }, [index, page]);

  useEffect(() => {
    // Set window size on client side only
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    setIsMounted(true);
    
    // Generate particles once on mount
    const generatedParticles = [...Array(20)].map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(generatedParticles);
    
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (page === -1) {
      const interval = setInterval(() => {
        const id = Date.now();
        setHearts((prev) => [...prev, { id, x: Math.random() * 100 }]);
        setTimeout(() => {
          setHearts((prev) => prev.filter((heart) => heart.id !== id));
        }, 3000);
      }, 400);
      return () => clearInterval(interval);
    }
  }, [page]);

  const handleNext = () => {
    setPage(page + 1);
    setText("");
    setIndex(0);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (reply.trim()) {
      setIsSaving(true);
      
      try {
        // Option 1: Using Formspree (Free, easy setup)
        // Sign up at https://formspree.io/ and replace YOUR_FORM_ID
        const formspreeResponse = await fetch('https://formspree.io/f/xnnggaky', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            reply: reply,
            timestamp: new Date().toISOString(),
            message: "Partner's reply received! 💕"
          })
        });

        if (formspreeResponse.ok) {
          setSubmitted(true);
          console.log("✅ Reply saved successfully!");
        } else {
          throw new Error("Failed to save reply");
        }
      } catch (error) {
        console.error("Error saving reply:", error);
        // Still show the reply even if saving fails
        setSubmitted(true);
        alert("Reply displayed but couldn't be saved. Please take a screenshot!");
      } finally {
        setIsSaving(false);
      }
    }
  };

  const isEndPage = page >= messages.length;

  const getGradient = () => {
    if (page === -1) return "bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-500";
    if (page === 0) return "bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400";
    if (page === 1) return "bg-gradient-to-br from-orange-400 via-rose-400 to-pink-400";
    if (page === 2) return "bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400";
    return "bg-gradient-to-br from-pink-500 via-rose-500 to-red-400";
  };

  return (
    <main className={`relative flex flex-col items-center justify-center min-h-screen text-center text-white transition-all duration-1000 overflow-hidden ${getGradient()}`}>
      {/* Floating particles background */}
      {isMounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute"
              initial={{ x: particle.x, y: -20 }}
              animate={{
                y: windowSize.height + 20,
                x: particle.x + (Math.random() - 0.5) * 200,
                rotate: 360,
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "linear",
                delay: particle.delay,
              }}
            >
              <Sparkles className="text-white/20" size={particle.size} />
            </motion.div>
          ))}
        </div>
      )}

      {page === -1 ? (
        // Start Page with Beating Heart
        <motion.div 
          className="relative z-10 flex flex-col items-center space-y-8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Floating hearts */}
          <AnimatePresence>
            {hearts.map((heart) => (
              <motion.div
                key={heart.id}
                className="absolute text-4xl"
                style={{ left: `${heart.x}%`, bottom: 0 }}
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: -600, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3, ease: "easeOut" }}
              >
                ❤️
              </motion.div>
            ))}
          </AnimatePresence>

          <motion.div
            className="text-8xl cursor-pointer select-none drop-shadow-2xl"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -5, 5, -5, 0]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            onClick={handleNext}
          >
            💖
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-3"
          >
            <h1 className="text-4xl font-bold tracking-wide drop-shadow-lg">
              A Special Message For You
            </h1>
            <p className="text-xl opacity-90 flex items-center justify-center gap-2">
              <Heart className="inline" size={20} fill="currentColor" />
              Tap the heart to begin
              <Heart className="inline" size={20} fill="currentColor" />
            </p>
          </motion.div>

          <div className="flex gap-4 mt-8">
            <Star className="text-yellow-300 animate-pulse" fill="currentColor" size={24} />
            <Moon className="text-blue-200 animate-bounce" fill="currentColor" size={24} />
            <Sun className="text-yellow-200 animate-spin" fill="currentColor" size={24} style={{ animationDuration: '3s' }} />
          </div>
        </motion.div>
      ) : isEndPage ? (
        // Final Reply Page
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center space-y-6 p-8 max-w-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="relative"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="absolute -inset-4 bg-white/20 rounded-3xl blur-xl"></div>
            <motion.img
              src="/love-6.jpg"
              alt="final love"
              className="relative rounded-3xl shadow-2xl border-4 border-white/30 max-w-[85vw] max-h-[50vh] object-cover"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
            />
          </motion.div>

          <motion.div
            className="space-y-4 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                >
                  <Heart size={20} fill="currentColor" className="text-red-300" />
                </motion.div>
              ))}
            </div>

            <h1 className="text-4xl font-bold mb-3 drop-shadow-lg">
              Forever & Always 💕
            </h1>
            <p className="text-lg max-w-md leading-relaxed opacity-95">
              Thank you for filling my life with love, laughter, and countless beautiful memories. You mean everything to me.
            </p>
          </motion.div>

          {!submitted ? (
            <motion.form
              onSubmit={handleReplySubmit}
              className="flex flex-col items-center space-y-4 w-full max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Your reply... 💌"
                  className="px-6 py-4 rounded-2xl text-gray-800 w-full focus:outline-none focus:ring-4 focus:ring-white/50 transition-all shadow-xl backdrop-blur-sm bg-white/95"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                />
                <Heart className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-400" size={20} />
              </div>
              <motion.button
                type="submit"
                disabled={isSaving}
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl shadow-2xl hover:shadow-pink-500/50 transition-all font-semibold text-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isSaving ? 1 : 1.05, y: isSaving ? 0 : -2 }}
                whileTap={{ scale: isSaving ? 1 : 0.95 }}
              >
                {isSaving ? "Sending..." : "Send with Love"} <Heart size={18} fill="currentColor" />
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              className="mt-6 bg-white/20 backdrop-blur-md p-6 rounded-2xl text-lg border border-white/30 shadow-2xl max-w-md"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
            >
              <p className="text-sm uppercase tracking-wider opacity-75 mb-2">Your Reply:</p>
              <p className="font-semibold italic text-xl">{reply}</p>
              <div className="flex justify-center gap-2 mt-4">
                <Heart size={16} fill="currentColor" className="text-red-300 animate-pulse" />
                <Heart size={16} fill="currentColor" className="text-red-300 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <Heart size={16} fill="currentColor" className="text-red-300 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          )}
        </motion.div>
      ) : (
        // Message + Image pages
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center space-y-8 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {images[page].map((imgSrc, i) => (
              <motion.div
                key={imgSrc}
                className="relative"
                initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              >
                <div className="absolute -inset-3 bg-white/20 rounded-3xl blur-lg"></div>
                <motion.img
                  src={imgSrc}
                  alt={`love-${i}`}
                  className="relative rounded-3xl shadow-2xl border-4 border-white/30 max-w-[85vw] max-h-[50vh] object-cover"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <motion.div
                  className="absolute -top-2 -right-2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="text-yellow-300" fill="currentColor" size={28} />
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.p
              key={page}
              className="text-xl md:text-2xl leading-relaxed px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {text}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block ml-1"
              >
                |
              </motion.span>
            </motion.p>
          </motion.div>

          {index === messages[page].length && (
            <motion.button
              onClick={handleNext}
              className="mt-6 px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl text-lg font-semibold shadow-2xl hover:shadow-pink-500/50 transition-all flex items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              {page === messages.length - 1 ? (
                <>
                  Continue <Heart size={20} fill="currentColor" />
                </>
              ) : (
                <>
                  Next <Sparkles size={20} />
                </>
              )}
            </motion.button>
          )}
        </motion.div>
      )}
    </main>
  );
}