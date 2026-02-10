export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center">
        <h1 className="mb-4 text-5xl font-bold text-primary">
          NutriVision
        </h1>
        <p className="mb-8 text-xl text-muted-foreground">
          AI-Powered Nutrition Tracking
        </p>
        
        <div className="rounded-lg border border-border bg-card p-8">
          <h2 className="mb-4 text-2xl font-semibold">🚧 MVP Development Phase</h2>
          <p className="mb-6 text-muted-foreground">
            Welcome to NutriVision. The application is currently under active development.
          </p>
          
          <div className="space-y-4 text-left">
            <div>
              <h3 className="mb-2 font-semibold text-primary">✅ Completed</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                <li>Project architecture and database schema</li>
                <li>TypeScript type system with strict mode</li>
                <li>Prisma ORM setup</li>
                <li>Next.js 15 App Router configuration</li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-2 font-semibold text-amber-500">🔄 In Progress</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                <li>Authentication system (NextAuth.js)</li>
                <li>Meal capture and upload functionality</li>
                <li>AI integration layer</li>
                <li>Core UI components</li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-2 font-semibold text-muted-foreground">📋 Next Steps</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                <li>Dashboard and analytics views</li>
                <li>Social feed implementation</li>
                <li>PWA offline capabilities</li>
                <li>AI report generation</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 rounded-md bg-primary/10 p-4">
            <p className="text-sm">
              <strong>Development Info:</strong> This is a production-grade MVP built with 
              Spec Driven Development, following clean architecture principles.
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex gap-4 justify-center">
          <a 
            href="/api/auth/signin" 
            className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Sign In (Coming Soon)
          </a>
          <a 
            href="https://github.com" 
            className="rounded-md border border-border px-6 py-3 font-semibold transition hover:bg-accent"
          >
            Documentation
          </a>
        </div>
      </div>
    </div>
  )
}
