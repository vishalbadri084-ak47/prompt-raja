import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Brilliant Benius",
  description: "How Brilliant Benius handles information when you use the prompt generator.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-900 px-4 py-16 text-white">
      <article className="mx-auto max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
        <a className="text-green-400 hover:underline" href="/">← Brilliant Benius</a>
        <h1 className="mt-8 text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-blue-200">Last updated: November 19, 2026</p>
        <div className="mt-8 space-y-5 leading-relaxed text-blue-100">
          <p>Brilliant Benius provides an AI prompt-generation tool. This policy explains what information is handled when you use it.</p>
          <h2 className="text-xl font-semibold text-white">Usage tracking</h2>
          <p>The free-use counter is stored in your browser&apos;s local storage. We do not currently collect an email address or require an account to generate prompts. If email-based sign-in is added in the future, an email address will be used to track usage. We do not sell personal data.</p>
          <h2 className="text-xl font-semibold text-white">Google Gemini (free tier)</h2>
          <p>Prompts you submit are sent to Google&apos;s Gemini API free tier. Under Google&apos;s <a className="text-green-400 hover:underline" href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noreferrer">Gemini API Additional Terms for Unpaid Services</a>, Google uses free-tier submissions and responses to improve its products and human reviewers may read them (data is disconnected from the account before review).</p>
          <p>This free tool is intended for users in India; it is not offered in the EU, UK or Switzerland.</p>
          <h2 className="text-xl font-semibold text-white">Email and sharing</h2>
          <p>If you contact us by email, we use your email address to respond. We do not sell personal data.</p>
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p>Questions about this policy? Email <a className="text-green-400 hover:underline" href="mailto:contact@brilliantbenius.online">contact@brilliantbenius.online</a>.</p>
        </div>
      </article>
    </main>
  )
}
