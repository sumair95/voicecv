"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);

    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes("already") || msg.includes("registered")) {
        toast.error(t("auth.signup.alreadyExists"));
      } else {
        toast.error(error.message);
      }
      return;
    }

    // Supabase deliberately doesn't error on duplicate emails (anti-enumeration).
    // Instead, when the email is already registered, `data.user.identities`
    // comes back empty. Detect that and steer the user to login.
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      toast.error(t("auth.signup.alreadyExists"));
      return;
    }

    if (data.session) {
      // Email confirmation is off — they're already signed in.
      toast.success("Welcome to VoiceCV!");
      router.push("/onboarding");
      router.refresh();
    } else {
      // Confirmation required, so there's nothing more to do on this page —
      // sitting on a filled-in signup form invites a confused re-submit. Send
      // them where they'll need to be once they've clicked the email link, and
      // let /login explain why they're there.
      toast.success(t("auth.signup.checkEmail"));
      router.push("/login?confirm=1");
    }
  }

  async function signUpWithGoogle() {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/onboarding` },
    });
    if (error) {
      console.error("[google-signup]", error);
      toast.error(
        error.message.toLowerCase().includes("provider")
          ? "Google sign-in is not enabled yet. Enable Google in Supabase → Auth → Providers."
          : error.message,
      );
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-background to-teal/5">
      <div className="gradient-mesh pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-white">
            <Mic className="h-5 w-5" />
          </span>
          VoiceCV
        </Link>
        <LanguageToggle />
      </div>

      <div className="container flex items-center justify-center py-16">
        <Card className="w-full max-w-md border-border/60 shadow-lg">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold text-foreground">{t("auth.signup.title")}</h1>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="full_name">{t("auth.fullName")}</Label>
                <Input
                  id="full_name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">{t("auth.email")}</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">{t("auth.password")}</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    aria-describedby="password-hint"
                    className="pe-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute end-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p id="password-hint" className="text-xs text-muted-foreground">
                  At least 8 characters. A short phrase you can remember works well.
                </p>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                By creating an account you agree to our{" "}
                <Link href="/terms" className="text-teal-700 hover:underline">Terms</Link> and{" "}
                <Link href="/privacy" className="text-teal-700 hover:underline">Privacy Policy</Link>.
              </p>
              <Button
                type="submit"
                className="w-full bg-teal hover:bg-teal-600"
                disabled={loading}
              >
                {loading ? t("common.loading") : t("auth.signUp")}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-muted" />
              <span className="text-xs text-muted-foreground">or</span>
              <span className="h-px flex-1 bg-muted" />
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={signUpWithGoogle}
            >
              Continue with Google
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {t("auth.haveAccount")}{" "}
              <Link href="/login" className="font-medium text-teal-700 hover:underline">
                {t("auth.signIn")}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
