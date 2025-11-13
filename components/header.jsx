"use client"; // Required for Clerk components

import React from "react";
import Link from "next/link";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import {
  FileText,
  GraduationCap,
  PenBox,
  StarIcon,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "./ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="flex justify-between items-center px-6 py-3">
        {/* Left Side: Logo + Title */}
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Sensai Logo"
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </a>
          <h1 className="text-white font-bold text-lg sm:text-xl tracking-wide">
            AI Career Coach
          </h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Dashboard Button - Only When Signed In */}
          <SignedIn>
            <Link href="/dashboard">
              <Button className="flex items-center gap-2 bg-gradient-to-r from-[#6c47ff] to-[#9b6aff] text-white font-medium rounded-full text-sm h-10 px-4 shadow-md hover:shadow-[#9b6aff]/50 transition-all duration-300 hover:-translate-y-[2px]">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:block">Industry Insights</span>
              </Button>
            </Link>

            {/* Growth Tools Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="flex items-center gap-2 bg-gradient-to-r from-[#6c47ff] to-[#9b6aff] text-white font-medium rounded-full text-sm h-10 px-5 shadow-md hover:shadow-[#9b6aff]/50 hover:-translate-y-[2px] transition-all duration-300">
                  <StarIcon className="h-4 w-4" />
                  <span className="hidden md:block">Growth Tools</span>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-48 bg-background text-white rounded-lg shadow-lg p-1">
                <DropdownMenuItem>
                  <Link href="/resume" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>Build Resume</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/ai-cover-letter" className="flex items-center gap-2">
                    <PenBox className="h-4 w-4" />
                    <span>Cover Letter</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/interview" className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    <span>Interview Prep</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>

          {/* Sign In / Sign Up Buttons When Logged Out */}
          <SignedOut>
            <SignInButton>
              <button className="bg-transparent border border-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-11 px-4 sm:px-5 hover:bg-[#6c47ff]/20 transition duration-300 shadow-sm hover:shadow-[#6c47ff]/40">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton>
              <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-11 px-4 sm:px-5 hover:bg-[#7b59ff] transition duration-300 shadow-md hover:shadow-[#a77fff]/60">
                Sign Up
              </button>
            </SignUpButton>
          </SignedOut>

          {/* User Profile Button */}
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                  userButtonPopoverCard: "shadow-xl",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
              afterSignOutUrl="/"
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;




