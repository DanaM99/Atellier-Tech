import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Award, TrendingUp } from "lucide-react"


const stats = [
  {
    icon: Calendar,
    number: "2+",
    label: "Años de Experiencia",
    description: "Desarrollando soluciones digitales innovadoras",
  },
  {
    icon: Users,
    number: "5+",
    label: "Proyectos Completados",
    description: "Exitosamente entregados a tiempo y presupuesto",
  },
  {
    icon: Award,
    number: "98%",
    label: "Satisfacción del Cliente",
    description: "Basado en feedback y testimonios reales",
  },
  {
    icon: TrendingUp,
    number: "24/7",
    label: "Soporte Técnico",
    description: "Disponibilidad completa para nuestros clientes",
  },
]

const milestones = [
  {
  year: "1",
  title: "Escuchamos tu idea",
  description: "Comenzamos con una reunión inicial para conocer tus objetivos, necesidades y visión del proyecto.",
  achievements: [
    "Briefing de requerimientos",
    "Definición de objetivos claros",
    "Primera propuesta conceptual"
  ],
},
{
  year: "2",
  title: "Definimos la solución",
  description: "Analizamos el problema, proponemos la mejor arquitectura y preparamos un plan de trabajo transparente.",
  achievements: [
    "Propuesta técnica y comercial",
    "Alcance y cronograma",
    "Presupuesto validado"
  ],
},
{
  year: "3",
  title: "Diseño y validación",
  description: "Creamos wireframes, mockups y prototipos para que valides el look & feel antes de entrar en desarrollo.",
  achievements: [
    "Wireframes y prototipos",
    "Definición de experiencia de usuario",
    "Feedback y ajustes iterativos"
  ],
},
{
  year: "4",
  title: "Desarrollo ágil",
  description: "Construimos el software en etapas, con entregas parciales y comunicación constante.",
  achievements: [
    "Entregables semanales",
    "Metodología ágil",
    "Feedback en tiempo real"
  ],
},
{
  year: "5",
  title: "Entrega y soporte",
  description: "Publicamos el producto final, capacitamos a tu equipo y ofrecemos soporte para asegurar el éxito.",
  achievements: [
    "Deploy en entorno productivo",
    "Capacitación",
    "Soporte y mantenimiento"
  ],
},
]

export function ExperienceSection() {
  return (
    <section id="experiencia" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestra Experiencia</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Años de dedicación y crecimiento constante nos han convertido en un socio tecnológico confiable para
            empresas de todos los tamaños.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-12">¿Cómo trabajamos?</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:transform md:-translate-x-px"></div>

            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 z-10"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {milestone.year}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{milestone.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{milestone.description}</p>
                      <div className="space-y-2">
                        {milestone.achievements.map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                            <span className="text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
