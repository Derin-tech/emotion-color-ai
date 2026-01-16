import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EmotionInput from "../components/EmotionInput";
import EmotionOrb from "../components/EmotionOrb";
import FloatingOrbs from "../components/FloatingOrbs";

/* ---------------- TYPES ---------------- */

type EmotionType =
  | "love"
  | "calm"
  | "happy"
  | "angry"
  | "sad"
  | "fear"
  | "neutral";

interface EmotionResult {
  emotion: EmotionType;
  intensity: number;
}

/* ---------------- HUGE EMOTION DICTIONARY ---------------- */

const EMOTION_DICTIONARY: Record<EmotionType, string[]> = {
  love: [
    "love", "luv", "ily", "i love you", "miss you", "missing you",
    "crush", "adore", "romantic", "affection", "attached",
    "in love", "obsessed", "care about", "need you", "want you",
    "heart", "feelings", "mine", "us", "together"
  ],

  happy: [
    "happy", "joy", "excited", "great", "amazing", "awesome",
    "fantastic", "good", "content", "smiling", "laughing",
    "grateful", "blessed", "peaceful", "cheerful", "thrilled",
    "positive", "fun", "yay"
  ],

  calm: [
    "calm", "relaxed", "peaceful", "chill", "fine",
    "okay", "safe", "comfortable", "serene", "balanced",
    "quiet", "still", "grounded"
  ],

  sad: [
    "sad", "down", "cry", "crying", "hurt", "heartbroken",
    "lonely", "empty", "numb", "tired", "exhausted",
    "hopeless", "lost", "missing", "depressed", "pain"
  ],

  angry: [
    "angry", "mad", "furious", "annoyed", "irritated",
    "rage", "hate", "pissed", "frustrated", "fed up",
    "resent", "betrayed", "done"
  ],

  fear: [
    "afraid", "scared", "anxious", "panic", "worried",
    "nervous", "uneasy", "overthinking", "terrified",
    "insecure", "stress", "stressed", "dread"
  ],

  neutral: []
};

/* ---------------- LOCAL DETECTOR ---------------- */

const detectEmotionLocally = (text: string): EmotionType => {
  const lower = text.toLowerCase();

  let bestEmotion: EmotionType = "neutral";
  let maxMatches = 0;

  for (const [emotion, words] of Object.entries(EMOTION_DICTIONARY)) {
    const matches = words.filter(word => lower.includes(word)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      bestEmotion = emotion as EmotionType;
    }
  }

  return bestEmotion;
};

/* ---------------- BACKEND MAP ---------------- */

const mapEmotion = (emotion: string): EmotionType => {
  if (emotion === "anxious") return "fear";
  if (
    ["love", "calm", "happy", "angry", "sad", "fear"].includes(emotion)
  ) {
    return emotion as EmotionType;
  }
  return "neutral";
};

/* ---------------- PAGE ---------------- */

const Index = () => {
  const [result, setResult] = useState<EmotionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = useCallback(async (text: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      const backendEmotion = mapEmotion(data.emotion);
      const finalEmotion =
        backendEmotion === "neutral"
          ? detectEmotionLocally(text)
          : backendEmotion;

      setResult({
        emotion: finalEmotion,
        intensity: data.intensity ?? 0.6,
      });
    } catch {
      setResult({
        emotion: detectEmotionLocally(text),
        intensity: 0.5,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <FloatingOrbs />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <motion.h1
            style={{ fontSize: "3rem", fontWeight: 700, marginBottom: "1rem" }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Emotion → Color
          </motion.h1>

          <p style={{ opacity: 0.7, marginBottom: "2rem" }}>
            Describe your feelings and watch them transform into color
          </p>

          <EmotionInput onAnalyze={handleAnalyze} isLoading={isLoading} />

          <div
            style={{
              marginTop: "64px",
              minHeight: "320px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AnimatePresence mode="wait">
              {isLoading && <p>Sensing your emotions…</p>}

              {result && !isLoading && (
                <EmotionOrb
                  emotion={result.emotion}
                  intensity={result.intensity}
                  isVisible
                />
              )}

              {!result && !isLoading && (
                <p style={{ opacity: 0.6 }}>
                  Your mood will appear here
                </p>
              )}
            </AnimatePresence>
          </div>

          <p style={{ marginTop: "32px", fontSize: "0.9rem", opacity: 0.5 }}>
            Try: “I love u”, “I feel empty”, “I’m anxious”, “I’m so happy”
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
