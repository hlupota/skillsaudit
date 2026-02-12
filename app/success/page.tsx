import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function Success() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-6">
            <CheckCircle className="h-16 w-16 text-primary" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 font-serif">Submission Successful!</h1>
        <p className="text-gray-600 text-lg">
          Thank you for contributing to the Agricultural Sector Skills Audit. Your input has been securely recorded.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-8 justify-center">
          <Link href="/">
            <Button variant="outline" size="lg">
              Return Home
            </Button>
          </Link>
          <Link href="/questionnaire">
            <Button size="lg">
              Submit Another
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
