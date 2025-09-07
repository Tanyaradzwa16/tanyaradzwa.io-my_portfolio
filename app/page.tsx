"use client"

import { useState } from "react"
import { ProfileBuilder } from "@/components/profile-builder"
import { ProfileViewer } from "@/components/profile-viewer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Edit3, Eye } from "lucide-react"

export interface Profile {
  // Section 1: Homepage (Introduction & Summary)
  name: string
  title: string
  summary: string
  photo?: string

  // Section 2: About Me (Detailed Introduction)
  aboutMe: string

  // Section 3: Skills & Technologies
  programmingLanguages: string[]
  webDevelopment: string[]
  databases: string[]
  coreConcepts: string[]
  apiDevelopment: string[]

  // Section 4: Projects
  projects: Array<{
    name: string
    githubUrl: string
    description: string
  }>

  // Section 5: Certifications & Courses
  certifications: Array<{
    name: string
    provider: string
    courseLink?: string
  }>

  // Section 6: Experience (Internships & Work)
  experience: Array<{
    title: string
    company: string
    duration?: string
    description: string
    link?: string
  }>

  // Section 7: Competitive Programming & Hackathons
  competitiveProgramming: Array<{
    achievement: string
    description?: string
  }>

  // Section 8: Open Source Contributions
  openSourceContributions: Array<{
    type: string
    description: string
  }>

  // Section 9: Blog & Technical Writing
  blogs: Array<{
    title: string
    platform: string
    url?: string
  }>

  // Section 10: Research Publication/Patent
  publications: Array<{
    title: string
    publishedIn: string
    doi?: string
    description?: string
  }>

  // Section 11: Contact Section
  email: string
  phone: string
  linkedin: string
  github: string

  // Section 12: Resume
  resumeUrl?: string
}

export default function Home() {
  const [currentView, setCurrentView] = useState<"home" | "builder" | "viewer">("home")
  const [profile, setProfile] = useState<Profile | null>(null)

  const handleProfileSave = (newProfile: Profile) => {
    setProfile(newProfile)
    setCurrentView("viewer")
  }

  if (currentView === "builder") {
    return <ProfileBuilder onSave={handleProfileSave} onBack={() => setCurrentView("home")} initialProfile={profile} />
  }

  if (currentView === "viewer" && profile) {
    return (
      <ProfileViewer profile={profile} onEdit={() => setCurrentView("builder")} onBack={() => setCurrentView("home")} />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/10 rounded-full">
              <User className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Digital Profile Builder</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Create a professional digital profile to showcase your skills, experience, and achievements. Build your
            personal brand with our intuitive profile builder.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Edit3 className="h-6 w-6 text-primary" />
                <CardTitle>Create Profile</CardTitle>
              </div>
              <CardDescription>
                Build your professional profile from scratch with our step-by-step builder
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setCurrentView("builder")} className="w-full" size="lg">
                Start Building
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-accent" />
                <CardTitle>View Profile</CardTitle>
              </div>
              <CardDescription>
                {profile ? "View and edit your existing profile" : "Create a profile first to view it here"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => (profile ? setCurrentView("viewer") : setCurrentView("builder"))}
                variant={profile ? "default" : "secondary"}
                className="w-full"
                size="lg"
                disabled={!profile}
              >
                {profile ? "View Profile" : "No Profile Yet"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Features</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="p-3 bg-chart-1/10 rounded-full w-fit mx-auto mb-3">
                <User className="h-6 w-6 text-chart-1" />
              </div>
              <h3 className="font-medium text-card-foreground mb-2">Personal Information</h3>
              <p className="text-sm text-muted-foreground">
                Add your contact details, professional summary, and profile picture
              </p>
            </div>
            <div className="text-center">
              <div className="p-3 bg-chart-2/10 rounded-full w-fit mx-auto mb-3">
                <Edit3 className="h-6 w-6 text-chart-2" />
              </div>
              <h3 className="font-medium text-card-foreground mb-2">Skills & Experience</h3>
              <p className="text-sm text-muted-foreground">Showcase your expertise and work history</p>
            </div>
            <div className="text-center">
              <div className="p-3 bg-accent/10 rounded-full w-fit mx-auto mb-3">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-medium text-card-foreground mb-2">Professional Display</h3>
              <p className="text-sm text-muted-foreground">Clean, modern layout perfect for sharing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
