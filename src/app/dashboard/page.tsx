import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { signOut } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, LogOut, Mail, Calendar, ShieldCheck } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  return (
    <div className="relative min-h-screen bg-[#020617] text-white p-6 md:p-12 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Access Granted
            </h1>
            <p className="text-zinc-500 mt-1">
              Verify your identity and session status below.
            </p>
          </div>
          <form action={signOut}>
            <Button
              variant="outline"
              className="border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2 h-11 px-6 rounded-xl transition-all"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </form>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <Card className="md:col-span-2 border-white/10 bg-zinc-900/50 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-50" />
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
                <User className="h-5 w-5 text-blue-400" />
                Auth Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-2">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1.5 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-zinc-500 text-sm mb-1">
                    <Mail className="h-3.5 w-3.5" />
                    Email Address
                  </div>
                  <p className="font-medium text-white break-all">
                    {user.email}
                  </p>
                </div>
                <div className="space-y-1.5 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-zinc-500 text-sm mb-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Last Sign In
                  </div>
                  <p className="font-medium text-white">
                    {user.last_sign_in_at
                      ? new Date(user.last_sign_in_at).toLocaleString()
                      : "First Session"}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Session Active
                    </p>
                    <p className="text-[12px] text-zinc-500 truncate max-w-[200px] sm:max-w-xs transition-all">
                      ID: {user.id}
                    </p>
                  </div>
                </div>
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              </div>
            </CardContent>
          </Card>

          {/* Side Info / AI Placeholder Area */}
          <Card className="border-white/10 bg-zinc-900/50 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white">
                Auth Context
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-zinc-500 leading-relaxed">
                Your account is currently protected by Supabase SSR middleware
                and PKCE auth flow.
              </p>
              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-600">Provider</span>
                  <span className="text-zinc-300 font-mono capitalize">
                    {user.app_metadata.provider}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-600">Verified</span>
                  <span className="text-blue-400 font-medium">True</span>
                </div>
              </div>
            </CardContent>
            {/* Visual Decorative Element */}
            <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-blue-600/20 blur-[40px] rounded-full" />
          </Card>
        </div>

        <footer className="text-center pt-8">
          <p className="text-[12px] text-zinc-600 tracking-widest uppercase">
            System Operational • Secure Connection Established
          </p>
        </footer>
      </div>
    </div>
  );
}
