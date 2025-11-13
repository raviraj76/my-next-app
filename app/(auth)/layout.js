"use client";
import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-background">
      {children}
    </div>
  );
};

export default AuthLayout;




