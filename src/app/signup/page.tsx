"use client";

import { motion } from "framer-motion";
import { signUp } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";

import { use, useState } from "react";
import { AIFormSidekick } from "@/components/ai-form-sidekick";

export default function SignUpPage(props: {
  searchParams: Promise<{ message: string }>;
}) {
  const searchParams = use(props.searchParams);
  const message = searchParams.message;
  const [focusedField, setFocusedField] = useState<string | null>(null);
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-4 py-12">
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-[10%] -right-[10%] h-[600px] w-[600px] rounded-full bg-purple-600/20 blur-[120px]"
        />
      </div>

      <div className="relative z-10 grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left Side: Brand & AI Info */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-4">
              <Sparkles className="h-4 w-4" />
              <span>Next-Gen Authentication</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Secure your <br />
              <span className="bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Digital Identity
              </span>
            </h1>

            <p className="mt-4 text-lg text-zinc-400 max-w-xl leading-relaxed">
              Experience a seamless, AI-enhanced security layer that protects
              what matters most. Simple, beautiful, and devastatingly secure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-3"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Military Grade",
                desc: "End-to-end encrypted",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Zero-latency flow",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="h-9 w-9 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-zinc-100 text-sm font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-zinc-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* AI Form Sidekick moved to left column for better space efficiency */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block pt-4 max-w-[440px]"
          >
            <AIFormSidekick context="signup" focusedField={focusedField} />
          </motion.div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          {/* Mobile version of sidekick still at top if needed, but for now focusing on desktop screen fit */}
          <div className="lg:hidden w-full max-w-[380px] mb-8">
            <AIFormSidekick context="signup" focusedField={focusedField} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full flex justify-center lg:justify-end"
          >
            <Card className="relative w-full max-w-[380px] overflow-hidden border-white/10 bg-zinc-900/40 backdrop-blur-2xl shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-50" />

              <CardHeader className="space-y-1.5 pt-7 pb-6">
                <CardTitle className="text-2xl font-bold tracking-tight text-white">
                  Create Account
                </CardTitle>
                <CardDescription className="text-zinc-500 text-sm">
                  Join our elite community
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form action={signUp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-zinc-400 ml-1">
                      Email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      required
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className="h-11 border-white/5 bg-white/5 text-sm text-white placeholder:text-zinc-600 focus:ring-1 focus:ring-blue-500/30 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-zinc-400 ml-1">
                      Password
                    </label>
                    <Input
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      className="h-11 border-white/5 bg-white/5 text-sm text-white placeholder:text-zinc-600 focus:ring-1 focus:ring-blue-500/30 transition-all"
                    />
                  </div>

                  {message && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[13px] font-medium text-blue-400 bg-blue-400/10 p-3 rounded-xl border border-blue-400/20"
                    >
                      {message}
                    </motion.div>
                  )}

                  <Button
                    type="submit"
                    className="group relative w-full h-11 bg-white text-black hover:bg-zinc-200 transition-all duration-300 rounded-xl overflow-hidden mt-2"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2 font-bold text-sm">
                      Get Started
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Button>
                </form>

                <div className="pt-4 border-t border-white/5 text-center">
                  <p className="text-sm text-zinc-500">
                    Already a member?{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-white hover:text-blue-400 transition-colors"
                    >
                      Log In
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
