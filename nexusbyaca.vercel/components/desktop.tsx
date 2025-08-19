"use client"

import type React from "react"
import { Copy, ImageIcon } from "lucide-react"
import { ChevronLeft, ChevronRight, RotateCcw, MoreHorizontal, Lock, ClipboardPasteIcon as Paste } from "lucide-react"
import { Spade, Bomb, Gamepad2 } from "lucide-react"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import {
  FileText,
  Folder,
  Terminal,
  Maximize2,
  Pin,
  Trash2,
  RefreshCwIcon as Refresh,
  Monitor,
  Palette,
  Info,
  Star,
  FolderPlus,
  Download,
  X,
  Minimize2,
  Calculator,
  Music,
  Code,
  Globe,
  Cloud,
  Sun,
  Moon,
  Volume2,
  Wifi,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Sunrise,
  Sunset,
} from "lucide-react"

interface App {
  id: string
  name: string
  icon: React.ReactNode | string
  color?: string
  gradient?: string
}

interface WindowState {
  id: string
  isMinimized: boolean
  isMaximized: boolean
  zIndex: number
}

interface ContextMenuState {
  x: number
  y: number
  type: "app" | "desktop" | "taskbar"
  appId?: string
}

interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  timestamp: Date
}

export default function Desktop() {
  const [apps, setApps] = useState([
    { id: "calculator", name: "Calculator", icon: <Calculator className="w-6 h-6" />, color: "text-blue-500" },
    { id: "notepad", name: "Notepad", icon: <FileText className="w-6 h-6" />, color: "text-green-500" },
    { id: "browser", name: "Nexus Browser", icon: <Globe className="w-6 h-6" />, color: "text-cyan-500" },
    { id: "music", name: "Music", icon: <Music className="w-6 h-6" />, color: "text-purple-500" },
    { id: "photos", name: "Photos", icon: <ImageIcon className="w-6 h-6" />, color: "text-orange-500" },
    { id: "terminal", name: "Terminal", icon: <Terminal className="w-6 h-6" />, color: "text-gray-500" },
    { id: "code", name: "Nexus Code", icon: <Code className="w-6 h-6" />, color: "text-blue-600" },
    { id: "weather", name: "Weather", icon: <Cloud className="w-6 h-6" />, color: "text-sky-500" },
    { id: "solitaire", name: "Solitaire", icon: <Spade className="w-6 h-6" />, color: "text-red-500" },
    { id: "minesweeper", name: "Minesweeper", icon: <Bomb className="w-6 h-6" />, color: "text-yellow-600" },
    { id: "snake", name: "Snake", icon: <Gamepad2 className="w-6 h-6" />, color: "text-green-600" },
  ])
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showStartMenu, setShowStartMenu] = useState(false)
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const [openWindows, setOpenWindows] = useState<WindowState[]>([])
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [nextZIndex, setNextZIndex] = useState(1000)
  const [pinnedApps, setPinnedApps] = useState<string[]>(["file-explorer", "terminal", "calculator"])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showAltTab, setShowAltTab] = useState(false)
  const [altTabIndex, setAltTabIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [batteryLevel, setBatteryLevel] = useState(87)
  const [wifiStrength, setWifiStrength] = useState(4)

  // Calculator state
  const [calculatorDisplay, setCalculatorDisplay] = useState("0")
  const [calculatorPrevious, setCalculatorPrevious] = useState("")
  const [calculatorOperation, setCalculatorOperation] = useState("")

  // Notepad state
  const [notepadContent, setNotepadContent] = useState(
    "Welcome to Nexus OS Notepad!\n\nThis is a fully functional text editor with save/load capabilities.\n\nKeyboard shortcuts:\n- Ctrl+S: Save\n- Ctrl+N: New\n- Ctrl+O: Open\n- Alt+Tab: Switch windows"
  )

  // Terminal state
  const [terminalHistory, setTerminalHistory] = useState([
    "Nexus OS Terminal [Version 12.0.0]",
    "(c) ACA Corporation. All rights reserved.",
    "",
    "C:\\Users\\Administrator> help",
    "Available commands: help, dir, cls, echo, date, time, ver, whoami",
    "",
  ])
  const [terminalInput, setTerminalInput] = useState("")

  // Music Player state
  const [currentSong, setCurrentSong] = useState({
    title: "Synthwave Dreams",
    artist: "Digital Artist",
    duration: "3:42",
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [musicTime, setMusicTime] = useState(0)

  // Added system performance simulation
  const [cpuUsage, setCpuUsage] = useState(15)
  const [ramUsage, setRamUsage] = useState(42)

  const [browserUrl, setBrowserUrl] = useState("https://www.google.com/webhp?igu=1")
  const [browserInput, setBrowserInput] = useState("")

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Added system performance monitoring simulation
  useEffect(() => {
    const performanceTimer = setInterval(() => {
      setCpuUsage((prev) => Math.max(5, Math.min(95, prev + (Math.random() - 0.5) * 10)))
      setRamUsage((prev) => Math.max(20, Math.min(85, prev + (Math.random() - 0.5) * 5)))
      setBatteryLevel((prev) => Math.max(10, prev - Math.random() * 0.1))
    }, 3000)
    return () => clearInterval(performanceTimer)
  }, [])

  // Added keyboard shortcuts handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Alt+Tab window switching
      if (e.altKey && e.key === "Tab") {
        e.preventDefault()
        const openWindowsList = openWindows.filter((w) => !w.isMinimized)
        if (openWindowsList.length > 1) {
          setShowAltTab(true)
          setAltTabIndex((prev) => (prev + 1) % openWindowsList.length)
        }
      }

      // Windows key for start menu
      if (e.key === "Meta" || e.key === "Super") {
        e.preventDefault()
        setShowStartMenu((prev) => !prev)
      }

      // Escape to close menus
      if (e.key === "Escape") {
        setShowStartMenu(false)
        setContextMenu(null)
        setShowAltTab(false)
      }

      // Ctrl+Shift+Esc for task manager (settings)
      if (e.ctrlKey && e.shiftKey && e.key === "Escape") {
        e.preventDefault()
        handleAppClick("settings")
      }
    },
    [openWindows],
  )

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Alt" && showAltTab) {
        const openWindowsList = openWindows.filter((w) => !w.isMinimized)
        if (openWindowsList.length > 0) {
          focusWindow(openWindowsList[altTabIndex].id)
        }
        setShowAltTab(false)
        setAltTabIndex(0)
      }
    },
    [showAltTab, altTabIndex, openWindows],
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [handleKeyDown, handleKeyUp])

  // Added notification system
  const addNotification = (title: string, message: string, type: Notification["type"] = "info") => {
    const notification: Notification = {
      id: Date.now().toString(),
      title,
      message,
      type,
      timestamp: new Date(),
    }
    setNotifications((prev) => [...prev, notification])

    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id))
    }, 5000)
  }

  const handleLogout = () => {
    setIsLoading(true)
    addNotification("Nexus OS", "Signing out...", "info")
    setTimeout(() => {
      localStorage.removeItem("nexusos_user")
      window.location.reload()
    }, 2000)
  }

  const handleAppClick = (appId: string) => {
    const existingWindow = openWindows.find((w) => w.id === appId)

    if (existingWindow) {
      if (existingWindow.isMinimized) {
        setOpenWindows((prev) =>
          prev.map((w) => (w.id === appId ? { ...w, isMinimized: false, zIndex: nextZIndex } : w)),
        )
        setNextZIndex((prev) => prev + 1)
      } else {
        focusWindow(appId)
      }
    } else {
      setOpenWindows((prev) => [
        ...prev,
        {
          id: appId,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZIndex,
        },
      ])
      setNextZIndex((prev) => prev + 1)

      // Added app launch notification
      const app = apps.find((a) => a.id === appId)
      if (app) {
        addNotification("App Launched", `${app.name} is now running`, "success")
      }
    }
    setContextMenu(null)
  }

  const focusWindow = (appId: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, zIndex: nextZIndex } : w)))
    setNextZIndex((prev) => prev + 1)
  }

  const closeWindow = (appId: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== appId))

    // Added window close notification
    const app = apps.find((a) => a.id === appId)
    if (app) {
      addNotification("App Closed", `${app.name} has been closed`, "info")
    }
  }

  const minimizeWindow = (appId: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === appId ? { ...w, isMinimized: true } : w)))
  }

  const maximizeWindow = (appId: string) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, isMaximized: !w.isMaximized, zIndex: nextZIndex } : w)),
    )
    setNextZIndex((prev) => prev + 1)
  }

  const handleRightClick = (e: React.MouseEvent, appId?: string) => {
    e.preventDefault()
    if (appId) {
      setContextMenu({ x: e.clientX, y: e.clientY, type: "app", appId })
    } else {
      setContextMenu({ x: e.clientX, y: e.clientY, type: "desktop" })
    }
  }

  const handleTaskbarRightClick = (e: React.MouseEvent, appId: string) => {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY, type: "taskbar", appId })
  }

  const togglePinApp = (appId: string) => {
    setPinnedApps((prev) => {
      const newPinned = prev.includes(appId) ? prev.filter((id) => id !== appId) : [...prev, appId]
      const app = apps.find((a) => a.id === appId)
      if (app) {
        addNotification(
          "Pin Status Changed",
          `${app.name} ${newPinned.includes(appId) ? "pinned to" : "unpinned from"} Start menu`,
          "info",
        )
      }
      return newPinned
    })
  }

  const handleCalculatorInput = (value: string) => {
    if (value === "C") {
      setCalculatorDisplay("0")
      setCalculatorPrevious("")
      setCalculatorOperation("")
    } else if (value === "=") {
      if (calculatorPrevious && calculatorOperation) {
        const prev = Number.parseFloat(calculatorPrevious)
        const current = Number.parseFloat(calculatorDisplay)
        let result = 0

        switch (calculatorOperation) {
          case "+":
            result = prev + current
            break
          case "-":
            result = prev - current
            break
          case "×":
            result = prev * current
            break
          case "÷":
            result = prev / current
            break
        }

        setCalculatorDisplay(result.toString())
        setCalculatorPrevious("")
        setCalculatorOperation("")
      }
    } else if (["+", "-", "×", "÷"].includes(value)) {
      setCalculatorPrevious(calculatorDisplay)
      setCalculatorOperation(value)
      setCalculatorDisplay("0")
    } else {
      setCalculatorDisplay((prev) => (prev === "0" ? value : prev + value))
    }
  }

  const handleTerminalCommand = (command: string) => {
    const cmd = command.toLowerCase().trim()
    let output = ""

    switch (cmd) {
      case "help":
        output = "Available commands: help, dir, cls, echo, date, time, ver, whoami, tasklist, systeminfo"
        break
      case "dir":
        output =
          "Directory of C:\\Users\\Administrator\n\n12/15/2024  10:30 AM    <DIR>          .\n12/15/2024  10:30 AM    <DIR>          ..\n12/15/2024  09:15 AM    <DIR>          Desktop\n12/15/2024  09:15 AM    <DIR>          Documents\n12/15/2024  09:15 AM    <DIR>          Downloads"
        break
      case "cls":
        setTerminalHistory([])
        return
      case "date":
        output = new Date().toDateString()
        break
      case "time":
        output = new Date().toTimeString()
        break
      case "ver":
        output = "Nexus OS [Version 12.0.22621 N/A Build 22621]"
        break
      case "whoami":
        output = "nexusos\\administrator"
        break
      case "tasklist":
        output = `Image Name                     PID Session Name        Session#    Mem Usage
========================= ======== ================ =========== ============
System Idle Process              0 Services                   0          8 K
System                           4 Services                   0        2,84 K
smss.exe                       368 Services                   0      1,036 K
csrss.exe                      584 Services                   0      4,012 K
winlogon.exe                   608 Console                    1      2,912 K`
        break
      case "systeminfo":
        output = `Host Name:                 NEXUS-PC
OS Name:                   Nexus OS by ACA
OS Version:                12.0.22621 N/A Build 22621
System Type:               x64-based PC
Total Physical Memory:     16,384 MB
Available Physical Memory: ${Math.round(16384 * (1 - ramUsage / 100))} MB
Processor:                 Intel(R) Core(TM) i7-12700K CPU @ 3.60GHz`
        break
      default:
        if (cmd.startsWith("echo ")) {
          output = command.substring(5)
        } else {
          output = `'${command}' is not recognized as an internal or external command.`
        }
    }

    setTerminalHistory((prev) => [...prev, `C:\\Users\\Administrator> ${command}`, output, ""])
  }

  const renderContextMenu = () => {
    if (!contextMenu) return null

    const menuItems = []

    if (contextMenu.type === "app" && contextMenu.appId) {
      const app = apps.find((a) => a.id === contextMenu.appId)
      const isOpen = openWindows.some((w) => w.id === contextMenu.appId)
      const isPinned = pinnedApps.includes(contextMenu.appId)

      menuItems.push(
        {
          icon: <Folder className="w-4 h-4" />,
          label: "Open",
          action: () => handleAppClick(contextMenu.appId!),
          disabled: false,
        },
        {
          icon: <Star className="w-4 h-4" />,
          label: isPinned ? "Unpin from Start" : "Pin to Start",
          action: () => togglePinApp(contextMenu.appId!),
          disabled: false,
        },
        {
          icon: <Download className="w-4 h-4" />,
          label: "Pin to Taskbar",
          action: () => addNotification("Feature", "Pin to Taskbar coming soon!", "info"),
          disabled: false,
        },
        { separator: true },
        {
          icon: <Copy className="w-4 h-4" />,
          label: "Create Shortcut",
          action: () => addNotification("Shortcut", `Shortcut for ${app?.name} created on desktop`, "success"),
          disabled: false,
        },
        {
          icon: <Trash2 className="w-4 h-4" />,
          label: "Delete",
          action: () => addNotification("Warning", "Cannot delete system applications", "warning"),
          disabled: false,
        },
        { separator: true },
        {
          icon: <Info className="w-4 h-4" />,
          label: "Properties",
          action: () => addNotification("Properties", `${app?.name} - Version 12.0.0`, "info"),
          disabled: false,
        },
      )
    } else if (contextMenu.type === "taskbar" && contextMenu.appId) {
      const isOpen = openWindows.some((w) => w.id === contextMenu.appId)
      const window = openWindows.find((w) => w.id === contextMenu.appId)

      if (isOpen) {
        menuItems.push(
          {
            icon: <Maximize2 className="w-4 h-4" />,
            label: window?.isMaximized ? "Restore" : "Maximize",
            action: () => maximizeWindow(contextMenu.appId!),
            disabled: false,
          },
          {
            icon: <Minimize2 className="w-4 h-4" />,
            label: "Minimize",
            action: () => minimizeWindow(contextMenu.appId!),
            disabled: window?.isMinimized,
          },
          {
            icon: <X className="w-4 h-4" />,
            label: "Close Window",
            action: () => closeWindow(contextMenu.appId!),
            disabled: false,
          },
          { separator: true },
        )
      }

      menuItems.push(
        {
          icon: <Folder className="w-4 h-4" />,
          label: "Open",
          action: () => handleAppClick(contextMenu.appId!),
          disabled: false,
        },
        {
          icon: <Pin className="w-4 h-4" />,
          label: "Unpin from Taskbar",
          action: () => addNotification("Taskbar", "App unpinned from taskbar", "info"),
          disabled: false,
        },
      )
    } else if (contextMenu.type === "desktop") {
      menuItems.push(
        {
          icon: <Refresh className="w-4 h-4" />,
          label: "Refresh",
          action: () => {
            addNotification("Desktop", "Desktop refreshed", "success")
            window.location.reload()
          },
          disabled: false,
        },
        { separator: true },
        {
          icon: <FolderPlus className="w-4 h-4" />,
          label: "New Folder",
          action: () => addNotification("New Folder", "Folder created on desktop", "success"),
          disabled: false,
        },
        {
          icon: <FileText className="w-4 h-4" />,
          label: "New Document",
          action: () => handleAppClick("notepad"),
          disabled: false,
        },
        { separator: true },
        {
          icon: <Paste className="w-4 h-4" />,
          label: "Paste",
          action: () => addNotification("Clipboard", "Nothing to paste", "warning"),
          disabled: true,
        },
        { separator: true },
        {
          icon: <Monitor className="w-4 h-4" />,
          label: "Display Settings",
          action: () => handleAppClick("settings"),
          disabled: false,
        },
        {
          icon: <Palette className="w-4 h-4" />,
          label: "Personalize",
          action: () => {
            setIsDarkMode(!isDarkMode)
            addNotification("Theme", `Switched to ${!isDarkMode ? "dark" : "light"} mode`, "success")
          },
          disabled: false,
        },
        { separator: true },
        {
          icon: <Terminal className="w-4 h-4" />,
          label: "Open Terminal Here",
          action: () => handleAppClick("terminal"),
          disabled: false,
        },
      )
    }

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className={`absolute rounded-xl border shadow-2xl backdrop-blur-2xl p-2 z-50 min-w-[200px] ${
          isDarkMode ? "bg-black/80 border-white/20 text-white" : "bg-white/90 border-black/20 text-slate-700"
        }`}
        style={{ left: contextMenu.x, top: contextMenu.y }}
        onMouseLeave={() => setContextMenu(null)}
      >
        {menuItems.map((item, index) => {
          if ("separator" in item) {
            return <div key={index} className={`my-2 border-t ${isDarkMode ? "border-white/20" : "border-black/20"}`} />
          }

          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                if (!item.disabled) {
                  item.action()
                }
                setContextMenu(null)
              }}
              disabled={item.disabled}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                item.disabled ? "opacity-50 cursor-not-allowed" : isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </motion.button>
          )
        })}
      </motion.div>
    )
  }

  const renderAppContent = (appId: string) => {
    switch (appId) {
      case "calculator":
        return (
          <div className="p-4 bg-gray-900 text-white h-full">
            <div className="bg-black p-4 rounded mb-4 text-right text-2xl font-mono">{calculatorDisplay}</div>
            <div className="grid grid-cols-4 gap-2">
              {["C", "±", "%", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="].map(
                (btn) => (
                  <button
                    key={btn}
                    onClick={() => handleCalculatorInput(btn)}
                    className={`p-3 rounded font-semibold transition-colors ${
                      ["C", "±", "%"].includes(btn)
                        ? "bg-gray-600 hover:bg-gray-500"
                        : ["/", "*", "-", "+", "="].includes(btn)
                          ? "bg-orange-600 hover:bg-orange-500"
                          : "bg-gray-700 hover:bg-gray-600"
                    }`}
                  >
                    {btn}
                  </button>
                ),
              )}
            </div>
          </div>
        )

      case "terminal":
        return (
          <div className="p-4 bg-black text-green-400 font-mono text-sm h-full flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4">
              {terminalHistory.map((line, i) => (
                <div key={i} className="mb-1">
                  {line}
                </div>
              ))}
            </div>
            <div className="flex items-center">
              <span className="mr-2">C:\Users\User&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleTerminalCommand(terminalInput)
                    setTerminalInput("")
                  }
                }}
                className="bg-transparent outline-none flex-1 text-green-400"
                autoFocus
              />
            </div>
          </div>
        )

      case "notepad":
        return (
          <div className="p-4 h-full flex flex-col">
            <div className="mb-4 flex items-center space-x-2">
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">Save</button>
              <button className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700">Open</button>
              <button className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700">New</button>
            </div>
            <textarea
              value={notepadContent}
              onChange={(e) => setNotepadContent(e.target.value)}
              className="flex-1 p-3 border rounded resize-none outline-none font-mono text-sm"
              placeholder="Start typing..."
            />
          </div>
        )

      case "music":
        return (
          <div className="p-6 h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900 text-white">
            <div className="text-6xl mb-4"><Music className="w-16 h-16" /></div>
            <h3 className="text-xl font-semibold mb-2">{currentSong.title}</h3>
            <div className="flex items-center space-x-4 mb-6">
              <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><SkipBack className="w-6 h-6" /></button>
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying)
                  setCurrentSong((prev) => ({
                    ...prev,
                    title: isPlaying ? "Not playing" : "Imagine - John Lennon",
                  }))
                }}
                className="p-4 bg-white/30 rounded-full hover:bg-white/40 transition-colors text-2xl"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"><SkipForward className="w-6 h-6" /></button>
            </div>
            <div className="w-full max-w-md">
              <div className="bg-white/20 rounded-full h-2 mb-2">
                <div className="bg-white rounded-full h-2 w-1/3"></div>
              </div>
              <div className="flex justify-between text-sm opacity-70">
                <span>1:23</span>
                <span>{currentSong.duration}</span>
              </div>
            </div>
          </div>
        )

      case "weather":
        return (
          <div className="p-6 h-full bg-gradient-to-br from-blue-400 to-blue-600 text-white">
            <div className="text-center">
              <div className="text-6xl mb-4"><Cloud className="w-16 h-16" /></div>
              <h2 className="text-3xl font-bold mb-2">22°C</h2>
              <p className="text-xl mb-4">Sunny</p>
              <p className="text-lg opacity-80">New York</p>

              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-1"><Sunrise className="w-8 h-8" /></div>
                  <div className="text-sm">Morning</div>
                  <div className="font-semibold">18°C</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-1"><Sun className="w-8 h-8" /></div>
                  <div className="text-sm">Afternoon</div>
                  <div className="font-semibold">25°C</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <div className="text-2xl mb-1"><Sunset className="w-8 h-8" /></div>
                  <div className="text-sm">Evening</div>
                  <div className="font-semibold">20°C</div>
                </div>
              </div>
            </div>
          </div>
        )

      case "code":
        return (
          <div className="h-full bg-gray-900 text-white flex flex-col">
            <div className="bg-gray-800 p-2 flex items-center space-x-4 text-sm">
              <span className="text-blue-400"><FileText className="w-4 h-4 inline mr-1" /> main.js - Nexus Code</span>
              <button className="text-gray-400 hover:text-white">File</button>
              <button className="text-gray-400 hover:text-white">Edit</button>
              <button className="text-gray-400 hover:text-white">View</button>
            </div>
            <div className="flex-1 p-4">
              <textarea
                value="Welcome to Nexus Code!\n\nThis is a fully functional code editor with save/load capabilities."
                className="w-full h-full bg-transparent outline-none font-mono text-sm resize-none"
                spellCheck={false}
              />
            </div>
          </div>
        )

      case "photos":
        return (
          <div className="p-4 h-full">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">Photo Gallery</h3>
            </div>
            <div className="grid grid-cols-3 gap-4 h-full overflow-y-auto">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white"
                >
                  <ImageIcon className="w-8 h-8" />
                </div>
              ))}
            </div>
          </div>
        )

      case "browser":
        return (
          <div className="h-full flex flex-col">
            <div className="bg-gray-100 dark:bg-gray-800 p-3 flex items-center space-x-2 border-b">
              <div className="flex space-x-1">
                <button className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors"></button>
                <button className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors"></button>
                <button className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors"></button>
              </div>
              <div className="flex items-center space-x-2 flex-1">
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                  onClick={() => window.location.reload()}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <div className="flex-1 bg-white dark:bg-gray-900 rounded px-3 py-1 text-sm border flex items-center">
                  <Lock className="w-3 h-3 text-green-500 mr-2" />
                  <input
                    type="text"
                    value={browserInput || browserUrl}
                    onChange={(e) => setBrowserInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        let url = browserInput
                        if (!url.startsWith("http://") && !url.startsWith("https://")) {
                          url = "https://" + url
                        }
                        setBrowserUrl(url)
                        setBrowserInput("")
                      }
                    }}
                    onFocus={() => setBrowserInput(browserUrl)}
                    onBlur={() => setBrowserInput("")}
                    className="flex-1 bg-transparent outline-none text-gray-600 dark:text-gray-400"
                    placeholder="Enter URL or search..."
                  />
                </div>
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <iframe 
                src="https://www.google.com/webhp?igu=1" 
                width="100%" 
                height="100%"
                style={{ border: 'none' }}
                title="Nexus Browser"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </div>
        )

      case "solitaire":
        return (
          <div className="h-full bg-green-800 p-4 flex flex-col items-center justify-center">
            <div className="text-white text-2xl font-bold mb-4">Solitaire</div>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {Array.from({ length: 7 }, (_, i) => (
                <div
                  key={i}
                  className="w-16 h-20 bg-green-700 border-2 border-white rounded flex items-center justify-center"
                >
                  <div className="text-white text-xs"><Spade className="w-4 h-4" /></div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {Array.from({ length: 4 }, (_, i) => (
                <div
                  key={i}
                  className="w-16 h-20 bg-green-700 border-2 border-dashed border-white rounded flex items-center justify-center"
                >
                  <div className="text-white text-xs opacity-50"><Spade className="w-4 h-4" /></div>
                </div>
              ))}
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">New Game</button>
          </div>
        )

      case "minesweeper":
        return (
          <div className="h-full bg-gray-200 p-4">
            <div className="bg-gray-300 p-2 border-2 border-gray-400 mb-4">
              <div className="flex justify-between items-center mb-2">
                <div className="bg-black text-red-500 px-2 py-1 font-mono">010</div>
                <button className="text-2xl"><Gamepad2 className="w-6 h-6" /></button>
                <div className="bg-black text-red-500 px-2 py-1 font-mono">999</div>
              </div>
            </div>
            <div className="grid grid-cols-9 gap-1 max-w-fit mx-auto">
              {Array.from({ length: 81 }, (_, i) => (
                <button
                  key={i}
                  className="w-6 h-6 bg-gray-400 border-2 border-gray-500 hover:bg-gray-300 text-xs font-bold"
                  onClick={() => {}}
                >
                  {Math.random() > 0.8 ? (Math.random() > 0.5 ? <Bomb className="w-4 h-4" /> : Math.floor(Math.random() * 8) + 1) : ""}
                </button>
              ))}
            </div>
          </div>
        )

      case "snake":
        return (
          <div className="h-full bg-black p-4 flex flex-col items-center justify-center">
            <div className="text-green-500 text-2xl font-bold mb-4">Snake Game</div>
            <div className="bg-gray-900 border-2 border-green-500 p-4 mb-4">
              <div className="grid grid-cols-20 gap-0" style={{ width: "400px", height: "400px" }}>
                {Array.from({ length: 400 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 ${
                      i === 210 || i === 211 || i === 212 ? "bg-green-500" : i === 150 ? "bg-red-500" : "bg-gray-800"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="text-green-500 mb-2">Score: 0</div>
            <div className="text-green-400 text-sm mb-4">Use arrow keys to move</div>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Start Game</button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div
      className={`h-screen w-full relative overflow-hidden transition-all duration-300 ${
        isDarkMode ? "bg-slate-900" : "bg-blue-50"
      }`}
      onContextMenu={(e) => handleRightClick(e)}
      onClick={() => {
        setContextMenu(null)
        setShowStartMenu(false)
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className={`absolute inset-0 ${isDarkMode ? "bg-gradient-to-br from-slate-900 via-blue-900 to-teal-800" : "bg-gradient-to-br from-blue-100 via-cyan-50 to-teal-100"}`}
        />
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${isDarkMode ? "bg-white/5" : "bg-white/20"} backdrop-blur-sm`}
            style={{
              width: Math.random() * 200 + 100,
              height: Math.random() * 200 + 100,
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

      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 grid grid-cols-1 gap-4 z-10">
        {apps.slice(0, 6).map((app) => (
          <motion.div
            key={app.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center cursor-pointer group"
            onClick={() => handleAppClick(app.id)}
            onContextMenu={(e) => handleRightClick(e, app.id)}
          >
            <div
              className={`p-3 rounded-xl ${isDarkMode ? "bg-white/10 group-hover:bg-white/20" : "bg-white/50 group-hover:bg-white/70"} backdrop-blur-sm transition-all duration-200`}
            >
              <div className={app.color}>{app.icon}</div>
            </div>
            <span
              className={`text-xs mt-1 ${isDarkMode ? "text-white" : "text-slate-700"} text-center max-w-16 truncate`}
            >
              {app.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Windows */}
      {openWindows.map((window) => {
        const app = apps.find((a) => a.id === window.id)
        if (!app || window.isMinimized) return null

        return (
          <motion.div
            key={window.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`absolute ${isDarkMode ? "bg-slate-800/95" : "bg-white/95"} backdrop-blur-xl rounded-xl shadow-2xl border ${isDarkMode ? "border-white/20" : "border-black/20"} overflow-hidden`}
            style={{
              left: window.isMaximized ? 0 : `${20 + (window.zIndex % 5) * 30}px`,
              top: window.isMaximized ? 0 : `${20 + (window.zIndex % 5) * 30}px`,
              width: window.isMaximized ? "100%" : "800px",
              height: window.isMaximized ? "calc(100% - 60px)" : "600px",
              zIndex: window.zIndex,
            }}
            onClick={() => focusWindow(window.id)}
          >
            {/* Window Header */}
            <div
              className={`flex items-center justify-between p-3 ${isDarkMode ? "bg-slate-700/50" : "bg-gray-100/50"} border-b ${isDarkMode ? "border-white/20" : "border-black/20"}`}
            >
              <div className="flex items-center space-x-2">
                <div className={app.color}>{app.icon}</div>
                <span className={`font-medium ${isDarkMode ? "text-white" : "text-slate-700"}`}>{app.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => minimizeWindow(window.id)}
                  className={`p-1 rounded hover:${isDarkMode ? "bg-white/20" : "bg-black/20"} transition-colors`}
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => maximizeWindow(window.id)}
                  className={`p-1 rounded hover:${isDarkMode ? "bg-white/20" : "bg-black/20"} transition-colors`}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => closeWindow(window.id)}
                  className="p-1 rounded hover:bg-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            {/* Window Content */}
            <div className="h-full overflow-hidden">{renderAppContent(window.id)}</div>
          </motion.div>
        )
      })}

      {/* Taskbar */}
      <div
        className={`absolute bottom-2 left-1/2 transform -translate-x-1/2 ${isDarkMode ? "bg-black/40" : "bg-white/40"} backdrop-blur-xl rounded-2xl border ${isDarkMode ? "border-white/20" : "border-black/20"} px-3 py-2 z-50`}
      >
        <div className="flex items-center space-x-2">
          {/* Start Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowStartMenu(!showStartMenu)}
            className={`p-2 rounded-xl ${isDarkMode ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-500 hover:bg-blue-600"} transition-colors`}
          >
            <div className="w-6 h-6 grid grid-cols-2 gap-0.5">
              <div className="bg-white rounded-sm"></div>
              <div className="bg-white rounded-sm"></div>
              <div className="bg-white rounded-sm"></div>
              <div className="bg-white rounded-sm"></div>
            </div>
          </motion.button>

          {/* App Icons */}
          {apps.slice(0, 8).map((app) => {
            const isOpen = openWindows.some((w) => w.id === app.id && !w.isMinimized)
            return (
              <motion.button
                key={app.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAppClick(app.id)}
                onContextMenu={(e) => handleTaskbarRightClick(e, app.id)}
                className={`p-2 rounded-xl transition-all duration-200 ${
                  isOpen
                    ? isDarkMode
                      ? "bg-white/20 border border-white/30"
                      : "bg-black/20 border border-black/30"
                    : isDarkMode
                      ? "hover:bg-white/10"
                      : "hover:bg-black/10"
                }`}
              >
                <div className={app.color}>{app.icon}</div>
                {isOpen && (
                  <div
                    className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 ${isDarkMode ? "bg-white" : "bg-black"} rounded-full`}
                  ></div>
                )}
              </motion.button>
            )
          })}

          {/* System Tray */}
          <div className="flex items-center space-x-2 ml-2 pl-2 border-l border-white/20">
            <button
              className={`p-1 rounded ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"} transition-colors`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              className={`p-1 rounded ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"} transition-colors`}
            >
              <Wifi className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-1 rounded ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"} transition-colors`}
            >
              {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <div className={`text-xs ${isDarkMode ? "text-white" : "text-slate-700"} font-medium`}>
              <div>{currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
              <div className="text-xs opacity-70">{currentTime.toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Menu */}
      {showStartMenu && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className={`absolute bottom-16 left-4 ${isDarkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-xl rounded-2xl border ${isDarkMode ? "border-white/20" : "border-black/20"} p-6 z-50 w-96`}
        >
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full p-3 rounded-xl ${isDarkMode ? "bg-white/10 text-white" : "bg-black/10 text-slate-700"} border ${isDarkMode ? "border-white/20" : "border-black/20"} outline-none`}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {apps
              .filter((app) => app.name.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((app) => (
                <motion.button
                  key={app.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    handleAppClick(app.id)
                    setShowStartMenu(false)
                  }}
                  className={`p-4 rounded-xl ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"} transition-colors flex flex-col items-center space-y-2`}
                >
                  <div className={app.color}>{app.icon}</div>
                  <span className={`text-xs ${isDarkMode ? "text-white" : "text-slate-700"} text-center`}>
                    {app.name}
                  </span>
                </motion.button>
              ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/20">
            <button
              onClick={handleLogout}
              className={`w-full p-3 rounded-xl ${isDarkMode ? "bg-red-600 hover:bg-red-700" : "bg-red-500 hover:bg-red-600"} text-white transition-colors`}
            >
              Sign Out
            </button>
          </div>
        </motion.div>
      )}

      {/* Context Menu */}
      {contextMenu && renderContextMenu()}

      {/* Notifications */}
      <div className="absolute top-4 right-4 space-y-2 z-50">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`${isDarkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-xl rounded-xl border ${isDarkMode ? "border-white/20" : "border-black/20"} p-4 max-w-sm`}
          >
            <div className={`font-semibold ${isDarkMode ? "text-white" : "text-slate-700"}`}>{notification.title}</div>
            <div className={`text-sm ${isDarkMode ? "text-white/70" : "text-slate-600"}`}>{notification.message}</div>
          </motion.div>
        ))}
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-8 h-8 border-2 border-white border-t-transparent rounded-full"
          />
        </div>
      )}
    </div>
  )
}
