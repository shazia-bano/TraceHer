"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#ffffff",
          color: "#111827",
          borderRadius: "12px",
          padding: "16px",
          fontWeight: "600",
          border: "1px solid #f3f4f6",
        },
      }}
    />
  );
}