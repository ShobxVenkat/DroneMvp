import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/orbitron/700.css";

const videos = ["/drone1.mp4", "/drone3.mp4", "/dronecleaning.mp4"];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const nextVideo = () => setCurrent((prev) => (prev + 1) % videos.length);
  const prevVideo = () =>
    setCurrent((prev) => (prev - 1 + videos.length) % videos.length);

  useEffect(() => {
    if (isPlaying) videoRef.current?.play();
    else videoRef.current?.pause();
  }, [isPlaying, current]);

  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 
                 bg-[#05070f] text-white relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent blur-3xl" />

      {/* Hero Text */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-orbitron font-bold leading-tight max-w-4xl"
      >
        Drone-powered{" "}
        <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent font-extrabold">
          solar
        </span>{" "}
        panel cleaning —{" "}
        <motion.span
          animate={{ x: [0, -2, 2, -2, 2, 0], scale: [1, 1.03, 1] }}
          transition={{
            repeat: Infinity,
            duration: 0.35,
            repeatType: "mirror",
          }}
          className="inline-block text-blue-400 font-bold tracking-wide"
        >
          faster
        </motion.span>
        , <span className="text-red-500 font-bold">safer</span>, and{" "}
        <span className="text-cyan-400 font-semibold">water-efficient</span>.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-gray-400 mt-6 max-w-2xl text-lg font-inter leading-relaxed"
      >
        Our drones clean your panels 5× faster without touching the surface —
        ideal for large rooftop or solar farm installations.
      </motion.p>

      {/* Video Carousel */}
      <div className="relative w-full max-w-3xl mt-12 rounded-2xl overflow-hidden shadow-xl border border-white/10">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <video
            ref={videoRef}
            src={videos[current]}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-auto object-cover select-none"
          />
        </motion.div>

        {/* Play / Pause Button */}
      

        {/* Left Button */}
        <button
          onClick={prevVideo}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full 
                     hover:bg-black/60 transition"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Right Button */}
        <button
          onClick={nextVideo}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full 
                     hover:bg-black/60 transition"
        >
          <ChevronRight size={14} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {videos.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-all ${
                i === current ? "bg-white scale-125" : "bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
