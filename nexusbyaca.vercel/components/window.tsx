"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, type PanInfo } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Maximize2, X, Minus } from "lucide-react"

interface WindowProps {
  id: string
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  isMaximized: boolean
  isMinimized: boolean
  zIndex: number
  onFocus: () => void
}

export default function Window({
  id,
  title,
  icon,
  children,
  onClose,
  onMinimize,
  onMaximize,
  isMaximized,
  isMinimized,
  zIndex,
  onFocus,
}: WindowProps) {
  const [position, setPosition] = useState(() => {
    const windowWidth = 800
    const windowHeight = 600
    return {
      x: (window.innerWidth - windowWidth) / 2 + Math.random() * 100 - 50,
      y: (window.innerHeight - windowHeight) / 2 + Math.random() * 100 - 50,
    }
  })
  const [size, setSize] = useState({ width: 800, height: 600 })
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const windowRef = useRef<HTMLDivElement>(null)

  const handleDragEnd = (event: any, info: PanInfo) => {
    setPosition((prev) => ({
      x: prev.x + info.offset.x,
      y: Math.max(0, prev.y + info.offset.y),
    }))
    setIsDragging(false)
  }

  const handleResize = (direction: string, deltaX: number, deltaY: number) => {
    setSize((prev) => {
      let newWidth = prev.width
      let newHeight = prev.height

      if (direction.includes("right")) newWidth = Math.max(400, prev.width + deltaX)
      if (direction.includes("left")) newWidth = Math.max(400, prev.width - deltaX)
      if (direction.includes("bottom")) newHeight = Math.max(300, prev.height + deltaY)
      if (direction.includes("top")) newHeight = Math.max(300, prev.height - deltaY)

      return { width: newWidth, height: newHeight }
    })

    if (direction.includes("left") || direction.includes("top")) {
      setPosition((prev) => ({
        x: direction.includes("left") ? prev.x + (prev.width - size.width) : prev.x,
        y: direction.includes("top") ? prev.y + (prev.height - size.height) : prev.y,
      }))
    }
  }

  if (isMinimized) return null

  return (
    <motion.div
      ref={windowRef}
      className="absolute bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
      style={{
        zIndex,
        width: isMaximized ? "100vw" : size.width,
        height: isMaximized ? "100vh" : size.height,
        x: isMaximized ? 0 : position.x,
        y: isMaximized ? 0 : position.y,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onClick={onFocus}
    >
      {/* Window Header */}
      <motion.div
        className="h-12 bg-gradient-to-r from-blue-600/80 to-cyan-600/80 backdrop-blur-sm flex items-center justify-between px-4 cursor-move border-b border-white/10"
        drag={!isMaximized}
        dragMomentum={false}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        onDoubleClick={onMaximize}
      >
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 text-white">{icon}</div>
          <span className="text-white font-medium text-sm">{title}</span>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            onClick={onMinimize}
            className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200"
          >
            <Minus className="w-4 h-4" />
          </Button>
          <Button
            onClick={onMaximize}
            className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
          <Button
            onClick={onClose}
            className="w-8 h-8 p-0 bg-red-500/80 hover:bg-red-600 text-white rounded-lg transition-all duration-200"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Window Content */}
      <div className="flex-1 overflow-hidden bg-white/5">{children}</div>

      {/* Resize Handles */}
      {!isMaximized && (
        <>
          {/* Corner Handles */}
          <div
            className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("top-left", startX - e.clientX, startY - e.clientY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("top-right", e.clientX - startX, startY - e.clientY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("bottom-left", startX - e.clientX, e.clientY - startY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("bottom-right", e.clientX - startX, e.clientY - startY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />

          {/* Edge Handles */}
          <div
            className="absolute top-0 left-3 right-3 h-1 cursor-n-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("top", 0, startY - e.clientY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startY = e.clientY
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("bottom", 0, e.clientY - startY)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("left", startX - e.clientX, 0)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
          <div
            className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize"
            onMouseDown={(e) => {
              setIsResizing(true)
              const startX = e.clientX
              const handleMouseMove = (e: MouseEvent) => {
                handleResize("right", e.clientX - startX, 0)
              }
              const handleMouseUp = () => {
                setIsResizing(false)
                document.removeEventListener("mousemove", handleMouseMove)
                document.removeEventListener("mouseup", handleMouseUp)
              }
              document.addEventListener("mousemove", handleMouseMove)
              document.addEventListener("mouseup", handleMouseUp)
            }}
          />
        </>
      )}
    </motion.div>
  )
}
