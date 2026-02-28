import { GradeSyncApp } from '@/components/GradeSyncApp';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
      <header className="mb-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-graduation-cap"
            >
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.599 9.084a1 1 0 0 0-.019 1.838l8.57 3.903a2 2 0 0 0 1.66 0z" />
              <path d="M6 13v4c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-4" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight font-headline text-foreground">
            Grade<span className="text-primary">Sync</span>
          </h1>
        </div>
        <p className="text-muted-foreground font-medium text-lg">
          Automated Student Performance Tracker
        </p>
      </header>

      <GradeSyncApp />

      <footer className="mt-20 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} GradeSync. Designed for efficient academic tracking.</p>
      </footer>
    </main>
  );
}