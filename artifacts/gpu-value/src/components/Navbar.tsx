import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Cpu } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary/20 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Cpu className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight font-mono uppercase">GPU<span className="text-primary">Value</span></span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground transition-colors hover:text-primary">Home</Link>
          <Link href="/gpus" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">GPUs</Link>
          <Link href="/compare" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Compare</Link>
          <Link href="/about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">About</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="default" className="font-semibold tracking-wide">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
