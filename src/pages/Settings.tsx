import { useState } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useTheme } from '@/providers/theme-provider'

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const [checked, setChecked] = useState(theme === 'dark')

  const onToggle = (next: boolean) => {
    setChecked(next)
    setTheme(next ? 'dark' : 'light')
  }

  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Personalize your experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Dark mode</Label>
              <p className="text-sm text-muted-foreground">Toggle the application color theme.</p>
            </div>
            <Switch checked={checked} onChange={onToggle} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
