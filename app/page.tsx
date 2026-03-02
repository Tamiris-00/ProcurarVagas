
import ImageTabs from "@/components/image-tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react"
import Link from "next/link";

export default function Home() {
 

  return (
    <div className="flex min-h-screen flex-col bg-white items-center justify-between p-24">
      <main className="flex w-full flex-1 flex-col items-center justify-center text-center">
        <section className="container mx-auto px-4 py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-bold text-black mb-6 text-6xl font-bold">A better way to track job applications</h1>
            <p className="text-muted-foreground mb-10 text-xl">Organize your job search and stay on top of your applications with our intuitive job application tracker.</p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="h12 px8 text-lg font-medium">  Start for free<ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
              <p className="text-sm text-muted-foreground">Free forever. No credit card required</p>
            </div>
          </div>
        </section>
        {/* Hero Images section*/}
       <ImageTabs />

      </main>
    </div>
  );
}
