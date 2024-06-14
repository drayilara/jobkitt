'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/app/context/AuthContext';
import JobKittLayout from '@/app/components/JobkittLayout';
import usePathSegment from '@/app/hooks/use_path_segment';

const inter = Inter({ subsets: ['latin'] });

const pagesThatDoNotShareGlobalLayout = [
  'landing',
  'sign_in',
  'sign_up',
  'verify_authentication',
  'sign_out',
  'onboarding',
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentPage = usePathSegment(0);
  const shouldWrapWithLayout =
    !pagesThatDoNotShareGlobalLayout.includes(currentPage);
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {shouldWrapWithLayout ? (
            <JobKittLayout>{children}</JobKittLayout>
          ) : (
            children
          )}
        </AuthProvider>
      </body>
    </html>
  );
}
