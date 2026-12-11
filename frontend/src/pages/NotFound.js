import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-6 noise" data-testid="not-found-page">
      <div className="max-w-lg w-full">
        <div className="rounded-2xl glass-strong overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-neon/15 bg-ink/70">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 font-mono text-xs text-mist/70">~/portfolio — bash</span>
          </div>
          <div className="p-8 font-mono text-sm">
            <p className="text-mist">$ curl <span className="text-neon">this-page</span></p>
            <p className="text-mint mt-4 text-2xl font-semibold tracking-tight">404 — ROUTE NOT FOUND</p>
            <p className="text-mist mt-3 leading-relaxed">
              error: the path you requested does not exist in this environment.<br />
              suggestion: trigger a rollback to the homepage.
            </p>
            <p className="text-mist mt-4">$ <span className="animate-blink">▊</span></p>
          </div>
        </div>
        <Link
          to="/"
          data-testid="not-found-home-link"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl animated-gradient text-ink font-bold text-sm"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
