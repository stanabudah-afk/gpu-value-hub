import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
      <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20"></div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Real-time market analysis
          </div>
          
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
            Find Out If That GPU Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Actually Worth It</span>.
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground md:text-xl leading-relaxed">
            Cut through the marketing noise. We analyze real-world performance against current pricing to give you the objective, no-BS verdict.
          </p>

          <div className="relative mx-auto max-w-2xl group">
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-primary to-blue-600 opacity-25 blur transition duration-1000 group-hover:opacity-50 group-hover:duration-200"></div>
            <div className="relative flex items-center rounded-lg bg-secondary border border-white/10 p-2 shadow-2xl">
              <Search className="ml-3 h-6 w-6 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search a GPU model... e.g. RTX 5080, RX 9070 XT" 
                className="border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-6"
              />
              <button className="rounded bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors hidden sm:block">
                Analyze
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
