import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Check, Info } from 'lucide-react'
import { Language } from '../types'

interface LanguageSettingsProps {
  languages: Language[]
  selectedLanguage: string
  onLanguageSelect: (languageCode: string) => void
}

const LanguageSettings: React.FC<LanguageSettingsProps> = ({
  languages,
  selectedLanguage,
  onLanguageSelect
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Language & Localization</h2>
        <Badge variant="outline">
          Current: {languages.find(l => l.code === selectedLanguage)?.name}
        </Badge>
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Select Language</CardTitle>
          <CardDescription>Choose your preferred language for the interface</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {languages.map((language) => (
              <Card 
                key={language.code}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedLanguage === language.code ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => onLanguageSelect(language.code)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{language.flag}</span>
                    <div>
                      <h3 className="font-medium">{language.name}</h3>
                      <p className="text-sm text-gray-500">{language.code.toUpperCase()}</p>
                    </div>
                    {selectedLanguage === language.code && (
                      <Check className="h-5 w-5 text-blue-500 ml-auto" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Regional Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Date Format
              </label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>MM/DD/YYYY (US)</option>
                <option>DD/MM/YYYY (EU)</option>
                <option>YYYY-MM-DD (ISO)</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Time Format
              </label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>12-hour (AM/PM)</option>
                <option>24-hour</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Currency
              </label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
                <option>JPY (¥)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Translation Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Interface Translation</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Help Documentation</span>
                  <span>85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Email Templates</span>
                  <span>92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  <Info className="h-4 w-4 inline mr-1" />
                  Some features may display in English until translation is complete.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default LanguageSettings 