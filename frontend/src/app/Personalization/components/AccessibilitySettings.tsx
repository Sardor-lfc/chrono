import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Settings, Type, Contrast, MousePointer } from 'lucide-react'
import { AccessibilityFeature } from '../types'

interface AccessibilitySettingsProps {
  accessibilityFeatures: AccessibilityFeature[]
}

const AccessibilitySettings: React.FC<AccessibilitySettingsProps> = ({ accessibilityFeatures }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Accessibility Features</h2>
        <Button variant="outline" className="gap-2">
          <Settings className="h-4 w-4" />
          Advanced Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accessibilityFeatures.map((feature) => (
          <Card key={feature.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                  feature.enabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                }`}>
                  {feature.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                    <Button
                      variant={feature.enabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        // Toggle feature logic would go here
                      }}
                    >
                      {feature.enabled ? 'Enabled' : 'Enable'}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                  <Badge variant="outline" className="capitalize">
                    {feature.category}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common accessibility adjustments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-16 flex-col gap-2">
              <Type className="h-5 w-5" />
              Increase Text Size
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2">
              <Contrast className="h-5 w-5" />
              High Contrast
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2">
              <MousePointer className="h-5 w-5" />
              Reduce Motion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AccessibilitySettings 