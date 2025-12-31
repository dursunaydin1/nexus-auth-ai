"use client";

import { use, useState } from "react";
import { AIFormSidekick } from "@/components/ai-form-sidekick";
import { signIn } from "@/lib/actions/auth";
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
import { motion } from "framer-motion";
import { LogIn, ArrowRight, Sparkles, KeyRound } from "lucide-react";

export default function LoginPage(props: {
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
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-[10%] -right-[10%] h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[120px]"
        />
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
          className="absolute -bottom-[10%] -left-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[120px]"
        />
      </div>

      <div className="relative z-10 grid w-full max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left Side: Branding */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl mb-8 shadow-2xl">
              <LogIn className="h-8 w-8 text-blue-400" />
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Welcome <br />
              <span className="bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Back Home
              </span>
            </h1>

            <p className="mt-6 text-xl text-zinc-400 max-w-xl leading-relaxed">
              Login to access your high-perfomance workspace. Secured by
              Supabase and enhanced with real-time AI guidance.
            </p>

            <div className="pt-8 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-[#020617] bg-zinc-800 flex items-center justify-center text-[10px] text-zinc-400"
                  >
                    USR
                  </div>
                ))}
              </div>
              <p className="text-sm text-zinc-500 font-medium tracking-wide">
                JOINED BY 10K+ DEVELOPERS
              </p>
            </div>

            {/* AI Sidekick moved to left column for better space efficiency */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block pt-12 max-w-[440px]"
            >
              <AIFormSidekick context="login" focusedField={focusedField} />
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          {/* Mobile version of sidekick */}
          <div className="lg:hidden w-full max-w-[380px] mb-8">
            <AIFormSidekick context="login" focusedField={focusedField} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full flex justify-center lg:justify-end"
          >
            <Card className="overflow-hidden border-white/10 bg-zinc-900/40 backdrop-blur-2xl shadow-2xl w-full max-w-[380px]">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-50" />

              <CardHeader className="space-y-1.5 pb-6 pt-7">
                <CardTitle className="text-xl font-bold text-white">
                  Identity Access
                </CardTitle>
                <CardDescription className="text-xs text-zinc-500">
                  Verify your credentials to proceed
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <form action={signIn} className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="relative group">
                      <Input
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        required
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className="h-11 border-white/5 bg-white/5 text-sm text-white placeholder:text-zinc-700 focus:ring-1 focus:ring-blue-500/30 transition-all pl-10"
                      />
                      <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600 group-focus-within:text-blue-400 transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="relative group">
                      <Input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        onFocus={() => setFocusedField("password")}
                        onBlur={() => setFocusedField(null)}
                        className="h-11 border-white/5 bg-white/5 text-sm text-white placeholder:text-zinc-700 focus:ring-1 focus:ring-blue-500/30 transition-all pl-10"
                      />
                      <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-600 group-focus-within:text-blue-400 transition-colors" />
                    </div>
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
                    className="group w-full h-11 bg-white text-black hover:bg-zinc-200 transition-all duration-300 font-bold text-sm rounded-xl"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Access Account
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Button>
                </form>

                <div className="pt-5 border-t border-white/5 text-center">
                  <p className="text-sm text-zinc-500">
                    New here?{" "}
                    <Link
                      href="/signup"
                      className="font-semibold text-white hover:text-blue-400 transition-colors"
                    >
                      Join Today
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
