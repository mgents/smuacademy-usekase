import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen items-center justify-center pt-16">
        <div className="text-center px-4">
          <p className="text-sm font-medium text-gold-500">404</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-navy-500">
            Page Not Found
          </h1>
          <p className="mt-4 text-slate-500">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8">
            <Link href="/">
              <Button>Back to Courses</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
