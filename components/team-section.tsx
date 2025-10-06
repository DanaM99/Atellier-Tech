import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Github, Twitter } from "lucide-react"

const teamMembers = [
  {
    name: "Andrea Minin",
    role: "CEO & Full Stack Developer",
    image: "/professional-woman-developer-portrait.jpg",
    bio: "Más de 8 años de experiencia en desarrollo web y liderazgo de equipos tecnológicos.",
    skills: ["React", "Node.js", "AWS", "Team Leadership"],
    social: {
      linkedin: "https://www.linkedin.com/in/andre-minin/",
      github: "https://github.com/andminin8",
    },
  },
  {
    name: "Dana Moreno",
    role: "Full Stack Developer",
    image: "/professional-developer-portrait.png",
    bio: "Especialista en interfaces de usuario modernas y experiencias digitales excepcionales.",
    skills: ["React", "Node.js", ".NET", "UI/UX"],
    social: {
      linkedin: "https://www.linkedin.com/in/dana-perezmoreno-itsoftware/",
      github: "https://github.com/DanaM99",
    },
  },

]

export function TeamSection() {
  return (
    <section id="equipo" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestro Equipo</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Conoce a los profesionales apasionados que hacen posible cada proyecto, combinando experiencia técnica con
            creatividad e innovación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 max-w-sm w-full"
            >
              <div className="relative">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-3">
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"  target="_blank" 
                    >
                      <Linkedin className="w-4 h-4 text-white" />
                    </a>
                    <a
                      href={member.social.github}
                      className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"  target="_blank" 
                    >
                      <Github className="w-4 h-4 text-white"/>
                    </a>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{member.bio}</p>

                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
