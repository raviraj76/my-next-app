"use client";
import { useState } from "react";

export default function HRToolsPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [atsResult, setAtsResult] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [loadingAts, setLoadingAts] = useState(false);
  const [loadingMatch, setLoadingMatch] = useState(false);
  const [loadingPdf, setLoadingPdf] = useState(false);

  // ✅ PDF UPLOAD & OCR EXTRACT FIXED
 async function handlePDFUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  setLoadingPdf(true);

  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/pdf-extract", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.text) {
      setResumeText(data.text);
    } else {
      alert("Unable to extract PDF text.");
      console.error("PDF Error:", data);
    }
  } catch (err) {
    console.error("PDF Upload Error:", err);
    alert("PDF extraction failed.");
  }

  setLoadingPdf(false);
}

  // ⭐ ATS CHECK
  async function checkATS() {
    setLoadingAts(true);
    setAtsResult(null);

    const res = await fetch("/api/ats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resumeText }),
    });

    setAtsResult(await res.json());
    setLoadingAts(false);
  }

  // ⭐ JOB MATCH CHECK
  async function checkMatch() {
    setLoadingMatch(true);
    setMatchResult(null);

    const res = await fetch("/api/skill-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobDescription: jobDesc,
        resumeText,
      }),
    });

    setMatchResult(await res.json());
    setLoadingMatch(false);
  }

  return (
    <main className="min-h-screen py-24 px-4 md:px-8 lg:px-12 bg-gradient-to-b from-background via-slate-950/20 to-background">

      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight 
          bg-clip-text text-transparent 
          bg-gradient-to-r from-primary via-fuchsia-500 to-purple-600">
          HR Tools — ATS & Job Match Analyzer
        </h1>

        <p className="text-muted-foreground mt-3 text-lg max-w-2xl mx-auto">
          Upload PDF or paste resume text to analyze ATS score, match %, missing skills & improvements.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl 
          border border-white/10 shadow-[0_0_25px_rgba(139,92,246,0.15)]
          hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] transition-all">

          {/* PDF Upload */}
          <div className="mb-6 text-center">
            <label className="text-white font-semibold text-lg mb-2 block">
              Upload Resume (PDF)
            </label>

            <input
              type="file"
              accept="application/pdf"
              onChange={handlePDFUpload}
              className="block mx-auto w-full sm:w-1/2 cursor-pointer bg-black/40 border border-white/20 
              rounded-lg p-2 text-white"
            />

            <p className="text-muted-foreground text-sm mt-2">
              {loadingPdf ? "Extracting PDF…" : "PDF will auto-convert to text for ATS analysis."}
            </p>
          </div>

          {/* Resume Text */}
          <div className="mb-10">
            <label className="block text-lg font-semibold mb-3 text-white">
              Resume Text (auto-filled from PDF)
            </label>

            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={7}
              className="w-full p-4 rounded-xl bg-black/50 text-white border border-white/10 outline-none
              focus:border-primary/40 focus:ring-2 focus:ring-primary/30 transition"
              placeholder="Paste or upload your resume..."
            />

            <div className="text-center mt-4">
              <button
                onClick={checkATS}
                className="px-6 py-2.5 bg-blue-600 rounded-full text-white 
                text-sm font-semibold hover:bg-blue-700 transition shadow-md"
                disabled={loadingAts}
              >
                {loadingAts ? "Analyzing..." : "Check ATS Score"}
              </button>
            </div>
          </div>

          {/* Job Description */}
          <div className="mb-10">
            <label className="block text-lg font-semibold mb-3 text-white">
              Job Description
            </label>

            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              rows={6}
              className="w-full p-4 rounded-xl bg-black/50 text-white border border-white/10 outline-none
              focus:border-primary/40 focus:ring-2 focus:ring-primary/30 transition"
              placeholder="Paste job description here..."
            />

            <div className="text-center mt-4">
              <button
                onClick={checkMatch}
                className="px-6 py-2.5 bg-green-600 rounded-full text-white 
                text-sm font-semibold hover:bg-green-700 transition shadow-md"
                disabled={loadingMatch}
              >
                {loadingMatch ? "Checking..." : "Check Skill Match"}
              </button>
            </div>
          </div>

          {/* ATS Result */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold mb-3 text-white">ATS Result</h2>
            <pre className="p-4 bg-black/30 text-gray-200 rounded-xl border border-white/10">
              {atsResult ? JSON.stringify(atsResult, null, 2) : "No result yet."}
            </pre>
          </div>

          {/* Skill Match Result */}
          <div>
            <h2 className="text-xl font-semibold mb-3 text-white">Skill Match Result</h2>
            <pre className="p-4 bg-black/30 text-gray-200 rounded-xl border border-white/10">
              {matchResult ? JSON.stringify(matchResult, null, 2) : "No result yet."}
            </pre>
          </div>

        </div>
      </div>
    </main>
  );
}
