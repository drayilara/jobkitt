'use client';

import { Inter } from 'next/font/google';
import { AuthProvider } from '@/app/context/AuthContext';
import JobKittLayout from '@/app/components/JobkittLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './globals.css';
import usePathSegment from '@/app/hooks/usePathSegment';

const inter = Inter({ subsets: ['latin'] });

const pagesThatDoNotShareGlobalLayout = [
  'landing',
  'sign_in',
  'sign_up',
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

          <ToastContainer
            // stacked
            pauseOnHover
            hideProgressBar
            closeButton={false}
            position="bottom-right"
          />

          <ToastContainer
            stacked
            hideProgressBar
            closeButton={false}
            autoClose={false}
            position="top-right"
            containerId="loading_indicator"
          />
        </AuthProvider>
      </body>
    </html>
  );
}
