import Link from "next/link";
import { Sprout, Home } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-auto py-4 items-center">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 w-full">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="bg-primary p-2 rounded-lg">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-primary">AgriSkills</span>
            </Link>
            
            <div className="hidden md:block w-px h-10 bg-gray-200"></div>

            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors font-medium">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-xs md:text-sm font-medium text-gray-600 w-full justify-end md:justify-start">
               <div className="flex items-center gap-2">
                  <span className="bg-primary/10 w-2 h-2 rounded-full shrink-0"></span>
                  Ministry of Lands, Agriculture, Fisheries, Water and Rural Development
               </div>
               <div className="flex items-center gap-2">
                  <span className="bg-primary/10 w-2 h-2 rounded-full shrink-0"></span>
                  Ministry of Skills Audit and Development
               </div>
               <div className="flex items-center gap-2">
                  <span className="bg-primary/10 w-2 h-2 rounded-full shrink-0"></span>
                  ZimStats
               </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
