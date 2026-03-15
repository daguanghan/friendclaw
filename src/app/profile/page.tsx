"use client";

import { motion } from "framer-motion";
import { Sparkles, Gift, Heart, MapPin, Settings, LogOut, ChevronRight, Star, Package, Users } from "lucide-react";
import Link from "next/link";

const MY_GIFTS = [
  { id: 1, name: "星空手账", date: "2026-03-15", status: "匹配中", emoji: "📓" },
  { id: 2, name: "多肉盆栽", date: "2026-03-10", status: "已领取", emoji: "🌵", with: "小雨" },
  { id: 3, name: "香薰蜡烛", date: "2026-03-05", status: "已领取", emoji: "🕯️", with: "阿杰" },
];

const STATS = [
  { label: "抽取次数", value: 12, icon: Package },
  { label: "成功匹配", value: 5, icon: Heart },
  { label: "认识朋友", value: 3, icon: Users },
];

export default function ProfilePage() {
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
            <Link href="/match" className="text-zinc-500 hover:text-white transition-colors">匹配</Link>
            <Link href="/profile" className="text-white font-medium">我的</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 mb-6"
        >
          <div className="flex items-center gap-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.1 }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 p-1"
            >
              <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-4xl">
                👤
              </div>
            </motion.div>
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-2xl font-bold mb-1">同学_9527</h1>
                <p className="text-zinc-400 text-sm mb-3">北京大学 · 计算机系 · 大三</p>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1 text-sm text-zinc-500">
                    <MapPin className="w-4 h-4" />
                    北京
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300">
                    <Star className="w-3 h-3" />
                    LV.3 探索者
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-zinc-400 text-sm leading-relaxed"
          >
            喜欢探索新鲜事物，希望通过 FriendClaw 认识更多有趣的朋友。手账爱好者，咖啡依赖者。
          </motion.p>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-3 mt-6"
          >
            <button className="flex-1 py-2.5 rounded-xl bg-white/10 text-sm font-medium hover:bg-white/20 transition-colors">
              编辑资料
            </button>
            <button className="flex-1 py-2.5 rounded-xl bg-white/10 text-sm font-medium hover:bg-white/20 transition-colors">
              我的二维码
            </button>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mb-6"
        >
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="glass rounded-2xl p-4 text-center"
            >
              <stat.icon className="w-5 h-5 mx-auto mb-2 text-purple-400" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-zinc-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* My Gifts History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">礼物记录</h2>
            <Link href="/gifts" className="text-sm text-zinc-500 hover:text-white transition-colors flex items-center gap-1">
              查看全部
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {MY_GIFTS.map((gift, index) => (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-2xl"
                >
                  {gift.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{gift.name}</h3>
                  <p className="text-xs text-zinc-500">{gift.date}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs ${
                    gift.status === "已领取"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-purple-500/20 text-purple-400"
                  }`}>
                    {gift.status}
                  </span>
                  {gift.with && (
                    <p className="text-xs text-zinc-500 mt-1">与 {gift.with}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-3xl p-6 mb-6"
        >
          <h2 className="text-lg font-bold mb-6">我的成就</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { emoji: "🎯", name: "初次尝试", desc: "第一次抽礼物", unlocked: true },
              { emoji: "🤝", name: "破冰者", desc: "完成首次见面", unlocked: true },
              { emoji: "🌟", name: "收藏家", desc: "收集5种礼物", unlocked: true },
              { emoji: "🔥", name: "连胜", desc: "连续7天登录", unlocked: false },
            ].map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className={`text-center p-4 rounded-2xl transition-all ${
                  achievement.unlocked
                    ? "bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                    : "bg-white/5 opacity-50"
                }`}
              >
                <div className="text-3xl mb-2">{achievement.emoji}</div>
                <div className="text-sm font-medium mb-1">{achievement.name}</div>
                <div className="text-xs text-zinc-500">{achievement.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-3xl overflow-hidden"
        >
          {[
            { icon: Gift, label: "我的礼物", href: "/my-gifts" },
            { icon: Heart, label: "匹配记录", href: "/match-history" },
            { icon: Settings, label: "设置", href: "/settings" },
          ].map((item, index, array) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between p-4 hover:bg-white/5 transition-colors ${
                index !== array.length - 1 ? "border-b border-white/10" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-zinc-400" />
                <span>{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-600" />
            </Link>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="w-full mt-6 py-4 flex items-center justify-center gap-2 text-zinc-500 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          退出登录
        </motion.button>
      </div>
    </div>
  );
}
