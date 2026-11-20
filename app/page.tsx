"use client"

import { useEffect, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Brain,
  Sparkles,
  Copy,
  Check,
  Zap,
  Target,
  RefreshCw,
  Mail,
  Menu,
  X,
  Shield,
} from "lucide-react"

const promptCategories = [
  { value: "foundational", label: "Foundational Knowledge" },
  { value: "crafting", label: "Crafting Prompts" },
  { value: "controlling", label: "Controlling Outputs" },
  { value: "conversational", label: "Conversational Agents" },
  { value: "workflows", label: "Workflows" },
  { value: "refinement", label: "Refinement" },
]

const educationCards = [
  {
    icon: Brain,
    title: "Transformer Architecture",
    description:
      "Understanding how AI models process and generate text through attention mechanisms and neural networks.",
  },
  {
    icon: Target,
    title: "Token Prediction",
    description: "How AI predicts the next most likely token based on context and training patterns.",
  },
  {
    icon: Shield,
    title: "Hallucination Reduction",
    description: "Techniques to minimize AI-generated false information through better prompt structure.",
  },
  {
    icon: Sparkles,
    title: "Few-shot Learning",
    description: "Providing examples in prompts to guide AI behavior and improve output quality.",
  },
]

export default function BrilliantBeniusApp() {
  const [promptsUsed, setPromptsUsed] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [promptInput, setPromptInput] = useState("")
  const [generatedPrompt, setGeneratedPrompt] = useState("")
  const [generationError, setGenerationError] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const savedCount = Number(window.localStorage.getItem("brilliant-benius-prompts-used") ?? 0)
    setPromptsUsed(Number.isInteger(savedCount) && savedCount >= 0 ? Math.min(savedCount, 25) : 0)
  }, [])

  const generatePrompt = async () => {
    if (promptsUsed >= 25) {
      setGenerationError("This browser has used all 25 free prompts. Your usage count is stored in this browser.")
      return
    }

    if (!selectedCategory || !promptInput.trim()) {
      alert("Please select a category and enter your request!")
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
      const nextCount = promptsUsed + 1
      window.localStorage.setItem("brilliant-benius-prompts-used", String(nextCount))
      setPromptsUsed(nextCount)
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

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold text-white">Brilliant Benius</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-white hover:text-green-400 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("education")}
                className="text-white hover:text-green-400 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("generator")}
                className="text-white hover:text-green-400 transition-colors"
              >
                Try Now
              </button>
              <div className="flex items-center space-x-4">
                <span className="text-white text-sm">{promptsUsed}/25 prompts used in this browser</span>
                <span className="text-green-400">Guest</span>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-white hover:text-green-400 transition-colors text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("education")}
                  className="text-white hover:text-green-400 transition-colors text-left"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("generator")}
                  className="text-white hover:text-green-400 transition-colors text-left"
                >
                  Try Now
                </button>
                <span className="text-green-400">Guest</span>
                <Button disabled className="w-full bg-white/40 text-white" aria-disabled="true">
                  Continue with Google
                </Button>
                <span className="text-xs text-blue-200">Coming soon</span>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Unlock Expert Prompts for{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Any AI Tool
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Generate perfect prompts for ChatGPT, Gemini, and more — crafted with AI prompt engineering strategies.
            </p>
            <Button
              onClick={() => scrollToSection("signin")}
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-black font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-green-500/25 transition-all duration-300"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start with 25 Free Prompts
            </Button>
          </div>
        </div>
      </section>

      {/* Google Sign-In Section */}
      <section id="signin" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-md mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-center">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Get Started</CardTitle>
                  <CardDescription className="text-blue-100">
                    You’re using Brilliant Benius as a guest
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="mb-3 text-green-400">Guest</p>
                  <Button disabled className="w-full bg-white/40 text-white py-3">
                    <Mail className="mr-2 h-5 w-5" />
                    Continue with Google
                  </Button>
                  <p className="text-xs text-blue-200">Coming soon</p>
                  <p className="text-sm text-blue-200">Your usage count is saved only in this browser.</p>
                </CardContent>
              </Card>
          </div>
        </div>
      </section>

      {/* Prompt Generator Section */}
      <section id="generator" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl text-white mb-2">AI Prompt Generator</CardTitle>
                <CardDescription className="text-blue-100 text-lg">
                  Select a category and describe what you want the AI to do
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white font-medium">Prompt Use Case</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {promptCategories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white font-medium">What do you want the AI to do?</label>
                    <Input
                      value={promptInput}
                      maxLength={500}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder="e.g., Write a professional email, Create a story, Analyze data..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-200"
                    />
                    <p className="text-xs leading-relaxed text-blue-200">Your submission is sent to Google Gemini (free tier) to generate your prompt. Google may use free-tier submissions to improve its services and human reviewers may read them. Please don&apos;t enter personal, sensitive or confidential information.</p>
                  </div>
                </div>

                <Button
                  onClick={generatePrompt}
                  disabled={isGenerating || promptsUsed >= 25}
                  className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3 text-lg"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                      Generating Expert Prompt...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5" />
                      Generate Expert Prompt
                    </>
                  )}
                </Button>

                {generationError && <p role="alert" className="rounded-lg border border-red-300/30 bg-red-950/30 p-3 text-red-100">{generationError}</p>}
                {promptsUsed >= 25 && <p role="status" className="rounded-lg border border-white/10 bg-white/5 p-3 text-center text-blue-100">This browser has reached its 25-prompt limit. The usage count is stored in this browser.</p>}

                {generatedPrompt && (
                  <div className="space-y-4">
                    <div className="bg-black/20 rounded-lg p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">Your Expert Prompt:</h3>
                        <Button
                          onClick={copyPrompt}
                          size="sm"
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                        >
                          {copied ? (
                            <>
                              <Check className="mr-1 h-4 w-4" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="mr-1 h-4 w-4" />
                              Copy
                            </>
                          )}
                        </Button>
                      </div>
                      <div className="space-y-3 break-words text-blue-100 leading-relaxed [&_h1]:mt-5 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-white [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_strong]:font-semibold [&_strong]:text-white [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_li]:pl-1 [&_a]:text-green-300 [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-black/30 [&_pre]:p-3">
                        <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{generatedPrompt}</ReactMarkdown>
                      </div>
                    </div>

                    <p className="text-center text-sm text-blue-200">This browser has used {promptsUsed}/25 free prompts; the count is stored in this browser.</p>
                    <a href="https://kit.brilliantbenius.online" target="_blank" rel="noreferrer" className="block rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-blue-100 transition-colors hover:bg-white/10">
                      Want the full marketing system, not just prompts? <span className="font-semibold text-green-400">Get the Brilliant Benius Growth Kit</span>
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Why These Prompts Work</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our prompts are built on deep understanding of AI architecture and proven prompt engineering techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {educationCards.map((card, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <card.icon className="h-8 w-8 text-green-400" />
                  </div>
                  <CardTitle className="text-white text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-100 text-center leading-relaxed">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 py-12 px-4 border-t border-white/10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-green-400" />
                <span className="text-xl font-bold text-white">Brilliant Benius</span>
              </div>
              <p className="text-blue-200">AI-powered prompt engineering for everyone</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Links</h3>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("education")}
                  className="block text-blue-200 hover:text-green-400 transition-colors"
                >
                  About
                </button>
                <a href="/privacy" className="block text-blue-200 hover:text-green-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="mailto:contact@brilliantbenius.online" className="block text-blue-200 hover:text-green-400 transition-colors">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <p className="text-blue-200">Made with ❤️ by Digital Entrepreneur Vishal</p>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center">
            <p className="text-blue-200">© 2026 Brilliant Benius | All rights reserved</p>
          </div>
        </div>
      </footer>

    </div>
  )
}
