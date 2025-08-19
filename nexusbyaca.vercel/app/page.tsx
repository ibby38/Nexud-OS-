"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Eye, EyeOff, User, Camera, Fingerprint } from "lucide-react"
import Desktop from "@/components/desktop"

export default function Windows12Simulator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false) // Added initialization state to prevent loops
  const [showLogin, setShowLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [useWindowsHello, setUseWindowsHello] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  })

  useEffect(() => {
    setIsInitialized(true)
  }, [])

  console.log("[v0] Authentication state:", isAuthenticated)

  const handleWindowsHello = async () => {
    setIsLoading(true)
    setUseWindowsHello(true)

    // Simulate Windows Hello authentication
    setTimeout(() => {
      const userData = { email: "user@Nexus.com", loginTime: Date.now() }
      localStorage.setItem("Nexus_user", JSON.stringify(userData))
      console.log("[v0] Nexus Unlock authentication successful")
      setIsAuthenticated(true)
      setIsLoading(false)
      setUseWindowsHello(false)
    }, 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate authentication
    setTimeout(() => {
      if (showLogin) {
        // Login logic
        const userData = { email: formData.email, loginTime: Date.now() }
        localStorage.setItem("Nexus_user", JSON.stringify(userData))
        console.log("[v0] Login successful")
        setIsAuthenticated(true)
      } else {
        // Sign up logic
        if (formData.password === formData.confirmPassword) {
          const userData = { email: formData.email, loginTime: Date.now() }
          localStorage.setItem("Nexus_user", JSON.stringify(userData))
          console.log("[v0] Sign up successful")
          setIsAuthenticated(true)
        } else {
          console.log("[v0] Password confirmation failed")
        }
      }
      setIsLoading(false)
    }, 1500)
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (isAuthenticated) {
    console.log("[v0] Rendering desktop component")
    return (
      <div className="w-full h-screen">
        <Desktop />
      </div>
    )
  }

  console.log("[v0] Rendering login screen")

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-teal-800">
      {/* Animated Geometric Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-teal-600/20 to-cyan-600/20" />
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/5 backdrop-blur-sm"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Login/Signup Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <AnimatePresence mode="wait">
          {useWindowsHello ? (
            <motion.div
              key="Nexus Unlock"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <Card className="p-8 bg-black/20 backdrop-blur-xl border-white/20 text-white">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="mb-6"
                >
                  <Camera className="w-24 h-24 mx-auto text-teal-400" />
                </motion.div>
                <h2 className="text-2xl font-semibold mb-4">Nexus Unlock</h2>
                <p className="text-white/80 mb-6">Look at the camera to sign in</p>
                <div className="flex justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full"
                  />
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="auth-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md"
            >
              <Card className="p-8 bg-black/20 backdrop-blur-xl border-white/20 text-white">
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full flex items-center justify-center"
                  >
                    <User className="w-10 h-10 text-white" />
                  </motion.div>
                  <h1 className="text-3xl font-bold mb-2"> Nexus OS</h1>
                  <p className="text-white/80">{showLogin ? "Welcome back" : "Create your account"}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400"
                      required
                    />
                  </div>

                  <div className="space-y-2 relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {!showLogin && (
                    <div className="space-y-2">
                      <Input
                        type="password"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400"
                        required
                      />
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3"
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : showLogin ? (
                      "Sign In"
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>

                <div className="mt-6 space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/20" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-transparent text-white/60">or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleWindowsHello}
                    className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold py-3"
                  >
                    <Fingerprint className="w-5 h-5 mr-2" />
                    Use Nexus Unlock
                  </Button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setShowLogin(!showLogin)}
                      className="text-teal-400 hover:text-teal-300 text-sm font-medium"
                    >
                      {showLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
