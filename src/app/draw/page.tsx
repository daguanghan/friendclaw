"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, RotateCcw, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

const GIFTS = [
  { id: 1, name: "星空手账", category: "文创", color: "purple", emoji: "📓" },
  { id: 2, name: "多肉盆栽", category: "植物", color: "green", emoji: "🌵" },
  { id: 3, name: "香薰蜡烛", category: "生活", color: "orange", emoji: "🕯️" },
  { id: 4, name: "钥匙挂件", category: "配饰", color: "pink", emoji: "🔑" },
  { id: 5, name: "胶片相机", category: "摄影", color: "blue", emoji: "📷" },
  { id: 6, name: "咖啡挂耳", category: "美食", color: "amber", emoji: "☕" },
  { id: 7, name: "手绘明信片", category: "艺术", color: "rose", emoji: "🎨" },
  { id: 8, name: "迷你拼图", category: "益智", color: "cyan", emoji: "🧩" },
];

export default function DrawPage() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnGift, setDrawnGift] = useState<typeof GIFTS[0] | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleDraw = () => {
    setIsDrawing(true);
    setShowResult(false);
    
    // Simulate drawing animation
    setTimeout(() => {
      const randomGift = GIFTS[Math.floor(Math.random() * GIFTS.length)];
      setDrawnGift(randomGift);
      setIsDrawing(false);
      setShowResult(true);
    }, 2500);
  };

  const handleReset = () => {
    setDrawnGift(null);
    setShowResult(false);
    setIsDrawing(false);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Sparkles className="w-6 h-6 text-purple-400 group-hover:rotate-12 transition-transform" />
            <span className="font-bold text-xl gradient-text">FriendClaw</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/draw" className="text-white font-medium">抽礼物</Link>
            <Link href="/match" className="text-zinc-500 hover:text-white transition-colors">匹配</Link>
            <Link href="/profile" className="text-zinc-500 hover:text-white transition-colors">我的</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            抽取你的<span className="gradient-text">专属礼物</span>
          </h1>
          <p className="text-zinc-400">点击盲盒，看看今天命运给你准备了什么惊喜</p>
        </motion.div>

        {/* Draw Area */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!drawnGift ? (
              <motion.div
                key="box"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass rounded-3xl p-12 sm:p-16 text-center"
              >
                {/* Gift Box */}
                <motion.button
                  onClick={handleDraw}
                  disabled={isDrawing}
                  whileHover={!isDrawing ? { scale: 1.02 } : {}}
                  whileTap={!isDrawing ? { scale: 0.98 } : {}}
                  className="relative w-48 h-48 mx-auto mb-8"
                >
                  <AnimatePresence>
                    {isDrawing ? (
                      <motion.div
                        key="shaking"
                        animate={{
                          rotate: [-5, 5, -5, 5, 0],
                          scale: [1, 1.1, 1, 1.1, 1.2],
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: 4,
                          ease: "easeInOut",
                        }}
                        className="w-full h-full"
                      >
                        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 flex items-center justify-center shadow-2xl"
                        >
                          <Gift className="w-20 h-20 text-white" />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full h-full"
                      >
                        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 flex items-center justify-center shadow-2xl animate-pulse-glow cursor-pointer"
                        >
                          <Gift className="w-20 h-20 text-white" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Sparkles around box */}
                  <motion.div
                    animate={{
                      opacity: [0.5, 1, 0.5],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="absolute -top-4 -right-4"
                  >
                    <Sparkles className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                  <motion.div
                    animate={{
                      opacity: [0.5, 1, 0.5],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.5,
                    }}
                    className="absolute -bottom-4 -left-4"
                  >
                    <Sparkles className="w-6 h-6 text-cyan-400" />
                  </motion.div>
                </motion.button>

                <p className="text-zinc-400 mb-2">{isDrawing ? "正在开启盲盒..." : "点击盲盒开始抽取"}</p>
                
                {!isDrawing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-zinc-500"
                  >
                    今日剩余抽取次数：<span className="text-purple-400 font-bold">3</span>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="glass rounded-3xl p-8 sm:p-12 text-center"
              >
                {/* Success Animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                >
                  <span className="text-6xl">{drawnGift.emoji}</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <p className="text-sm text-zinc-500 mb-2">恭喜你抽到了</p>
                  <h2 className="text-3xl font-bold mb-2">{drawnGift.name}</h2>
                  <span className="inline-block px-4 py-1 rounded-full text-sm bg-white/10 text-zinc-300">
                    {drawnGift.category}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/10"
                >
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Heart className="w-5 h-5 text-pink-400" />
                    <span className="font-semibold">寻找你的礼物缘分</span>
                  </div>
                  <p className="text-sm text-zinc-400 mb-4">
                    已有 <span className="text-cyan-400 font-bold">12</span> 位同学抽到了 {drawnGift.name}
                  </p>
                  <Link
                    href="/match"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:scale-105 transition-transform"
                  >
                    查看匹配
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  onClick={handleReset}
                  className="mt-6 flex items-center gap-2 mx-auto text-zinc-500 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  再抽一次
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gift Collection Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h3 className="text-lg font-semibold mb-4 text-center">本期礼物图鉴</h3>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {GIFTS.map((gift, index) => (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className={`aspect-square rounded-xl flex items-center justify-center text-2xl transition-all ${
                  drawnGift?.id === gift.id
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 ring-2 ring-white"
                    : "glass hover:bg-white/10"
                }`}
              >
                {gift.emoji}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
