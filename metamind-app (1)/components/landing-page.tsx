"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Brain, Zap } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-foreground" />
            <span className="text-2xl font-bold text-foreground">MetaMind</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/chat" className="text-muted-foreground hover:text-foreground transition-colors">
              Chat
            </Link>
            <Link href="/model-zoo" className="text-muted-foreground hover:text-foreground transition-colors">
              Model Zoo
            </Link>
            <Button asChild variant="outline">
              <Link href="/chat">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-foreground text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Self-Evolving AI Technology
            </div>

            <h1 className="text-6xl font-bold text-foreground mb-6 text-balance">MetaMind – Self-Evolving AI</h1>

            <p className="text-xl text-muted-foreground mb-10 text-balance max-w-2xl mx-auto">
              A self-modifying LLM ecosystem that improves continuously through feedback and adaptation.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/chat">
                  Start Chat
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </motion.div>

          {/* Animated Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative w-full max-w-3xl mx-auto h-96 rounded-2xl bg-muted border border-border shadow-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                  }}
                  className="w-64 h-64 rounded-full bg-foreground/10 blur-3xl"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className="w-32 h-32 text-foreground" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Powerful Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border shadow-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Self-Improvement</h3>
              <p className="text-muted-foreground">
                Continuously learns from interactions and feedback to enhance performance over time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border shadow-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Model Zoo</h3>
              <p className="text-muted-foreground">
                Access multiple model variants optimized for different tasks and performance levels.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border shadow-lg"
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Feedback Loop</h3>
              <p className="text-muted-foreground">
                Rate responses and provide feedback to help the system evolve and improve.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
