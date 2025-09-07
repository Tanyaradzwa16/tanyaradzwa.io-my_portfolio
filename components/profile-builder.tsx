"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Plus, X, Save, User, Code, Briefcase, Award, Mail, Sparkles } from "lucide-react"
import type { Profile } from "@/app/page"

interface ProfileBuilderProps {
  onSave: (profile: Profile) => void
  onBack: () => void
  initialProfile?: Profile | null
}

export function ProfileBuilder({ onSave, onBack, initialProfile }: ProfileBuilderProps) {
  const [profile, setProfile] = useState<Profile>(
    initialProfile || {
      name: "Tanyaradzwa",
      title: "Aspiring Data Scientist",
      photo: "/images/profile-photo.jpeg",
      summary:
        "Hi, I'm Tanyaradzwa – a passionate third semester second year student with aspirations to become a data scientist. I'm dedicated to transforming data into meaningful insights and building innovative solutions through programming and analytical thinking.",
      aboutMe:
        "I am a technology enthusiast driven by curiosity and a desire to solve real-world problems through data science. Currently in my third semester of second year, I'm building a strong foundation in programming languages and database management while actively learning web technologies and Python to achieve my goal of becoming a data scientist. I believe in continuous learning and applying theoretical knowledge through hands-on projects.",
      programmingLanguages: ["C", "C++", "Python (Learning)", "SQL"],
      webDevelopment: ["HTML (Learning)", "CSS (Learning)"],
      databases: ["SQL", "DBMS"],
      coreConcepts: ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Design"],
      apiDevelopment: [],
      projects: [
        {
          name: "Microplastic Awareness Website",
          githubUrl: "https://github.com/Tanyaradzwa16/Microplastic-Project",
          description:
            "A comprehensive web application focused on raising awareness about microplastic pollution and its environmental impact.",
        },
        {
          name: "Text Editor in C",
          description:
            "A functional text editor application built using C programming language, demonstrating file handling and user interface design.",
        },
        {
          name: "Library Management System",
          description:
            "A complete library management solution developed in C, featuring book tracking, member management, and borrowing system.",
        },
        {
          name: "Hostel Management System",
          description:
            "A database-driven hostel management system using SQL, handling student accommodation, room allocation, and administrative tasks.",
        },
      ],
      certifications: [
        {
          name: "Community Development Project Certification",
          description: "Successfully completed and certified for community development project work.",
        },
      ],
      experience: [],
      competitiveProgramming: [],
      openSourceContributions: [],
      blogs: [],
      publications: [],
      email: "tanyaradzwamudhedye@gmail.com",
      phone: "+91 8968744831",
      linkedin: "",
      github: "https://github.com/Tanyaradzwa16",
    },
  )

  const addToArray = (field: keyof Profile, item: any) => {
    setProfile((prev) => ({
      ...prev,
      [field]: [...(prev[field] as any[]), item],
    }))
  }

  const removeFromArray = (field: keyof Profile, index: number) => {
    setProfile((prev) => ({
      ...prev,
      [field]: (prev[field] as any[]).filter((_, i) => i !== index),
    }))
  }

  const updateArrayItem = (field: keyof Profile, index: number, updates: any) => {
    setProfile((prev) => ({
      ...prev,
      [field]: (prev[field] as any[]).map((item, i) => (i === index ? { ...item, ...updates } : item)),
    }))
  }

  const handleSave = () => {
    if (profile.name && profile.title && profile.email) {
      const cleanedProfile = {
        ...profile,
        projects: profile.projects.map((project) => ({
          ...project,
          ...(project.githubUrl && { githubUrl: project.githubUrl }),
        })),
        certifications: profile.certifications.map((cert) => ({
          ...cert,
          ...(cert.issuer && { issuer: cert.issuer }),
          ...(cert.link && { link: cert.link }),
        })),
      }
      onSave(cleanedProfile)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-white/80">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Professional Portfolio Builder
            </h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Section 1: Personal Introduction & Overview */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/data-science-technology-background-with-neural-net.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-blue-500/20" />

            <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-lg relative z-10">
              <div className="flex items-center gap-3">
                <User className="h-6 w-6" />
                <div>
                  <CardTitle className="text-white">1. Personal Introduction & Overview</CardTitle>
                  <CardDescription className="text-indigo-100">
                    Your professional headline and elevator pitch
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 relative z-10">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-100">
                <Label htmlFor="photo" className="text-indigo-700 font-medium">
                  Profile Photo
                </Label>
                <Input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onload = (event) => {
                        setProfile((prev) => ({ ...prev, photo: event.target?.result as string }))
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                  className="mb-2 border-indigo-200 focus:border-indigo-400"
                />
                <p className="text-sm text-indigo-600">Upload a professional headshot or profile picture</p>
                {profile.photo && (
                  <div className="mt-4 flex justify-center">
                    <div className="relative">
                      <img
                        src={profile.photo || "/placeholder.svg"}
                        alt="Profile preview"
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg ring-4 ring-indigo-100"
                      />
                      <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-700 font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className="border-gray-200 focus:border-indigo-400 focus:ring-indigo-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-gray-700 font-medium">
                    Professional Role *
                  </Label>
                  <Input
                    id="title"
                    value={profile.title}
                    onChange={(e) => setProfile((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Aspiring Data Scientist"
                    className="border-gray-200 focus:border-indigo-400 focus:ring-indigo-200"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary" className="text-gray-700 font-medium">
                  Professional Elevator Pitch
                </Label>
                <Textarea
                  id="summary"
                  value={profile.summary}
                  onChange={(e) => setProfile((prev) => ({ ...prev, summary: e.target.value }))}
                  placeholder="Hello! I'm a passionate developer specializing in creating innovative solutions..."
                  rows={4}
                  className="border-gray-200 focus:border-indigo-400 focus:ring-indigo-200 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Professional Background & Journey */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/data-analytics-charts-graphs-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-green-500/20" />

            <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-t-lg relative z-10">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6" />
                <div>
                  <CardTitle className="text-white">2. Professional Background & Journey</CardTitle>
                  <CardDescription className="text-emerald-100">
                    Your story, motivation, and professional philosophy
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 relative z-10">
              <div className="space-y-2">
                <Label htmlFor="aboutMe" className="text-gray-700 font-medium">
                  My Professional Story
                </Label>
                <Textarea
                  id="aboutMe"
                  value={profile.aboutMe}
                  onChange={(e) => setProfile((prev) => ({ ...prev, aboutMe: e.target.value }))}
                  placeholder="My journey in technology began with curiosity and has evolved into a passion for creating meaningful digital experiences..."
                  rows={5}
                  className="border-gray-200 focus:border-emerald-400 focus:ring-emerald-200 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Technical Expertise & Tools */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/programming-code-technology-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-indigo-500/20" />

            <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-t-lg relative z-10">
              <div className="flex items-center gap-3">
                <Code className="h-6 w-6" />
                <div>
                  <CardTitle className="text-white">3. Technical Expertise & Tools</CardTitle>
                  <CardDescription className="text-blue-100">
                    Your technical skill set organized by specialization
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 p-6 relative z-10">
              {/* Programming Languages */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
                <Label className="text-blue-700 font-semibold text-lg mb-3 block">
                  Programming & Scripting Languages
                </Label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {profile.programmingLanguages.map((lang, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <img
                        src={`/abstract-geometric-shapes.png?key=agvbt&height=16&width=16&query=${lang.toLowerCase().replace(/[^a-z0-9]/g, "")}-programming-language-icon`}
                        alt={`${lang} icon`}
                        className="w-4 h-4"
                      />
                      {lang}
                      <button
                        onClick={() => removeFromArray("programmingLanguages", index)}
                        className="ml-1 hover:text-red-200 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const lang = prompt("Enter programming language:")
                      if (lang) addToArray("programmingLanguages", lang)
                    }}
                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Web Development */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-100">
                <Label className="text-orange-700 font-semibold text-lg mb-3 block">
                  Frontend & Backend Technologies
                </Label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {profile.webDevelopment.map((tech, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <img
                        src={`/abstract-geometric-shapes.png?key=o8kcr&height=16&width=16&query=${tech.toLowerCase().replace(/[^a-z0-9]/g, "")}-web-technology-icon`}
                        alt={`${tech} icon`}
                        className="w-4 h-4"
                      />
                      {tech}
                      <button
                        onClick={() => removeFromArray("webDevelopment", index)}
                        className="ml-1 hover:text-red-200 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const tech = prompt("Enter web development technology:")
                      if (tech) addToArray("webDevelopment", tech)
                    }}
                    className="border-orange-300 text-orange-600 hover:bg-orange-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Database Management */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100">
                <Label className="text-green-700 font-semibold text-lg mb-3 block">Data Management & Storage</Label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {profile.databases.map((db, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <img
                        src={`/abstract-geometric-shapes.png?key=647ag&height=16&width=16&query=${db.toLowerCase().replace(/[^a-z0-9]/g, "")}-database-icon`}
                        alt={`${db} icon`}
                        className="w-4 h-4"
                      />
                      {db}
                      <button
                        onClick={() => removeFromArray("databases", index)}
                        className="ml-1 hover:text-red-200 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const db = prompt("Enter database technology:")
                      if (db) addToArray("databases", db)
                    }}
                    className="border-green-300 text-green-600 hover:bg-green-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Core Concepts */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
                <Label className="text-purple-700 font-semibold text-lg mb-3 block">
                  Software Engineering Principles
                </Label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {profile.coreConcepts.map((concept, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <img
                        src={`/abstract-geometric-shapes.png?key=2pu6s&height=16&width=16&query=${concept.toLowerCase().replace(/[^a-z0-9]/g, "")}-concept-icon`}
                        alt={`${concept} icon`}
                        className="w-4 h-4"
                      />
                      {concept}
                      <button
                        onClick={() => removeFromArray("coreConcepts", index)}
                        className="ml-1 hover:text-red-200 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const concept = prompt("Enter core concept:")
                      if (concept) addToArray("coreConcepts", concept)
                    }}
                    className="border-purple-300 text-purple-600 hover:bg-purple-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* API Development & Testing */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-lg border border-teal-100">
                <Label className="text-teal-700 font-semibold text-lg mb-3 block">Integration & Testing Tools</Label>
                <div className="flex flex-wrap gap-3 mt-2">
                  {profile.apiDevelopment.map((api, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <img
                        src={`/abstract-geometric-shapes.png?key=ti8td&height=16&width=16&query=${api.toLowerCase().replace(/[^a-z0-9]/g, "")}-api-tool-icon`}
                        alt={`${api} icon`}
                        className="w-4 h-4"
                      />
                      {api}
                      <button
                        onClick={() => removeFromArray("apiDevelopment", index)}
                        className="ml-1 hover:text-red-200 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const api = prompt("Enter API development tool:")
                      if (api) addToArray("apiDevelopment", api)
                    }}
                    className="border-teal-300 text-teal-600 hover:bg-teal-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Featured Work & Projects */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/project-showcase-portfolio-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-500/20" />

            <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-t-lg relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-6 w-6" />
                  <div>
                    <CardTitle className="text-white">4. Featured Work & Projects</CardTitle>
                    <CardDescription className="text-amber-100">
                      Demonstrating skills through real-world applications
                    </CardDescription>
                  </div>
                </div>
                <Button
                  onClick={() => addToArray("projects", { name: "", githubUrl: "", description: "" })}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Project
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 relative z-10">
              {profile.projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-6 space-y-4 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-amber-800 text-lg">Featured Project {index + 1}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromArray("projects", index)}
                      className="text-amber-600 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className={index === 0 ? "grid md:grid-cols-2 gap-4" : ""}>
                    <div>
                      <Label>Project Title</Label>
                      <Input
                        value={project.name}
                        onChange={(e) => updateArrayItem("projects", index, { name: e.target.value })}
                        placeholder="Project Name"
                      />
                    </div>
                    {index === 0 && (
                      <div>
                        <Label>Repository Link</Label>
                        <Input
                          value={project.githubUrl || ""}
                          onChange={(e) => updateArrayItem("projects", index, { githubUrl: e.target.value })}
                          placeholder="https://github.com/username/project"
                        />
                      </div>
                    )}
                  </div>
                  <div>
                    <Label>Project Overview</Label>
                    <Textarea
                      value={project.description}
                      onChange={(e) => updateArrayItem("projects", index, { description: e.target.value })}
                      placeholder="A comprehensive application showcasing my expertise in..."
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 5: Professional Development & Learning */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/learning-education-books-graduation-background.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-purple-500/10 to-indigo-500/20" />

            <CardHeader className="bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-t-lg relative z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Award className="h-6 w-6" />
                  <div>
                    <CardTitle className="text-white">5. Professional Development & Learning</CardTitle>
                    <CardDescription className="text-violet-100">
                      Certifications, courses, and continuous learning achievements
                    </CardDescription>
                  </div>
                </div>
                <Button
                  onClick={() => addToArray("certifications", { name: "", issuer: "", link: "", description: "" })}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Certification
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 relative z-10">
              {profile.certifications.map((cert, index) => (
                <div key={index} className="border border-border rounded-lg p-4 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium">Certification {index + 1}</h4>
                    <Button variant="ghost" size="sm" onClick={() => removeFromArray("certifications", index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Certification Name</Label>
                      <Input
                        value={cert.name}
                        onChange={(e) => updateArrayItem("certifications", index, { name: e.target.value })}
                        placeholder="Certification Title"
                      />
                    </div>
                    <div>
                      <Label>Issuing Organization</Label>
                      <Input
                        value={cert.issuer || ""}
                        onChange={(e) => updateArrayItem("certifications", index, { issuer: e.target.value })}
                        placeholder="Organization Name"
                      />
                    </div>
                  </div>
                  {index === 0 ? (
                    <div>
                      <Label>Certificate Image</Label>
                      <div className="mt-2">
                        <img
                          src="/certificates/community-development-certificate.png"
                          alt="Community Development Certificate"
                          className="max-w-full h-auto border border-border rounded-lg shadow-sm"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <Label>Certificate Link</Label>
                      <Input
                        value={cert.link || ""}
                        onChange={(e) => updateArrayItem("certifications", index, { link: e.target.value })}
                        placeholder="https://certificate-link.com"
                      />
                    </div>
                  )}
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={cert.description}
                      onChange={(e) => updateArrayItem("certifications", index, { description: e.target.value })}
                      placeholder="Brief description of what you learned or achieved"
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Section 6: Professional Contact Information */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/global-network-connectivity-world-map.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-teal-500/20" />

            <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-t-lg relative z-10">
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6" />
                <div>
                  <CardTitle className="text-white">6. Professional Contact Information</CardTitle>
                  <CardDescription className="text-blue-100">How to connect and collaborate with me</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="tanyaradzwamudhedye@gmail.com"
                    className="border-gray-200 focus:border-blue-400 focus:ring-blue-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 8968744831"
                    className="border-gray-200 focus:border-blue-400 focus:ring-blue-200"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="github" className="text-gray-700 font-medium">
                  GitHub Profile
                </Label>
                <Input
                  id="github"
                  value={profile.github}
                  onChange={(e) => setProfile((prev) => ({ ...prev, github: e.target.value }))}
                  placeholder="https://github.com/Tanyaradzwa16"
                  className="border-gray-200 focus:border-blue-400 focus:ring-blue-200"
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-center pb-8">
            <Button
              onClick={handleSave}
              size="lg"
              disabled={!profile.name || !profile.title || !profile.email}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              <Save className="h-5 w-5 mr-3" />
              Create Portfolio
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
