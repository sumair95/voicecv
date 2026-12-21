import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Page() {
  return (
    <main className="container max-w-3xl py-16">
      <Link href="/" className="text-sm font-medium text-teal-700 hover:underline">← VoiceCV</Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 21 December 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
        <section><h2 className="text-xl font-bold text-foreground">The service</h2><p className="mt-2">VoiceCV turns your voice recordings into CVs and related documents using AI. Generated content may contain errors — always review your CV before sending it to an employer. You are responsible for the accuracy of information you provide.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Accounts</h2><p className="mt-2">Keep your login secure. You must be old enough to enter a contract in your country to use paid features.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Payments</h2><p className="mt-2">Paid packs are one-time payments processed by Stripe; there is no subscription. Credits are added after payment confirmation. If a paid feature fails to deliver, contact us for a fix or refund.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Acceptable use</h2><p className="mt-2">Do not misuse the service, attempt to bypass limits or payments, upload content you have no right to use, or use VoiceCV to create misleading documents.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Liability</h2><p className="mt-2">VoiceCV is provided as-is. We do not guarantee employment outcomes. To the extent permitted by law, our liability is limited to the amount you paid us in the last 12 months.</p></section>
      </div>
    </main>
  );
}
