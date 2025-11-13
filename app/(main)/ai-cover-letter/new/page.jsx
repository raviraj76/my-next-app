import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverLetterGenerator from "../_components/cover-letter-generator";

export default function NewCoverLetterPage() {
  return (
    <div className="container mx-auto py-10 space-y-10">
      {/* Back Button */}
      <div>
        <Link href="/ai-cover-letter">
          <Button
            variant="ghost"
            className="gap-2 pl-0 text-primary hover:text-primary hover:bg-primary/10 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cover Letters
          </Button>
        </Link>
      </div>

      {/* Header Section */}
      <div className="space-y-3">
        <h1 className="text-4xl md:text-6xl font-extrabold gradient-title leading-tight">
          Create Cover Letter
        </h1>

        <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
          Generate a highly personalized, ATS-friendly cover letter tailored to
          your job, skills, and experience — powered by AI.
        </p>
      </div>

      {/* Main Generator Section */}
      <div className="bg-card/50 border border-border shadow-lg rounded-2xl p-6 md:p-10">
        <CoverLetterGenerator />
      </div>
    </div>
  );
}




