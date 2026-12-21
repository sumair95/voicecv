import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to VoiceCV to manage your CVs, cover letters and job matches.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
