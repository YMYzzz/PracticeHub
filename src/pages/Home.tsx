import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Home() {
  return (
    <div className="container py-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Welcome</CardTitle>
            <CardDescription>Vite + React + TypeScript + Tailwind + shadcn/ui</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              This is your fresh project foundation. Explore the folder structure, components, and
              theming.
            </p>
            <div className="grid gap-2">
              <Label htmlFor="demo">Try an input</Label>
              <Input id="demo" placeholder="Type here..." />
            </div>
            <div className="flex gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>Recommended next steps</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <ul className="list-disc pl-6">
              <li>Update README with your project goals.</li>
              <li>Create new pages and components under src/pages and src/components.</li>
              <li>Customize theme tokens in src/index.css.</li>
              <li>Wire APIs under src/lib.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
