import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <main className="container max-w-3xl py-16">
      <Link href="/" className="text-sm font-medium text-teal-700 hover:underline">← VoiceCV</Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 21 December 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
        <section><h2 className="text-xl font-bold text-foreground">What we collect</h2><p className="mt-2">Your account details (name, email), your voice recordings and transcripts, the CV and cover-letter content you create, photos you upload, and basic usage analytics. We collect only what is needed to provide the service.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">How we use it</h2><p className="mt-2">To transcribe your voice, generate and store your CVs, match jobs, process payments, and improve quality. We never sell your personal data.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Processors</h2><p className="mt-2">We use trusted processors to run VoiceCV: Supabase (database, auth, storage), OpenAI (transcription), Anthropic and Google Gemini (AI generation and photo enhancement), remove.bg (background removal), Stripe (payments), and job-data providers (JSearch/RapidAPI, Adzuna). Your data is shared with them only to provide the feature you use.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Your rights</h2><p className="mt-2">You can access, correct, export or delete your data. Deleting your account removes your CVs, photos and profile. Contact us via the <Link href="/contact" className="text-teal-700 hover:underline">contact page</Link> to exercise these rights.</p></section>
        <section><h2 className="text-xl font-bold text-foreground">Security</h2><p className="mt-2">Data is encrypted in transit, photos are stored privately with signed access links, and access is restricted by row-level security.</p></section>
      </div>
    </main>
  );
}
