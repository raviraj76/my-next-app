"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateCoverLetter } from "@/actions/cover-letter";
import useFetch from "@/hooks/use-fetch";
import { coverLetterSchema } from "@/app/lib/schema";
import { useRouter } from "next/navigation";

export default function CoverLetterGenerator() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(coverLetterSchema),
  });

  const {
    loading: generating,
    fn: generateLetterFn,
    data: generatedLetter,
  } = useFetch(generateCoverLetter);

  // Redirect when letter is created
  useEffect(() => {
    if (generatedLetter) {
      toast.success("Cover letter generated successfully!");
      router.push(`/ai-cover-letter/${generatedLetter.id}`);
      reset();
    }
  }, [generatedLetter]);

  const onSubmit = async (data) => {
    try {
      await generateLetterFn(data);
    } catch (error) {
      toast.error(error.message || "Failed to generate cover letter");
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg border border-border/60 rounded-2xl backdrop-blur bg-card/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-3xl font-bold">Job Details</CardTitle>
          <CardDescription className="text-base">
            Provide details about the position to generate a tailored cover letter.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* ✅ Row 1: Company Name + Job Title */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="font-medium text-lg">
                  Company Name
                </Label>
                <Input
                  id="companyName"
                  placeholder="ex: Google, Microsoft, Infosys"
                  className="h-12 rounded-xl"
                  {...register("companyName")}
                />
                {errors.companyName && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.companyName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobTitle" className="font-medium text-lg">
                  Job Title
                </Label>
                <Input
                  id="jobTitle"
                  placeholder="ex: Frontend Developer, Software Engineer"
                  className="h-12 rounded-xl"
                  {...register("jobTitle")}
                />
                {errors.jobTitle && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.jobTitle.message}
                  </p>
                )}
              </div>
            </div>

            {/* ✅ Row 2: Job Description */}
            <div className="space-y-2">
              <Label htmlFor="jobDescription" className="font-medium text-lg">
                Job Description
              </Label>
              <Textarea
                id="jobDescription"
                placeholder="Paste the job description here (Required)"
                className="h-40 rounded-xl resize-none"
                {...register("jobDescription")}
              />
              {errors.jobDescription && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.jobDescription.message}
                </p>
              )}
            </div>

            {/* ✅ Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={generating}
                className="h-12 px-8 text-lg rounded-xl shadow-md hover:shadow-xl transition-all"
              >
                {generating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Cover Letter"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}




