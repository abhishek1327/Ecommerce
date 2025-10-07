import LoginForm from "../../components/LoginForm";
import BackgroundCarousel from "../../components/BackgroundCarousel";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-8">
      <BackgroundCarousel />

      <div className="w-full max-w-md relative z-10">
        <div className="backdrop-blur-sm bg-white/60 dark:bg-black/60 rounded-lg shadow-lg p-6">
          <header className="mb-4 text-center">
            <Image src="/next.svg" alt="Next.js" width={120} height={26} className="dark:invert mx-auto" />
            <h1 className="mt-3 text-2xl font-semibold">Sign in to your account</h1>
            <p className="text-sm text-muted-foreground">Enter your credentials to continue.</p>
          </header>

          <main>
            <LoginForm />
          </main>
        </div>
      </div>
    </div>
  );
}
