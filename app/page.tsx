"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Copy, Check, Loader2 } from "lucide-react"

const promptCategories = [
  { value: "crafting", label: "Write something" },
  { value: "workflows", label: "Automate a task" },
  { value: "conversational", label: "Chatbot / agent" },
  { value: "refinement", label: "Improve a prompt" },
  { value: "controlling", label: "Control the output" },
  { value: "foundational", label: "Learn the basics" },
]

export default function BrilliantBeniusApp() {
  const [selectedCategory, setSelectedCategory] = useState("crafting")
  const [promptInput, setPromptInput] = useState("")
  const [generatedPrompt, setGeneratedPrompt] = useState("Act as a professional customer success specialist. Draft a polite, concise, and non-intrusive WhatsApp follow-up message to a customer who inquired about pricing two days ago.\n\nThe message should:\n\n- Use a professional yet conversational tone suitable for WhatsApp.\n- Acknowledge their previous interest without sounding pushy.\n- Provide a low-friction call to action.")
  const [generationError, setGenerationError] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const generatePrompt = async () => {
    if (!selectedCategory || !promptInput.trim()) {
      setGenerationError("Pick what kind of prompt you need, then describe it.")
      return
    }

    setIsGenerating(true)
    setGenerationError("")
    setGeneratedPrompt("")

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: selectedCategory, userInput: promptInput }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Prompt generation failed. Please try again.")
      if (typeof data.prompt !== "string" || !data.prompt.trim()) throw new Error("The generator returned an empty prompt. Please try again.")
      setGeneratedPrompt(data.prompt)
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "Prompt generation failed. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-900">
      <header className="sticky top-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div>
            <span className="text-xl font-bold text-white">Prompt Raja</span>
            <span className="block text-xs text-blue-200">by Brilliant Benius</span>
          </div>
          <span className="text-sm text-blue-100">Free to use</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16">
        <section className="py-8 text-center md:py-12">
          <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
            Turn your idea into a clear, ready-to-use prompt
          </h1>
          <p className="mt-3 text-base text-blue-100 md:text-lg">
            Describe what you want the AI to do. Prompt Raja writes a structured prompt you can paste into ChatGPT, Gemini or any AI tool.
          </p>
        </section>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-xl text-white">1. What kind of prompt do you need?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {promptCategories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors md:text-base ${
                    selectedCategory === category.value
                      ? "border-green-400 bg-green-500 text-black"
                      : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-xl font-semibold text-white" htmlFor="prompt-idea">
                2. Describe what you want the AI to do
              </label>
              <textarea
                id="prompt-idea"
                value={promptInput}
                maxLength={500}
                rows={4}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Example: write a WhatsApp message to follow up with a customer who asked for prices"
                className="w-full rounded-md border border-white/20 bg-white/10 p-3 text-white placeholder:text-blue-200"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs leading-relaxed text-blue-200">
                  Sent to Google Gemini (free tier) to write your prompt. Don&apos;t enter personal or confidential
                  information.
                </p>
                <span className="text-xs text-blue-200">{promptInput.length}/500</span>
              </div>
              <p className="text-xs text-blue-200">
                Limit: 10 generations per hour.
              </p>
            </div>

            <Button
              onClick={generatePrompt}
              disabled={isGenerating}
              className="w-full bg-green-500 py-6 text-lg font-bold text-black hover:bg-green-600"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Writing your prompt...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> 3. Generate my prompt
                </>
              )}
            </Button>

            {generationError && (
              <p className="rounded-md border border-red-400/40 bg-red-500/20 p-3 text-sm text-red-200">
                {generationError}
              </p>
            )}
          </CardContent>
        </Card>

        {generatedPrompt && (
          <Card className="mt-6 bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-xl text-white">Your prompt is ready</CardTitle>
                <CardDescription className="text-blue-100">
                  Copy it and paste it into ChatGPT, Gemini or any AI tool.
                </CardDescription>
              </div>
              <Button
                onClick={copyPrompt}
                className="bg-green-500 font-bold text-black hover:bg-green-600"
                size="sm"
              >
                {copied ? (
                  <>
                    <Check className="mr-1 h-4 w-4" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="mr-1 h-4 w-4" /> Copy
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="max-w-full overflow-x-auto break-words rounded-md bg-black/30 p-4 text-sm leading-relaxed text-white [&_p]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:font-semibold">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{generatedPrompt}</ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        )}

        <p className="mt-8 text-center text-xs text-blue-200">
          Prompt Raja by Brilliant Benius ·{" "}
          <a href="/privacy" className="underline">
            Privacy
          </a>
        </p>
      </main>
    </div>
  )
}
