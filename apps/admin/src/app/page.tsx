import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight">Next-Nest Starter Kit</h1>
        <p className="text-lg text-muted-foreground">
          A production-ready monorepo with Next.js, Nest.js, ts-rest, and shadcn/ui. End-to-end type
          safety from database to UI.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg">
            <Link href="/login">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="http://localhost:3003/docs" target="_blank" rel="noopener noreferrer">
              API Docs ↗
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
