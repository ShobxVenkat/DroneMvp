import { motion } from "framer-motion"
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa"
import "@fontsource/inter/500.css"
import "@fontsource/inter/700.css"
import "@fontsource/orbitron/700.css"

export default function Contact() {
  const contacts = [
    {
      icon: <FaWhatsapp size={30} />,
      label: "WhatsApp",
      value: "+91 95151 00649",
      href: "https://wa.me/919515100649",
      color: "#25D366",
    },
    {
      icon: <FaPhoneAlt size={30} />,
      label: "Call Us",
      value: "+91 95151 00649",
      href: "tel:+919515100649",
      color: "#007BFF",
    },
    {
      icon: <FaEnvelope size={30} />,
      label: "Email",
      value: "admin@chainfly.co",
      href: "mailto:admin@chainfly.co",
      color: "#EA4335",
    },
  ]

  return (
    <section className="relative min-h-[80vh] bg-[#05070f] text-white flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-blue-900/10 to-purple-900/10 blur-3xl" />

      {/* Tagline */}
     <motion.p
  initial={{ opacity: 0, y: -10 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="text-lg md:text-xl font-inter font-extrabold uppercase tracking-wider mb-4 text-center"
>
  Designed with precision — built in{" "}
  <span
    className="bg-clip-text text-transparent font-black"
    style={{
      backgroundImage:
        "linear-gradient(90deg, #FF9933, #FFFFFF, #138808)",
    }}
  >
    India
  </span>
  .
</motion.p>


      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-orbitron font-extrabold mb-14 bg-gradient-to-r 
        from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,255,255,0.3)] tracking-wider"
      >
        Get in Touch
      </motion.h2>

      {/* Contact Cards */}
      <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 w-full max-w-4xl z-10">
        {contacts.map((item, i) => (
          <motion.a
            key={i}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group flex flex-col items-center gap-3 p-8 rounded-3xl 
                       border border-white/10 bg-white/10 backdrop-blur-2xl 
                       w-64 text-center shadow-[0_0_25px_rgba(0,0,0,0.4)]
                       transition-all duration-300 hover:scale-[1.07] hover:border-white/30"
            whileHover={{
              boxShadow: `0 0 30px 4px ${item.color}40`,
            }}
          >
            {/* Icon */}
            <motion.div
              className="p-4 rounded-full"
              style={{
                backgroundColor: `${item.color}20`,
                color: item.color,
              }}
              whileHover={{
                scale: 1.3,
                rotate: 10,
                textShadow: `0 0 20px ${item.color}`,
              }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {item.icon}
            </motion.div>

            {/* Text */}
            <span className="text-lg font-inter font-semibold">{item.label}</span>
            <span className="text-gray-400 text-sm font-inter">{item.value}</span>

            {/* Spotlight Glow */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500"
              style={{
                background: `radial-gradient(circle at center, ${item.color}30 0%, transparent 70%)`,
              }}
            />

            {/* Moving shimmer */}
            <motion.div
              className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-20"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            />
          </motion.a>
        ))}
      </div>
    </section>
  )
}
