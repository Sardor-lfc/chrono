import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// keyboard shortcuts for navigation
export function useKeyboardNavigation() {
  const router = useRouter()

  useEffect(() => {
    // handle keyboard shortcuts
    const handleKeyPress = (event: KeyboardEvent) => {
      // check if user is typing in input field
      const target = event.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return // dont trigger shortcuts when typing
      }

      // check if ctrl or cmd is pressed
      if (!event.ctrlKey && !event.metaKey) {
        return
      }

      // map of keyboard shortcuts to routes
      // right now only ctrl+a for learning
      const shortcuts: { [key: string]: string } = {
        'a': '/Home',
      }

      const key = event.key.toLowerCase()
      if (shortcuts[key]) {
        event.preventDefault()
        router.push(shortcuts[key])
      }
    }

    // add event listener
    window.addEventListener('keydown', handleKeyPress)

    // cleanup when component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [router])
}
