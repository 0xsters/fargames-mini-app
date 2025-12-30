import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Trophy, TrendingUp } from "lucide-react";

interface FloatingToken {
  id: number;
  x: number;
  y: number;
}

export default function ClickGame() {
  const [tokens, setTokens] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [floatingTokens, setFloatingTokens] = useState<FloatingToken[]>([]);
  const [nextId, setNextId] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const tokensPerClick = 10 * multiplier;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Add tokens
    setTokens((prev) => prev + tokensPerClick);
    setClicks((prev) => prev + 1);

    // Create floating token animation
    const newToken: FloatingToken = {
      id: nextId,
      x,
      y,
    };
    setFloatingTokens((prev) => [...prev, newToken]);
    setNextId((prev) => prev + 1);

    // Remove floating token after animation
    setTimeout(() => {
      setFloatingTokens((prev) => prev.filter((t) => t.id !== newToken.id));
    }, 1000);

    // Trigger button animation
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);

    // Increase multiplier every 50 clicks
    if ((clicks + 1) % 50 === 0) {
      setMultiplier((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setTokens(0);
    setClicks(0);
    setMultiplier(1);
    setFloatingTokens([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-background/80 flex flex-col items-center justify-center p-4">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Farcaster Mini Games
          </h1>
          <p className="text-muted-foreground text-lg">Earn tokens with every click</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <motion.div
            className="bg-card border border-primary/30 rounded-lg p-6 text-center backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-primary text-3xl font-bold mb-1">{tokens.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Zap className="w-4 h-4" /> Tokens
            </div>
          </motion.div>

          <motion.div
            className="bg-card border border-secondary/30 rounded-lg p-6 text-center backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-secondary text-3xl font-bold mb-1">{clicks}</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Trophy className="w-4 h-4" /> Clicks
            </div>
          </motion.div>

          <motion.div
            className="bg-card border border-accent/30 rounded-lg p-6 text-center backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-accent text-3xl font-bold mb-1">{multiplier}x</div>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <TrendingUp className="w-4 h-4" /> Multiplier
            </div>
          </motion.div>
        </div>

        {/* Main Click Button */}
        <div className="relative mb-12">
          <motion.button
            onClick={handleClick}
            className="w-full h-64 bg-gradient-to-br from-primary/80 to-secondary/80 rounded-2xl border-2 border-primary/50 text-white font-bold text-2xl relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.2 }}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4">
              <Zap className="w-16 h-16" />
              <div>
                <div className="text-4xl font-bold">+{tokensPerClick}</div>
                <div className="text-sm text-primary-foreground/80">tokens per click</div>
              </div>
            </div>

            {/* Animated border */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.button>

          {/* Floating tokens animation */}
          <AnimatePresence>
            {floatingTokens.map((token) => (
              <motion.div
                key={token.id}
                className="absolute text-accent font-bold text-2xl pointer-events-none"
                style={{
                  left: `${token.x}px`,
                  top: `${token.y}px`,
                }}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0, y: -60 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                +{tokensPerClick}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Info Section */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8 backdrop-blur-sm">
          <h2 className="text-lg font-bold text-foreground mb-4">How to Play</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">1.</span>
              <span>Click the big button to earn tokens</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">2.</span>
              <span>Every 50 clicks increases your multiplier</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">3.</span>
              <span>Higher multiplier = more tokens per click</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">4.</span>
              <span>Earn enough tokens to unlock special rewards</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <motion.button
            onClick={resetGame}
            className="flex-1 bg-secondary/20 hover:bg-secondary/30 border border-secondary/50 rounded-lg py-3 font-semibold text-foreground transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Reset Game
          </motion.button>
          <motion.button
            className="flex-1 bg-primary/20 hover:bg-primary/30 border border-primary/50 rounded-lg py-3 font-semibold text-foreground transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Claim Rewards
          </motion.button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-xs text-muted-foreground">
          <p>Built for Farcaster • Earn tokens • Have fun</p>
        </div>
      </div>
    </div>
  );
}
