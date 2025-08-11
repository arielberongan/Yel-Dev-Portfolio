import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Particles from "@/components/Particles";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center text-center h-full">
      <Particles
        className="absolute inset-0 -z-10"
        particleCount={200}
        particleColors={["#a0a0a0", "#c0c0c0"]}
        speed={0.1}
        particleBaseSize={1}
      />
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground font-headline">
          Welcome to Yel<span className="text-accent">dev</span> Portfolio
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
        A passionate BSIT Graduate & Web Developer transforming ideas into beautiful, functional web applications.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/portfolio">
              Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              Get in Touch
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
