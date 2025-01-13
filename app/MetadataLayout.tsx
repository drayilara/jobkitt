// app/MetadataLayout.tsx
export const metadata = {
    title: "AI Resume Builder - Create Professional Resumes in Minutes",
    description:
      "Your AI-powered resume builder to craft professional resumes tailored for job success. Try it now!",
    openGraph: {
      title: "Build Your Resume in Minutes with AI",
      description:
        "Create a professional, ATS-friendly resume with the help of AI. Stand out in your job search today!",
      url: "https://jobkitt.com",
      siteName: "Jobkitt - AI resume builder",
      images: [
        {
          url: "https://firebasestorage.googleapis.com/v0/b/jobkitt-f2af4.appspot.com/o/jobkit-hd-logo.png?alt=media&token=279f97a7-ba42-46cf-aed5-2606d7cc1b39",
          width: 800,
          height: 600,
          alt: "Jobkitt Logo",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Build Your Resume in Minutes with AI",
      description:
        "Create a professional, ATS-friendly resume with the help of AI. Stand out in your job search today!",
      images: [
        "https://firebasestorage.googleapis.com/v0/b/jobkitt-f2af4.appspot.com/o/jobkit-hd-logo.png?alt=media&token=279f97a7-ba42-46cf-aed5-2606d7cc1b39",
      ],
    },
  };
  
  export default function MetadataLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return <>{children}</>;
  }
  