import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Users, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center py-32 px-4 bg-primary relative overflow-hidden">
        
        <div className="relative z-10 max-w-5xl space-y-12 text-center">
          
          <h1 className="text-6xl sm:text-8xl font-bold text-white font-serif tracking-tight leading-tight drop-shadow-2xl">
            National Agricultural <br />
            <span className="text-green-300">Skills Audit</span>
          </h1>
          
          <p className="text-2xl sm:text-3xl text-green-50 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-light">
            A joint national initiative to build a resilient, skill-ready agricultural sector.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center pt-12">
            <Link href="/questionnaire">
              <Button size="lg" className="text-xl px-12 h-20 rounded-full shadow-2xl bg-white text-green-900 hover:bg-green-50 hover:text-green-950 transition-all font-bold border-4 border-transparent hover:border-green-200 hover:scale-105 transform duration-200">
                Start Assessment <ArrowRight className="ml-3 h-8 w-8" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="text-xl px-12 h-20 rounded-full border-2 border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md shadow-xl hover:scale-105 transform duration-200">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative pattern overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4 text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Comprehensive Mapping</h3>
              <p className="text-gray-600">
                Documenting skills across all directorates to understand our current workforce capabilities.
              </p>
            </div>
            <div className="space-y-4 text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="mx-auto w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-secondary-foreground">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Gap Analysis</h3>
              <p className="text-gray-600">
                Identifying critical shortages in technical and digital skills to inform training programs.
              </p>
            </div>
            <div className="space-y-4 text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="mx-auto w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-accent-foreground">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Future Readiness</h3>
              <p className="text-gray-600">
                Preparing for climate change and technological advancements with targeted development.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
