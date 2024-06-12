import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/app/context/AuthContext';
import JobKittLayout from "@/app/components/JobKittLayout";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jobkitt',
  description: 'We make sense of job search',
};

const pagesThatDoNotShareGlobalLayout = ["landing", "signin", "signup"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <JobKittLayout>
            {children}
          </JobKittLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
