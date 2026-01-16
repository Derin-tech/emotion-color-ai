import { motion } from "framer-motion";

const orbs = [
  { size: 300, x: "10%", y: "20%", color: "var(--emotion-love)", delay: 0 },
  { size: 200, x: "80%", y: "30%", color: "var(--emotion-calm)", delay: 1 },
  { size: 250, x: "70%", y: "70%", color: "var(--emotion-happy)", delay: 2 },
  { size: 180, x: "20%", y: "75%", color: "var(--emotion-sad)", delay: 1.5 },
  { size: 150, x: "50%", y: "10%", color: "var(--primary)", delay: 0.5 },
];

export const FloatingOrbs = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            transform: "translate(-50%, -50%)",
            backgroundColor: `hsl(${orb.color})`,
            opacity: 0.25, // 🔥 soft glow, not overpowering
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 18 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;
