import { motion } from "framer-motion";

type EmotionType =
  | "love"
  | "calm"
  | "happy"
  | "angry"
  | "sad"
  | "fear"
  | "neutral";

interface EmotionOrbProps {
  emotion: EmotionType;
  intensity: number;
  isVisible: boolean;
}

const emotionConfig: Record<
  EmotionType,
  { label: string; emoji: string; color: string }
> = {
  love: {
    label: "Love",
    emoji: "💕",
    color: "var(--emotion-love)",
  },
  calm: {
    label: "Calm",
    emoji: "🌊",
    color: "var(--emotion-calm)",
  },
  happy: {
    label: "Happy",
    emoji: "✨",
    color: "var(--emotion-happy)",
  },
  angry: {
    label: "Angry",
    emoji: "🔥",
    color: "var(--emotion-angry)",
  },
  sad: {
    label: "Sad",
    emoji: "💧",
    color: "var(--emotion-sad)",
  },
  fear: {
    label: "Fear",
    emoji: "😰",
    color: "var(--emotion-fear)",
  },
  neutral: {
    label: "Neutral",
    emoji: "😐",
    color: "var(--emotion-neutral)",
  },
};

export const EmotionOrb = ({
  emotion,
  intensity,
  isVisible,
}: EmotionOrbProps) => {
  if (!isVisible) return null;

  const config = emotionConfig[emotion];
  const size = 180 + intensity * 80;

  return (
    <motion.div
      className="flex flex-col items-center gap-8"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Orb */}
      <div className="relative">
        {/* Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border border-white/20"
          style={{
            width: size + 40,
            height: size + 40,
            left: -20,
            top: -20,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* MAIN ORB (FIXED) */}
        <motion.div
          className="rounded-full"
          style={{
            width: size,
            height: size,
            background: `radial-gradient(circle at 30% 30%, 
              hsl(${config.color}) 0%, 
              hsl(${config.color} / 0.6) 40%, 
              hsl(${config.color} / 0.2) 70%)`,
            boxShadow: `0 0 80px hsl(${config.color} / 0.6)`,
          }}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Label */}
      <div className="text-center">
        <div className="flex items-center gap-3 justify-center mb-2">
          <span className="text-3xl">{config.emoji}</span>
          <h2 className="text-3xl font-display font-semibold">
            {config.label}
          </h2>
        </div>
        <p className="text-muted-foreground">
          Intensity: {Math.round(intensity * 100)}%
        </p>
      </div>
    </motion.div>
  );
};

export default EmotionOrb;
