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
import Script from "next/script";
import SupportWidget from "@/app/components/shared/GlobalSupportWidget";
import { usePathname } from "next/navigation";
import {ResumeBuilderProvider} from "@/app/context/ResumeBuilderContext"
import {useRouter} from "next/navigation"
import {GlobalProvider} from "@/app/context/GlobalContext"
import Head from 'next/head';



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
  "/auth/verify-authentication",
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
  const path = usePathname();
  const router = useRouter();
  

  const isProtected = protectedPages.includes(path);

  console.log("isProtected: ", isProtected);
  console.log("user: ", user)

  if (!loading && !user && isProtected) {
      router.replace("/auth/sign-in");
    }

  const shouldWrapWithoutLayout =
    pagesThatDoNotShareGlobalLayout.includes(path);


  return (
    <html lang="en">
       <Head>
        {/* Open Graph Metadata */}
        <meta property="og:title" content="Build Your Resume in Minutes with AI" />
        <meta
          property="og:description"
          content="Create a professional, ATS-friendly resume with the help of AI. Stand out in your job search today!"
        />
        <meta property="og:image" content="https://firebasestorage.googleapis.com/v0/b/jobkitt-f2af4.appspot.com/o/jobkit-hd-logo.png?alt=media&token=279f97a7-ba42-46cf-aed5-2606d7cc1b39" />
        <meta property="og:url" content="https://jobkitt.com" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Jobkitt - AI resume builder" />

        {/* Twitter Metadata */}
        <meta name="twitter:card" content="https://firebasestorage.googleapis.com/v0/b/jobkitt-f2af4.appspot.com/o/jobkit-hd-logo.png?alt=media&token=279f97a7-ba42-46cf-aed5-2606d7cc1b39" />
        <meta name="twitter:title" content="Build Your Resume in Minutes with AI" />
        <meta
          name="twitter:description"
          content="Create a professional, ATS-friendly resume with the help of AI. Stand out in your job search today!"
        />
        <meta name="twitter:image" content="https://firebasestorage.googleapis.com/v0/b/jobkitt-f2af4.appspot.com/o/jobkit-hd-logo.png?alt=media&token=279f97a7-ba42-46cf-aed5-2606d7cc1b39" />

        {/* Optional SEO Tags */}
        <title>AI Resume Builder - Create Professional Resumes in Minutes</title>
        <meta
          name="description"
          content="Your AI-powered resume builder to craft professional resumes tailored for job success. Try it now!"
        />
      </Head>
      <body className={figtree.className}>
        <GlobalProvider>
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
        </GlobalProvider>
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
        {/* <SupportWidget /> */}
      </body>
    </html>
  );
}
