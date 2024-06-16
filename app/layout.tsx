"use client";

import { Figtree } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/app/context/AuthContext";
import { SpinnerProvider } from "@/app/context/SpinnerContext";
import JobKittLayout from "@/app/layouts/JobkittLayout";
import usePathSegment from "@/app/hooks/usePathSegment";
import { Toaster } from "react-hot-toast";
import Spinner from "@/app/components/shared/Spinner";
import { IsClientCtxProvider } from "./context/IsClientContext";

const figtree = Figtree({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  fallback: ["system-ui", "arial"],
});

const pagesThatDoNotShareGlobalLayout = [
  "landing",
  "sign-in",
  "sign-up",
  "verify-authentication",
  "onboarding",
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentPage = usePathSegment(0) || "landing";
  const shouldWrapWithLayout =
    !pagesThatDoNotShareGlobalLayout.includes(currentPage);
  return (
    <html lang="en">
      <body className={figtree.className}>
        <IsClientCtxProvider>
          <AuthProvider>
            <SpinnerProvider>
              {shouldWrapWithLayout ? (
                <JobKittLayout>{children}</JobKittLayout>
              ) : (
                children
              )}
              <Spinner />
            </SpinnerProvider>
          </AuthProvider>
        </IsClientCtxProvider>

        <Toaster position="top-center" />
      </body>
    </html>
  );
}
