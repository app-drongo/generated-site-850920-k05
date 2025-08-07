// Enhanced by AI on 2025-08-07T20:49:46.682Z
// Section: contact
// Category: contact

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Code, 
  Database, 
  Globe, 
  Laptop, 
  Layers,
  Lock,
  MonitorSmartphone,
  Server,
  Shield,
  Smartphone,
  Zap
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored software solutions designed to meet your specific business needs and challenges.",
      features: ["Web Applications", "Desktop Software", "API Development"]
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Professional, responsive websites and web applications with modern technologies.",
      features: ["Responsive Design", "E-commerce", "CMS Integration"]
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android devices.",
      features: ["iOS & Android", "React Native", "Flutter"]
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Database design, optimization, and management for efficient data operations.",
      features: ["SQL & NoSQL", "Data Migration", "Performance Tuning"]
    },
    {
      icon: Shield,
      title: "Cybersecurity Services",
      description: "Protect your digital assets with comprehensive security assessments and solutions.",
      features: ["Security Audits", "Penetration Testing", "Security Training"]
    },
    {
      icon: Server,
      title: "Cloud Infrastructure",
      description: "Scalable cloud solutions to optimize your IT infrastructure and reduce costs.",
      features: ["AWS", "Azure", "Google Cloud"]
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 left-20 size-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 size-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-2">
              IT Solutions Expert
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              Transforming Ideas into
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Digital Reality
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              Professional IT freelance services delivering custom software, web development, and technical solutions to help your business thrive in the digital world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base py-6 px-8 group">
                Explore Services
                <Zap className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="text-base py-6 px-8">
                Get in Touch
              </Button>
            </div>
            
            <div className="mt-16 flex items-center justify-center gap-x-6 gap-y-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                <span className="text-sm font-medium">100% Secure</span>
              </div>
              <div className="w-px h-6 bg-border hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <Zap className="size-5 text-primary" />
                <span className="text-sm font-medium">Fast Delivery</span>
              </div>
              <div className="w-px h-6 bg-border hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <Layers className="size-5 text-primary" />
                <span className="text-sm font-medium">Scalable Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Expert IT
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Services & Solutions
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive IT services tailored to your business needs, from development to security and infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all hover:shadow-md group">
                  <CardContent className="p-6 pt-8">
                    <div className="size-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="size-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-5">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="size-1.5 rounded-full bg-primary/80"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mt-16 text-center">
            <Button size="lg" variant="outline" className="text-base py-6 px-8">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                Contact
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Let's Discuss Your
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Project Needs
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Have a project in mind? Send me a message and I'll get back to you within 24 hours.
              </p>
            </div>

            <Card className="border-border/50">
              <CardContent className="p-6 pt-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="Tell me about your project requirements and timeline..."
                    />
                  </div>

                  <Button type="submit" className="w-full text-base py-6 group">
                    Send Message
                    <Zap className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}