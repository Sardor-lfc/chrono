'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  Home,
  Activity,
  FolderKanban,
  CheckSquare,
  Users,
  BarChart3,
  MicVocal,
  Building2,
  Trophy,
  Settings,
  Search,
  X,
} from 'lucide-react'

 
const shortcuts = [
  {
    icon: Home,
    label: 'Home',
    href: '/Home',
    shortcut: 'Ctrl+A',
    keywords: ['home', 'dashboard', 'main']
  },
]

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  // filter shortcuts based on search
  const filteredShortcuts = shortcuts.filter(shortcut => {
    const query = searchQuery.toLowerCase()
    return (
      shortcut.label.toLowerCase().includes(query) ||
      shortcut.keywords.some(keyword => keyword.includes(query))
    )
  })

  // open/close palette with ctrl key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      const isInputField = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA'

      // ctrl key alone opens command palette (not when typing in other inputs)
      if (event.key === 'Control' && !isOpen && !isInputField) {
        event.preventDefault()
        setIsOpen(true)
        setSearchQuery('')
        setSelectedIndex(0)
        return
      }

      // when palette is open, handle these keys even in input field
      if (isOpen) {
        // escape closes it
        if (event.key === 'Escape') {
          event.preventDefault()
          setIsOpen(false)
          setSearchQuery('')
          return
        }

        // arrow keys navigation - works even when typing
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          setSelectedIndex(prev =>
            prev < filteredShortcuts.length - 1 ? prev + 1 : 0
          )
          return
        }

        if (event.key === 'ArrowUp') {
          event.preventDefault()
          setSelectedIndex(prev =>
            prev > 0 ? prev - 1 : filteredShortcuts.length - 1
          )
          return
        }

        // enter to navigate - works even when typing
        if (event.key === 'Enter' && filteredShortcuts.length > 0) {
          event.preventDefault()
          handleNavigate(filteredShortcuts[selectedIndex].href)
          return
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredShortcuts, selectedIndex])

  // focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // navigate to page
  const handleNavigate = useCallback((href: string) => {
    router.push(href)
    setIsOpen(false)
    setSearchQuery('')
  }, [router])

  // close when clicking outside
  const handleBackdropClick = () => {
    setIsOpen(false)
    setSearchQuery('')
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-[20vh]"
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for pages or press Ctrl+Key..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setSelectedIndex(0)
            }}
            className="flex-1 outline-none text-lg"
          />
          <button
            onClick={handleBackdropClick}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* results list */}
        <div className="max-h-96 overflow-y-auto">
          {filteredShortcuts.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">
              No shortcuts found
            </div>
          ) : (
            <div className="py-2">
              {filteredShortcuts.map((shortcut, index) => {
                const Icon = shortcut.icon
                const isSelected = index === selectedIndex

                return (
                  <button
                    key={shortcut.href}
                    onClick={() => handleNavigate(shortcut.href)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                      isSelected
                        ? 'bg-blue-50 border-l-2 border-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
                    <span className={`flex-1 text-left ${isSelected ? 'text-blue-900 font-medium' : 'text-gray-900'}`}>
                      {shortcut.label}
                    </span>
                    <kbd className="px-2 py-1 text-xs font-semibold text-gray-600 bg-gray-100 border border-gray-300 rounded">
                      {shortcut.shortcut}
                    </kbd>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* footer hints */}
        <div className="px-4 py-3 border-t bg-gray-50 flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded">↑</kbd>
            <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded">↓</kbd>
            <span>Navigate</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded">Enter</kbd>
            <span>Select</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-gray-300 rounded">Esc</kbd>
            <span>Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}
