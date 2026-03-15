"use client";

import { motion } from "framer-motion";
import { Sparkles, Gift, Heart, Shield, Users } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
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
            <Link href="/draw" className="text-zinc-500 hover:text-white transition-colors">抽礼物</Link>
            <Link href="/match" className="text-zinc-500 hover:text-white transition-colors">匹配</Link>
            <Link href="/profile" className="text-zinc-500 hover:text-white transition-colors">我的</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-3xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            关于<span className="gradient-text">FriendClaw</span>
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            我们相信，最好的相遇往往来自共同的兴趣和选择
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-8 sm:p-12 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold">我们的使命</h2>
          </div>
          <p className="text-zinc-300 leading-relaxed mb-6">
            FriendClaw 是一个专为大学生设计的社交创新平台。我们打破传统社交软件的匹配逻辑，
            通过"盲盒礼物"这一有趣的媒介，让有着相同品味和选择的人自然相遇。
          </p>
          <p className="text-zinc-400 leading-relaxed">
            每一份礼物都经过精心设计和包装，承载着我们对美好生活的理解。
            当两个人抽到相同的礼物时，这不仅仅是巧合，更是缘分的开始。
          </p>
        </motion.div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">为什么选择 FriendClaw？</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Gift,
                title: "真实礼物",
                desc: "每一份礼物都是实物，精美的包装传递真实的温度",
              },
              {
                icon: Users,
                title: "共同兴趣",
                desc: "抽到相同礼物的你们，已经证明了品味的契合",
              },
              {
                icon: Shield,
                title: "安全见面",
                desc: "公共场所见面，扫码确认，保障双方安全",
              },
              {
                icon: Sparkles,
                title: "惊喜体验",
                desc: "盲盒机制带来未知的期待，让社交充满乐趣",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="glass rounded-2xl p-6"
              >
                <item.icon className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team/Brand */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-8 sm:p-12 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">关于我们</h2>
          <p className="text-zinc-300 leading-relaxed mb-4">
            FriendClaw 诞生于对当代大学生社交需求的深度思考。在数字化时代，
            人与人之间的连接变得越来越便捷，但真正的相遇却似乎越来越难。
          </p>
          <p className="text-zinc-300 leading-relaxed mb-4">
            我们的团队由一群热爱生活、相信缘分的年轻人组成。
            我们致力于通过创新的方式，让校园社交回归真实和温暖。
          </p>
          <p className="text-zinc-400 leading-relaxed">
            每一份礼物都由我们亲自挑选和包装，我们希望传递的不仅是物品本身，
            更是一份对美好生活的向往和对他人的善意。
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold mb-4">联系我们</h2>
          <p className="text-zinc-400 mb-6">
            有任何问题或建议？欢迎随时与我们联系
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@friendclaw.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              hello@friendclaw.com
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition-transform"
            >
              关注公众号
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
