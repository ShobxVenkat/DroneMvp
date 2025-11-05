import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/orbitron/700.css";

import axios from "axios";
import UploadImage from "./UploadImage";
import DetectionViewer from "./DetectionViewer";
import DroneControls from "./DroneControls";

const videos = ["/drone1.mp4", "/drone3.mp4", "/dronecleaning.mp4"];

export default function Hero() {
  const [image, setImage] = useState(null);
  const [detections, setDetections] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cleaningStatus, setCleaningStatus] = useState("idle");

  const handleUpload = async (imgData) => {
    setImage(imgData);
    setIsLoading(true);
    try {
      const base64Data = imgData.split(",")[1];
      const response = await axios({
        method: "POST",
        url: "https://serverless.roboflow.com/dust-detection-x0svo/1",
        params: { api_key: import.meta.env.VITE_ROBOFLOW_API_KEY },
        data: base64Data,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });
      setDetections(response.data.predictions || []);
    } catch (error) {
      console.error("Detection failed:", error);
      alert(`Detection failed: ${error.response?.data?.error || error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Fix: Don't clear detections too early
  const handleClean = () => {
    console.log("🚁 Cleaning started");
    setCleaningStatus("cleaning");
    setTimeout(() => {
      console.log("✅ Cleaning complete");
      setCleaningStatus("completed");
      // clear detections a bit later so animation shows
      setTimeout(() => {
        setDetections([]);
        setCleaningStatus("idle");
      }, 2000);
    }, 3000);
  };

  // ----- Video carousel -----
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const nextVideo = () => setCurrent((prev) => (prev + 1) % videos.length);
  const prevVideo = () => setCurrent((prev) => (prev - 1 + videos.length) % videos.length);

  useEffect(() => {
    // ✅ Fix autoplay block: safe attempt
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch((err) => console.warn("Autoplay blocked:", err.message));
    } else {
      video.pause();
    }
  }, [isPlaying, current]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-[#05070f] text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent blur-3xl pointer-events-none" />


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
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-auto object-cover select-none"
          />
        </motion.div>

        {/* Navigation buttons */}
        <button
          onClick={prevVideo}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full hover:bg-black/60 transition"
        >
          <ChevronLeft size={14} />
        </button>

        <button
          onClick={nextVideo}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full hover:bg-black/60 transition"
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

      {/* After videos section */}
      <section className="mt-16 text-center">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">Try AI Dust Detection</h2>

        <UploadImage onUpload={handleUpload} isLoading={isLoading} />

        {image && (
          <DetectionViewer
            image={image}
            predictions={detections}
            isLoading={isLoading}
            cleaningStatus={cleaningStatus}
          />
        )}

        <DroneControls
          onClean={handleClean}
          status={cleaningStatus}
          hasDetections={detections.length > 0}
        />
      </section>
    </section>
  );
}
