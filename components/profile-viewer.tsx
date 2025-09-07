"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit3, Mail, Phone, Github, User, Code, Briefcase, Award, BookOpen, Globe } from "lucide-react"
import type { Profile } from "@/app/page"

interface ProfileViewerProps {
  profile: Profile
  onEdit: () => void
  onBack: () => void
}

export function ProfileViewer({ profile, onEdit, onBack }: ProfileViewerProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-white/50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              CAP PORTFOLIO - ({profile.title})
            </h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-indigo-200 hover:bg-indigo-50 bg-transparent">
              Download Resume
            </Button>
            <Button
              onClick={onEdit}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Section 1: Personal Introduction & Overview */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{ backgroundImage: "url(/data-science-technology-background-with-neural-net.jpg)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-600/20" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 text-indigo-600 mb-2">
                <User className="h-5 w-5" />
                <CardTitle className="text-indigo-700">1. Personal Introduction & Overview</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-0 relative">
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  {profile.photo && (
                    <img
                      src={profile.photo || "/placeholder.svg"}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  )}
                  <div>
                    <h2 className="text-4xl font-bold text-gray-800 mb-2">{profile.name}</h2>
                    <p className="text-xl text-indigo-600 font-semibold">{profile.title}</p>
                  </div>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">{profile.summary}</p>
                <div className="flex gap-4">
                  <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                    View My Work
                  </Button>
                  <Button variant="outline" className="border-indigo-200 hover:bg-indigo-50 bg-transparent">
                    Download Resume
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Professional Background */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{ backgroundImage: "url(/data-analytics-charts-graphs-background.jpg)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-600/20" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 text-emerald-600 mb-2">
                <Briefcase className="h-5 w-5" />
                <CardTitle className="text-emerald-700">2. Professional Background</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-gray-700 leading-relaxed">{profile.aboutMe}</p>
            </CardContent>
          </Card>

          {/* Section 3: Technical Expertise & Tools */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/programming-code-technology-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-indigo-500/20" />

            <CardHeader className="relative z-10">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Code className="h-5 w-5" />
                <CardTitle className="text-blue-700">3. Technical Expertise & Tools</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              <div>
                <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Programming Languages:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.programmingLanguages.map((lang, index) => (
                    <Badge
                      key={index}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0"
                    >
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Web Development:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.webDevelopment.map((tech, index) => (
                    <Badge
                      key={index}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Database Management:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.databases.map((db, index) => (
                    <Badge
                      key={index}
                      className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white border-0"
                    >
                      {db}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Core Concepts:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.coreConcepts.map((concept, index) => (
                    <Badge
                      key={index}
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0"
                    >
                      {concept}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  API Development & Testing:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.apiDevelopment.map((api, index) => (
                    <Badge
                      key={index}
                      className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white border-0"
                    >
                      {api}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Featured Work & Projects */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/project-showcase-portfolio-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-500/20" />

            <CardHeader className="relative z-10">
              <div className="flex items-center gap-2 text-amber-600 mb-2">
                <Briefcase className="h-5 w-5" />
                <CardTitle className="text-amber-700">4. Featured Work & Projects</CardTitle>
              </div>
              <p className="text-gray-600">Showcasing my practical work through hands-on projects:</p>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              {profile.projects.map((project, index) => (
                <div
                  key={index}
                  className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    <span className="font-semibold text-gray-800">{project.name}</span>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-600 hover:text-amber-700 flex items-center gap-1 text-sm"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                  <p className="text-gray-700 ml-5">{project.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 5: Professional Development & Learning */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{ backgroundImage: "url(/learning-education-books-graduation-background.jpg)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-600/20" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 text-violet-600 mb-2">
                <Award className="h-5 w-5" />
                <CardTitle className="text-violet-700">5. Professional Development & Learning</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 relative">
              {profile.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg border border-violet-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen className="h-4 w-4 text-violet-600" />
                    <span className="font-semibold text-gray-800">{cert.name}</span>
                  </div>
                  {index === 0 ? (
                    <img
                      src="/certificates/community-development-certificate.png"
                      alt="Community Development Certificate"
                      className="w-full max-w-md mx-auto rounded-lg shadow-md border border-gray-200"
                    />
                  ) : (
                    cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violet-600 hover:text-violet-700 text-sm ml-7"
                      >
                        View Certificate
                      </a>
                    )
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 6: Contact Information */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm relative">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{ backgroundImage: "url(/global-network-connectivity-world-map.jpg)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20" />
            <CardHeader className="relative">
              <div className="flex items-center gap-2 text-cyan-600 mb-2">
                <Globe className="h-5 w-5" />
                <CardTitle className="text-cyan-700">6. Contact Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
                  <Mail className="h-5 w-5 text-cyan-600" />
                  <div>
                    <span className="text-sm text-gray-600">Email:</span>
                    <p className="font-medium text-gray-800">{profile.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
                  <Phone className="h-5 w-5 text-cyan-600" />
                  <div>
                    <span className="text-sm text-gray-600">Phone:</span>
                    <p className="font-medium text-gray-800">{profile.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
                  <Github className="h-5 w-5 text-cyan-600" />
                  <div>
                    <span className="text-sm text-gray-600">GitHub:</span>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-cyan-600 hover:text-cyan-700"
                    >
                      {profile.github}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resume Section */}
          <Card className="overflow-hidden border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-gray-700">Resume Download</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                For a comprehensive overview of my skills and experiences, please download my resume.
              </p>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                Download Resume
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
