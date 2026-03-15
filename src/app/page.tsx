"use client";

import { motion } from "framer-motion";
import { Gift, Sparkles, Users, Heart, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-3xl"
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          {/* Logo/Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-full mb-8">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium text-zinc-300">大学生专属社交新体验</span>
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="gradient-text">FriendClaw</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 text-white"
          >
            抽礼物，遇知己
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            抽取神秘盲盒礼物，遇见抽到相同礼物的TA
            <br />
            线下碰面，免费领取精美包装的心意
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link
              href="/draw"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-semibold text-white text-lg transition-all duration-300 hover:scale-105 glow-primary"
            >
              <Gift className="w-6 h-6" />
              开始抽礼物
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 px-8 py-4 glass rounded-2xl font-semibold text-white text-lg transition-all duration-300 hover:bg-white/10"
            >
              <Star className="w-5 h-5 text-cyan-400" />
              了解更多
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 sm:gap-16"
          >
            {[
              { number: "10,000+", label: "已配对成功" },
              { number: "50,000+", label: "注册用户" },
              { number: "200+", label: "合作高校" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{stat.number}</div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 12] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-zinc-400 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              三步遇见<span className="gradient-text">同频的人</span>
            </h2>
            <p className="text-zinc-400 text-lg">简单有趣的社交新方式</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Gift,
                title: "抽取盲盒",
                desc: "从精心设计的礼物盲盒中抽取你的专属礼物，每一份都是独特的惊喜",
                color: "purple",
                step: "01",
              },
              {
                icon: Users,
                title: "寻找同好",
                desc: "系统会自动匹配抽到相同礼物的TA，你们有着相同的品味和选择",
                color: "cyan",
                step: "02",
              },
              {
                icon: Heart,
                title: "线下见面",
                desc: "约定时间地点碰面，扫码确认后双方免费领取精美包装的实物礼物",
                color: "pink",
                step: "03",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass rounded-3xl p-8 relative group hover:bg-white/10 transition-all duration-300"
              >
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-sm font-bold text-zinc-500 group-hover:text-white transition-colors">
                  {item.step}
                </div>
                <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <item.icon className={`w-8 h-8 text-${item.color}-400`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gifts */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              精选<span className="gradient-text">礼物盲盒</span>
            </h2>
            <p className="text-zinc-400 text-lg">每一份礼物都经过精心设计和包装</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "星空手账", category: "文创", color: "purple" },
              { name: "多肉盆栽", category: "植物", color: "green" },
              { name: "香薰蜡烛", category: "生活", color: "orange" },
              { name: "钥匙挂件", category: "配饰", color: "pink" },
              { name: "胶片相机", category: "摄影", color: "blue" },
              { name: "咖啡挂耳", category: "美食", color: "amber" },
              { name: "手绘明信片", category: "艺术", color: "rose" },
              { name: "迷你拼图", category: "益智", color: "cyan" },
            ].map((gift, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 cursor-pointer group"
              >
                <div className={`w-full aspect-square rounded-xl bg-${gift.color}-500/10 flex items-center justify-center mb-4 group-hover:bg-${gift.color}-500/20 transition-colors`}
                >
                  <Gift className={`w-12 h-12 text-${gift.color}-400`} />
                </div>
                <h3 className="font-semibold mb-1">{gift.name}</h3>
                <p className="text-sm text-zinc-500">{gift.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center glass-strong rounded-3xl p-12 sm:p-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            准备好遇见<span className="gradient-text">同频的TA</span>了吗？
          </h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
            现在就加入 FriendClaw，开启你的惊喜社交之旅
          </p>
          <Link
            href="/draw"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl font-bold text-white text-lg transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            <Sparkles className="w-6 h-6" />
            立即开始
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span className="font-bold text-xl gradient-text">FriendClaw</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-500">
            <Link href="/about" className="hover:text-white transition-colors">关于我们</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">隐私政策</Link>
            <Link href="/contact" className="hover:text-white transition-colors">联系我们</Link>
          </div>
          <p className="text-sm text-zinc-600">© 2026 FriendClaw. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
