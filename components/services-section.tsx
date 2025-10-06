"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Monitor, Smartphone, ShoppingCart, Database, Cloud, Shield, Palette, Search, Star, Zap } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const services = [
  {
    icon: Monitor,
    title: "Desarrollo Web",
    description: "Sitios web modernos, responsivos y optimizados para SEO usando las últimas tecnologías.",
    features: ["React & Next.js", "Diseño Responsivo", "Optimización SEO", "Performance"],
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
  },

  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Tiendas online completas con sistemas de pago seguros y gestión de inventario.",
    features: ["Shopify", "WooCommerce", "Pagos Seguros", "Gestión Inventario"],
    color: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-500",
  },
  {
    icon: Database,
    title: "Sistemas de Gestión",
    description: "Software personalizado para automatizar y optimizar los procesos de tu empresa.",
    features: ["CRM/ERP", "Automatización", "Reportes", "Integraciones"],
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500",
  },


  {
    icon: Palette,
    title: "Diseño UI/UX",
    description: "Diseño centrado en el usuario para crear experiencias digitales memorables.",
    features: ["Prototipado", "User Research", "Design Systems", "Testing"],
    color: "from-pink-500/20 to-purple-500/20",
    iconColor: "text-pink-500",
  },
  {
    icon: Search,
    title: "Consultoría Digital",
    description: "Asesoramiento estratégico para la transformación digital de tu empresa.",
    features: ["Estrategia Digital", "Análisis", "Roadmap", "Capacitación"],
    color: "from-teal-500/20 to-cyan-500/20",
    iconColor: "text-teal-500",
  },
]

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          // Stagger the card animations
          services.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index])
            }, index * 150)
          })
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="servicios" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full animate-float opacity-60"></div>
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full animate-float opacity-60"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Star
              className={`h-6 w-6 text-primary mr-2 transition-all duration-1000 ${isInView ? "animate-spin opacity-100" : "opacity-0"
                }`}
            />
            <h2
              className={`text-3xl md:text-4xl font-bold text-foreground text-balance transition-all duration-1000 ${isInView ? "animate-slide-in-left opacity-100" : "opacity-0"
                }`}
            >
              Nuestros Servicios
            </h2>
            <Star
              className={`h-6 w-6 text-primary ml-2 transition-all duration-1000 ${isInView ? "animate-spin opacity-100" : "opacity-0"
                }`}
              style={{ animationDelay: "0.5s" }}
            />
          </div>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-1000 ${isInView ? "animate-slide-in-right opacity-100" : "opacity-0"
              }`}
            style={{ animationDelay: "0.3s" }}
          >
            Ofrecemos soluciones integrales de desarrollo que cubren todas las necesidades tecnológicas de tu empresa,
            desde la conceptualización hasta el mantenimiento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {services.map((service, index) => {
            const IconComponent = service.icon
            const isVisible = visibleCards.includes(index)

            return (
              <Card
                key={index}
                className={`group relative overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 glass max-w-sm w-full ${isVisible ? "animate-scale-in opacity-100" : "opacity-0"
                  }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <CardHeader className="relative z-10">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 animate-float hover-rotate-scale`}
                  >
                    <IconComponent className={`h-8 w-8 ${service.iconColor} neon-glow`} />
                    <div className="absolute inset-0 bg-white/20 rounded-xl animate-ping opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="text-sm text-muted-foreground flex items-center group-hover:text-foreground transition-colors duration-300"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 animate-pulse" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 bg-transparent hover:scale-105"
                  >
                    Más Información
                    <Zap className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </CardContent>

                <div className="absolute top-4 right-4 w-2 h-2 bg-primary/50 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
                <div
                  className="absolute bottom-4 left-4 w-1 h-1 bg-accent/50 rounded-full animate-ping opacity-0 group-hover:opacity-100"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
