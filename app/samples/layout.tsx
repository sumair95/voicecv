import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sample CVs",
  description: "Real CV examples built from a voice recording — Modern, Minimalist, Classic and Executive templates.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
