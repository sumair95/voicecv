import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <main className="container max-w-3xl py-16">
      <Link href="/" className="text-sm font-medium text-teal-700 hover:underline">← VoiceCV</Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">Contact</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 21 December 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
        <section><h2 className="text-xl font-bold text-foreground">Get in touch</h2><p className="mt-2">Questions about your account, payments, privacy or a CV that did not generate correctly? Email us and include the email address on your VoiceCV account so we can find you quickly.</p><p className="mt-4"><a href="mailto:support@vocv.app" className="font-semibold text-teal-700 hover:underline">support@vocv.app</a></p><p className="mt-4 text-sm">We aim to reply within 2 business days.</p></section>
      </div>
    </main>
  );
}
