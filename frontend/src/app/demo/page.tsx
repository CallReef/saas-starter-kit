'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { 
  Users, 
  CreditCard, 
  Settings, 
  BarChart3, 
  CheckCircle, 
  Shield, 
  Zap,
  ArrowRight,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react'

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const demoSteps = [
    {
      title: "Authentication & Onboarding",
      description: "Secure JWT-based authentication with OAuth support",
      features: ["Email/Password Login", "OAuth (Google, GitHub)", "Email Verification", "Password Reset"]
    },
    {
      title: "Dashboard & Analytics",
      description: "Comprehensive dashboard with real-time analytics",
      features: ["Revenue Tracking", "User Analytics", "Subscription Metrics", "Activity Feed"]
    },
    {
      title: "Team Management",
      description: "Multi-tenant team management with role-based access",
      features: ["Team Creation", "Member Invitations", "Role Management", "Permission Control"]
    },
    {
      title: "Billing & Subscriptions",
      description: "Stripe-powered billing with subscription management",
      features: ["Multiple Plans", "Payment Processing", "Invoice Management", "Usage Tracking"]
    }
  ]

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      // Simulate demo progression
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= demoSteps.length - 1) {
            clearInterval(interval)
            setIsPlaying(false)
            return 0
          }
          return prev + 1
        })
      }, 3000)
    }
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentStep(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary-600"></div>
              <span className="text-xl font-bold text-gray-900">SaaS Starter Kit</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/pricing">
                <Button variant="outline">Pricing</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Interactive
            <span className="text-primary-600"> Demo</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the full power of our SaaS starter kit. See how easy it is to build, 
            manage, and scale your application with our comprehensive platform.
          </p>
          
          {/* Demo Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={handlePlayPause}
              size="lg"
              className="w-full sm:w-auto"
            >
              {isPlaying ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
              {isPlaying ? 'Pause Demo' : 'Start Demo'}
            </Button>
            <Button 
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* Demo Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Demo Steps */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {demoSteps[currentStep].title}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {demoSteps[currentStep].description}
              </p>
              
              <div className="space-y-3">
                {demoSteps[currentStep].features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Step Indicators */}
              <div className="flex space-x-2 mt-8">
                {demoSteps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`h-2 w-8 rounded-full transition-colors ${
                      index === currentStep 
                        ? 'bg-primary-600' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Demo Preview */}
            <div className="relative">
              <Card className="overflow-hidden">
                <CardHeader className="bg-gray-50 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-sm text-gray-500">demo.saas-starter-kit.com</div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {currentStep === 0 && (
                    <div className="p-6 space-y-4">
                      <div className="text-center">
                        <h3 className="text-xl font-semibold mb-4">Welcome to SaaS Starter Kit</h3>
                        <div className="space-y-3">
                          <Input placeholder="Enter your email" className="w-full" />
                          <Input placeholder="Enter your password" type="password" className="w-full" />
                          <Button className="w-full">Sign In</Button>
                          <div className="text-sm text-gray-500">
                            Or continue with Google, GitHub
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {currentStep === 1 && (
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-primary-600">$45,231</div>
                          <div className="text-sm text-gray-500">Total Revenue</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-primary-600">2,350</div>
                          <div className="text-sm text-gray-500">Subscriptions</div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm">New user registered</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm">Payment processed</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span className="text-sm">Team member added</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {currentStep === 2 && (
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Team Members</h3>
                        <Button size="sm">Add Member</Button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">JD</div>
                            <div>
                              <div className="font-medium">John Doe</div>
                              <div className="text-sm text-gray-500">Admin</div>
                            </div>
                          </div>
                          <Settings className="h-4 w-4 text-gray-400" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">JS</div>
                            <div>
                              <div className="font-medium">Jane Smith</div>
                              <div className="text-sm text-gray-500">Member</div>
                            </div>
                          </div>
                          <Settings className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {currentStep === 3 && (
                    <div className="p-6">
                      <div className="text-center mb-6">
                        <h3 className="text-lg font-semibold mb-2">Choose Your Plan</h3>
                        <p className="text-sm text-gray-500">Select the plan that fits your needs</p>
                      </div>
                      <div className="space-y-3">
                        <div className="p-4 border-2 border-primary-600 rounded-lg bg-primary-50">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-semibold">Pro Plan</div>
                              <div className="text-sm text-gray-500">$29/month</div>
                            </div>
                            <CheckCircle className="h-5 w-5 text-primary-600" />
                          </div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-semibold">Free Plan</div>
                              <div className="text-sm text-gray-500">$0/month</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full mt-4">Subscribe Now</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Build
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our starter kit includes all the essential features to launch your SaaS quickly and efficiently.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary-600 mb-2" />
                <CardTitle>Authentication</CardTitle>
                <CardDescription>
                  JWT-based auth with OAuth support (Google, GitHub)
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader>
                <CreditCard className="h-8 w-8 text-primary-600 mb-2" />
                <CardTitle>Billing & Payments</CardTitle>
                <CardDescription>
                  Stripe integration with subscription management
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary-600 mb-2" />
                <CardTitle>Team Management</CardTitle>
                <CardDescription>
                  Multi-tenant teams with role-based access
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary-600 mb-2" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>
                  Comprehensive analytics and reporting
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Your SaaS?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get started with our comprehensive starter kit and launch your SaaS in days, not months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" variant="secondary">
                Start Building Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-600">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary-600"></div>
                <span className="text-xl font-bold">SaaS Starter Kit</span>
              </div>
              <p className="text-gray-400">
                The fastest way to build and launch your SaaS application.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features">Features</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="/demo">Demo</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/status">Status</Link></li>
                <li><Link href="/privacy">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SaaS Starter Kit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
