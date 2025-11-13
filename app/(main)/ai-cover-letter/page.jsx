import { getCoverLetters } from "@/actions/cover-letter";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverLetterList from "./_components/cover-letter-list";

export default async function CoverLetterPage() {
  const coverLetters = await getCoverLetters();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold gradient-title leading-tight">
            My Cover Letters
          </h1>
          <p className="text-muted-foreground mt-1 text-base md:text-lg">
            Manage your AI-generated cover letters with ease.
          </p>
        </div>

        <Link href="/ai-cover-letter/new">
          <Button className="h-12 px-6 text-base flex items-center gap-2 rounded-xl shadow hover:shadow-lg transition-all">
            <Plus className="h-5 w-5" />
            Create New
          </Button>
        </Link>
      </div>

      {/* Main List Section */}
      <div className="bg-card/50 border border-border rounded-2xl shadow-sm p-6">
        <CoverLetterList coverLetters={coverLetters} />
      </div>
    </div>
  );
}




