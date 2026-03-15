"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, MapPin, MessageCircle, Gift, Heart, Check, X, Clock } from "lucide-react";
import Link from "next/link";

const MOCK_MATCHES = [
  {
    id: 1,
    name: "小雨",
    avatar: "👩",
    gift: "星空手账",
    university: "北京大学",
    distance: "0.8km",
    bio: "喜欢手账和咖啡，希望能认识志同道合的朋友",
    matchTime: "2小时前",
    status: "pending",
  },
  {
    id: 2,
    name: "阿杰",
    avatar: "👨",
    gift: "星空手账",
    university: "清华大学",
    distance: "1.2km",
    bio: "摄影爱好者，记录生活中的美好瞬间",
    matchTime: "5小时前",
    status: "pending",
  },
  {
    id: 3,
    name: "晓晓",
    avatar: "👩‍🦰",
    gift: "多肉盆栽",
    university: "人民大学",
    distance: "2.5km",
    bio: "植物控，喜欢养各种多肉",
    matchTime: "1天前",
    status: "confirmed",
    meetTime: "明天下午3点",
    meetLocation: "五道口购物中心",
  },
];

export default function MatchPage() {
  const [activeTab, setActiveTab] = useState<"matches" | "confirmed">("matches");
  const [matches, setMatches] = useState(MOCK_MATCHES);

  const handleConfirm = (id: number) => {
    setMatches(matches.map(m => m.id === id ? { ...m, status: "confirmed" } : m));
  };

  const handleDecline = (id: number) => {
    setMatches(matches.filter(m => m.id !== id));
  };

  const pendingMatches = matches.filter(m => m.status === "pending");
  const confirmedMatches = matches.filter(m => m.status === "confirmed");

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Sparkles className="w-6 h-6 text-purple-400 group-hover:rotate-12 transition-transform" />
            <span className="font-bold text-xl gradient-text">FriendClaw</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/draw" className="text-zinc-500 hover:text-white transition-colors">抽礼物</Link>
            <Link href="/match" className="text-white font-medium">匹配</Link>
            <Link href="/profile" className="text-zinc-500 hover:text-white transition-colors">我的</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            我的<span className="gradient-text">礼物缘分</span>
          </h1>
          <p className="text-zinc-400">抽到相同礼物的同学，缘分让我们相遇</p>
        </motion.div>

        {/* My Current Gift */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8 flex items-center gap-4"
        >
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-3xl">
            📓
          </div>
          <div className="flex-1">
            <p className="text-sm text-zinc-500">当前礼物</p>
            <h3 className="text-xl font-bold">星空手账</h3>
            <p className="text-sm text-zinc-400">已匹配 3 位同学</p>
          </div>
          <Link
            href="/draw"
            className="px-4 py-2 rounded-xl bg-white/10 text-sm font-medium hover:bg-white/20 transition-colors"
          >
            换一批
          </Link>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-6 p-1 rounded-xl bg-white/5"
        >
          <button
            onClick={() => setActiveTab("matches")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === "matches"
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            新匹配 ({pendingMatches.length})
          </button>
          <button
            onClick={() => setActiveTab("confirmed")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === "confirmed"
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            已确认 ({confirmedMatches.length})
          </button>
        </motion.div>

        {/* Match Cards */}
        <div className="space-y-4">
          {activeTab === "matches" ? (
            pendingMatches.length > 0 ? (
              pendingMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                      {match.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-lg">{match.name}</h3>
                        <span className="text-xs text-zinc-500">{match.matchTime}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-zinc-400 mb-2">
                        <span>{match.university}</span>
                        <span className="w-1 h-1 rounded-full bg-zinc-600" />
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {match.distance}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 mb-4">{match.bio}</p>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300">
                          <Gift className="w-3 h-3" />
                          {match.gift}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleConfirm(match.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-medium text-white hover:scale-[1.02] transition-transform"
                    >
                      <Heart className="w-4 h-4" />
                      感兴趣
                    </button>
                    <button
                      onClick={() => handleDecline(match.id)}
                      className="px-4 py-3 rounded-xl bg-white/5 text-zinc-400 hover:bg-white/10 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                  <Gift className="w-10 h-10 text-zinc-600" />
                </div>
                <p className="text-zinc-500">暂无新的匹配，去抽个新礼物试试吧！</p>
              </motion.div>
            )
          ) : confirmedMatches.length > 0 ? (
            confirmedMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="glass rounded-2xl p-6 border border-green-500/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-green-400">已确认见面</span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                    {match.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{match.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-zinc-400 mb-3">
                      <span>{match.university}</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-600" />
                      <span className="flex items-center gap-1">
                        <Gift className="w-3 h-3" />
                        {match.gift}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-green-400" />
                        <span className="font-medium">{match.meetTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-green-400" />
                        <span>{match.meetLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500/20 text-green-400 font-medium hover:bg-green-500/30 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    扫码确认领取
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    发消息
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <Check className="w-10 h-10 text-zinc-600" />
              </div>
              <p className="text-zinc-500">还没有确认的见面，快去接受匹配邀请吧！</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
