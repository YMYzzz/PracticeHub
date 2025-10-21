import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function About() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>About PracticeHub</CardTitle>
          <CardDescription>Project scaffold and conventions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
          <p>
            This project is bootstrapped with Vite, React, TypeScript, Tailwind CSS, ESLint, Prettier,
            and a small set of shadcn-inspired UI primitives.
          </p>
          <p>
            It includes a theme provider with system preference support, path aliases via @, a base
            folder layout, and basic routing.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
