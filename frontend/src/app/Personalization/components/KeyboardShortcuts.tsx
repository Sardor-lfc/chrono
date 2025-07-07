import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, RotateCcw, Info, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { KeyboardShortcut } from '../types'

interface KeyboardShortcutsProps {
  keyboardShortcuts: KeyboardShortcut[]
}

const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = ({ keyboardShortcuts }) => {
  const renderKeyboardKey = (key: string) => {
    const keyIcons: { [key: string]: React.ReactNode } = {
      'ArrowUp': <ArrowUp className="h-3 w-3" />,
      'ArrowDown': <ArrowDown className="h-3 w-3" />,
      'ArrowLeft': <ArrowLeft className="h-3 w-3" />,
      'ArrowRight': <ArrowRight className="h-3 w-3" />
    }

    const keyLabels: { [key: string]: string } = {
      'Enter': '↵',
      'Space': '␣',
      'Backspace': '⌫',
      'Shift': '⇧',
      'Alt': '⌥'
    }

    return (
      <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
        {keyIcons[key] || keyLabels[key] || key}
      </kbd>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Keyboard Shortcuts</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Shortcuts
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset All
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {['navigation', 'actions', 'editing', 'views'].map((category) => (
          <Card key={category} className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="capitalize">{category} Shortcuts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {keyboardShortcuts
                  .filter(shortcut => shortcut.category === category)
                  .map((shortcut) => (
                    <div key={shortcut.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{shortcut.action}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {shortcut.keys.map((key, index) => (
                            <React.Fragment key={index}>
                              {index > 0 && <span className="text-gray-400">+</span>}
                              {renderKeyboardKey(key)}
                            </React.Fragment>
                          ))}
                        </div>
                        {shortcut.customizable && (
                          <Button variant="outline" size="sm">
                            Customize
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg border-0 bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-500" />
            Keyboard Navigation Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">General Navigation</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Use Tab to move between elements</li>
                <li>• Use Shift+Tab to move backwards</li>
                <li>• Use Enter or Space to activate buttons</li>
                <li>• Use Escape to close dialogs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Advanced Tips</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Hold Ctrl for multiple selections</li>
                <li>• Use arrow keys in lists and menus</li>
                <li>• Type to search in dropdown menus</li>
                <li>• Use F6 to cycle between page sections</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default KeyboardShortcuts 