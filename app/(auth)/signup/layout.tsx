import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create a free VoiceCV account and turn your voice into a professional CV.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
