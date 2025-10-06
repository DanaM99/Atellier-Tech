"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Eye, Heart, TrendingUp } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const projects = [
  {
    title: "E-commerce Fashion Store",
    description:
      "Plataforma de comercio electrónico completa con sistema de pagos, gestión de inventario y panel administrativo.",
    image: "/modern-ecommerce-fashion-website.jpg",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    category: "E-commerce",
    link: "#",
    github: "#",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Sistema de Gestión Hospitalaria",
    description: "Software personalizado para la gestión de pacientes, citas médicas y historiales clínicos.",
    image: "/hospital-management-dashboard.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    category: "Sistema de Gestión",
    link: "#",
    github: "#",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "App de Delivery de Comida",
    description: "Aplicación móvil para pedidos de comida con tracking en tiempo real y sistema de pagos integrado.",
    image: "/food-delivery-app.png",
    technologies: ["React Native", "Firebase", "Google Maps", "PayPal"],
    category: "Aplicación Móvil",
    link: "#",
    github: "#",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Plataforma de Educación Online",
    description: "LMS completo con cursos interactivos, evaluaciones automáticas y sistema de certificaciones.",
    image: "/online-education-platform.png",
    technologies: ["Vue.js", "Laravel", "MySQL", "AWS"],
    category: "Educación",
    link: "#",
    github: "#",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Dashboard de Analytics",
    description: "Panel de control avanzado para visualización de datos y métricas empresariales en tiempo real.",
    image: "/business-analytics-dashboard.png",
    technologies: ["React", "D3.js", "Python", "PostgreSQL"],
    category: "Analytics",
    link: "#",
    github: "#",
    gradient: "from-purple-500/20 to-indigo-500/20",
  },
  {
    title: "App de Fitness y Nutrición",
    description: "Aplicación móvil para seguimiento de ejercicios, planes nutricionales y progreso personal.",
    image: "/fitness-nutrition-tracking-mobile-app.jpg",
    technologies: ["Flutter", "Firebase", "ML Kit", "HealthKit"],
    category: "Salud y Fitness",
    link: "#",
    github: "#",
    gradient: "from-teal-500/20 to-cyan-500/20",
  },
]

export function ProjectsSection() {
  const [visibleProjects, setVisibleProjects] = useState<number[]>([])
  const [isInView, setIsInView] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          // Stagger the project animations
          projects.forEach((_, index) => {
            setTimeout(() => {
              setVisibleProjects((prev) => [...prev, index])
            }, index * 200)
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
    <section ref={sectionRef} id="proyectos" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full animate-float opacity-50"></div>
        <div
          className="absolute bottom-10 left-20 w-48 h-48 bg-gradient-to-l from-accent/10 to-primary/10 rounded-full animate-float opacity-50"
          style={{ animationDelay: "3s" }}
        ></div>
        <div className="absolute top-1/2 right-10 w-32 h-32 bg-primary/5 rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <TrendingUp
              className={`h-6 w-6 text-primary mr-2 transition-all duration-1000 ${
                isInView ? "animate-bounce opacity-100" : "opacity-0"
              }`}
            />
            <h2
              className={`text-3xl md:text-4xl font-bold text-foreground text-balance transition-all duration-1000 ${
                isInView ? "animate-slide-in-left opacity-100" : "opacity-0"
              }`}
            >
              Proyectos Destacados
            </h2>
            <Eye
              className={`h-6 w-6 text-primary ml-2 transition-all duration-1000 ${
                isInView ? "animate-pulse opacity-100" : "opacity-0"
              }`}
              style={{ animationDelay: "0.5s" }}
            />
          </div>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto text-pretty transition-all duration-1000 ${
              isInView ? "animate-slide-in-right opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            Explora algunos de nuestros proyectos más exitosos que demuestran nuestra experiencia en diferentes
            industrias y tecnologías.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isVisible = visibleProjects.includes(index)
            const isHovered = hoveredProject === index

            return (
              <Card
                key={index}
                className={`group relative overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 glass ${
                  isVisible ? "animate-scale-in opacity-100" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 z-10`}
                ></div>

                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className={`w-full h-48 object-cover transition-all duration-500 ${
                      isHovered ? "scale-110 blur-sm" : "scale-100"
                    }`}
                  />

                  <div className="absolute top-4 left-4">
                    <Badge
                      variant="secondary"
                      className={`bg-background/90 text-foreground transition-all duration-300 ${
                        isHovered ? "animate-bounce scale-110" : ""
                      }`}
                    >
                      {project.category}
                    </Badge>
                  </div>

                  <div
                    className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-all duration-300 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="text-center text-white">
                      <Heart className="h-8 w-8 mx-auto mb-2 animate-pulse" />
                      <p className="text-sm font-medium">Ver Detalles</p>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 relative z-20">
                  <h3 className="text-xl font-semibold mb-2 text-balance group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className={`text-xs transition-all duration-300 hover:scale-110 ${
                          isHovered ? "animate-pulse" : ""
                        }`}
                        style={{ animationDelay: `${techIndex * 0.1}s` }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4 mr-2 animate-bounce" />
                      Ver Proyecto
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="hover:scale-110 transition-all duration-300 hover-rotate-scale bg-transparent"
                    >
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>

                <div className="absolute top-2 right-2 w-3 h-3 bg-primary/30 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
                <div
                  className="absolute bottom-2 left-2 w-2 h-2 bg-accent/30 rounded-full animate-ping opacity-0 group-hover:opacity-100"
                  style={{ animationDelay: "0.3s" }}
                ></div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className={`border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent hover:scale-105 transition-all duration-300 animate-pulse-glow ${
              isInView ? "animate-slide-in-left opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: "1s" }}
          >
            Ver Todos los Proyectos
            <TrendingUp className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
        </div>
      </div>
    </section>
  )
}
