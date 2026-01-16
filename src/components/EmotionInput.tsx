import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface EmotionInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const EmotionInput = ({ onAnalyze, isLoading }: EmotionInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text.trim());
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-emotion-love/20 via-emotion-calm/20 to-emotion-happy/20 rounded-2xl blur-xl opacity-50" />

        <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-2 shadow-2xl">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Describe how you're feeling right now..."
            rows={3}
            className="w-full text-lg px-6 py-4 resize-none min-h-[120px] font-body focus:outline-none"
            style={{
              color: "#000",          // ✅ TEXT VISIBLE
              caretColor: "#000",     // ✅ CURSOR VISIBLE
              backgroundColor: "#fff" // ✅ BACKGROUND FIX
            }}
          />

          <div className="flex justify-between items-center px-4 pb-2">
            <p className="text-sm text-muted-foreground">
              {text.length > 0 && `${text.length} characters`}
            </p>

            <motion.button
              type="submit"
              disabled={!text.trim() || isLoading}
              className="group relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] rounded-xl font-display font-medium text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              whileHover={{ scale: 1.02, backgroundPosition: "100% 0" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              {isLoading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              <span>{isLoading ? "Analyzing..." : "Reveal My Mood"}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.form>
  );
};

export default EmotionInput;
