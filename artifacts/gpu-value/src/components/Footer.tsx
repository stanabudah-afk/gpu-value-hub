import { Cpu, Github, Twitter, Youtube } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-5 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight font-mono uppercase">GPU<span className="text-primary">Value</span></span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The command center for serious PC builders. Objective, data-driven hardware reviews that cut through the marketing BS.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Github className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Hardware</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">All GPUs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Best Value 1080p</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Best Value 1440p</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Best Value 4K</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">GPU Compare</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Bottleneck Calculator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Power Supply Calculator</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GPUValue. All rights reserved. Not affiliated with NVIDIA, AMD, or Intel.
          </p>
        </div>
      </div>
    </footer>
  );
}
