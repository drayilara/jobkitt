"use client";

import { Figtree } from "next/font/google";
import {useEffect} from "react"
import "./globals.css";
import "react-tooltip/dist/react-tooltip.css";
import { SpinnerProvider } from "@/app/context/SpinnerContext";
import JobKittLayout from "@/app/layouts/JobkittLayout";
import { Toaster } from "react-hot-toast";
import Spinner from "@/app/components/shared/Spinner";
import { IsClientCtxProvider } from "./context/IsClientContext";
import { KanbanProvider } from "@/app/context/KanbanContext";
import useUser from "@/app/hooks/useUser";
import useNavigation from "@/app/hooks/useNavigation";
import Script from "next/script";
import SupportWidget from "@/app/components/shared/GlobalSupportWidget";
import { usePathname } from "next/navigation";
import {ResumeBuilderProvider} from "@/app/context/ResumeBuilderContext"

const figtree = Figtree({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  fallback: ["system-ui", "arial"],
});

const pagesThatDoNotShareGlobalLayout = [
  "/",
  "/auth/sign-in",
  "/auth/sign-up",
  "/auth/linkedin-callback",
  "/verify-authentication",
  "/onboarding",
  "/resume-builder/studio",
];

const protectedPages = ["/resume-builder/dashboard", "/resume-builder/studio"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { loading, user } = useUser();
  const navigateTo = useNavigation();
  const path = usePathname();

  const isProtected = protectedPages.includes(path);

  console.log("isProtected: ", isProtected);
  console.log("user: ", user)

  if (!loading && !user && isProtected) {
    navigateTo("/sign-in");
    return;
  }

  const shouldWrapWithoutLayout =
    pagesThatDoNotShareGlobalLayout.includes(path);

  useEffect(() => {
    window.onLinkedInLoad = () => {
      console.log("LinkedIn SDK loaded successfully!");
    };
  }, []);

  return (
    <html lang="en">
      <body className={figtree.className}>
        <IsClientCtxProvider>
          <KanbanProvider>
            <ResumeBuilderProvider>
            {shouldWrapWithoutLayout ? (
              children
            ) : (
              <JobKittLayout>{children}</JobKittLayout>
            )}
            </ResumeBuilderProvider>
          </KanbanProvider>
        </IsClientCtxProvider>
        <Toaster position="top-center" />

        <Script
          id="crisp-chat"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.$crisp = [];
            window.CRISP_WEBSITE_ID = "8bfe06a8-c9a9-4df9-9983-92eef3967da9";
            (function() {
              var d = document;
              var s = d.createElement("script");
              s.src = "https://client.crisp.chat/l.js";
              s.async = 1;
              d.getElementsByTagName("head")[0].appendChild(s);
            })();
          `,
          }}
        />
        <Script
          src="https://cdn.paddle.com/paddle/v2/paddle.js"
          strategy="afterInteractive"
        />
        {/* <SupportWidget /> */}
      </body>
    </html>
  );
}
