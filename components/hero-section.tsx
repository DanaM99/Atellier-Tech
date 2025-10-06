"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Globe, Sparkles, Zap, Rocket } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [typingText, setTypingText] = useState("")
  const fullText = "Transformamos Ideas en Soluciones Digitales"

  useEffect(() => {
    setIsVisible(true)

    let i = 0
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypingText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(typingInterval)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [])

  return (
    <section
      id="inicio"
      className="relative pt-20 pb-16 bg-gradient-to-br from-background via-muted/50 to-primary/5 overflow-hidden flex items-center"
    >
      {/* Fondos decorativos */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full animate-pulse-glow" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Título central */}
        <div className="mb-6 max-w-4xl mx-auto flex justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance min-h-[1.2em]">
            <span className="inline-block border-r-2 border-primary animate-typing text-center">
              {typingText}
            </span>
            {typingText.length < fullText.length && (
              <span className="text-primary animate-pulse">|</span>
            )}
          </h1>
        </div>

        {/* Subtítulo */}
        <p
          className={`text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed transition-all duration-1000 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"
            }`}
          style={{ animationDelay: "3.5s" }}
        >
          Somos una empresa especializada en desarrollo web y software, creando experiencias digitales innovadoras que
          impulsan el crecimiento de tu negocio.
        </p>

        {/* Botones */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 ${isVisible ? "animate-scale-in opacity-100" : "opacity-0"
            }`}
          style={{ animationDelay: "4s" }}
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground animate-pulse-glow hover:scale-105 transition-all duration-300"
          >
            Ver Nuestros Proyectos
            <ArrowRight className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent hover:scale-105 transition-all duration-300 glass"
          >
            Solicitar Cotización
            <Sparkles className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16 justify-center mt-16 max-w-3xl">
          <div
            className={`flex flex-col items-center text-center group transition-all duration-700 ${isVisible ? "animate-slide-in-left opacity-100" : "opacity-0"
              }`}
            style={{ animationDelay: "4.5s" }}
          >
            <div className="relative w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 animate-float hover-rotate-scale">
              <Globe className="h-10 w-10 text-primary neon-glow" />
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75"></div>
            </div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
              Desarrollo Web
            </h3>
            <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
              Sitios web modernos y responsivos que destacan tu marca
            </p>
          </div>

          <div
            className={`flex flex-col items-center text-center group transition-all duration-700 ${isVisible ? "animate-slide-in-right opacity-100" : "opacity-0"
              }`}
            style={{ animationDelay: "5.5s" }}
          >
            <div className="relative w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 animate-float hover-rotate-scale">
              <Code className="h-10 w-10 text-primary neon-glow" />
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75"></div>
            </div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
              Software Personalizado
            </h3>
            <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
              Soluciones a medida para optimizar tus procesos
            </p>
          </div>
        </div>

        {/* Íconos decorativos flotando */}
        <div className="absolute top-20 left-10 animate-float opacity-20">
          <Rocket className="h-8 w-8 text-primary" />
        </div>
        <div className="absolute top-40 right-20 animate-float opacity-20" style={{ animationDelay: "1.5s" }}>
          <Zap className="h-6 w-6 text-accent" />
        </div>
        <div className="absolute bottom-20 left-20 animate-float opacity-20" style={{ animationDelay: "2.5s" }}>
          <Sparkles className="h-7 w-7 text-primary" />
        </div>
      </div>
    </section>
  )
}
