import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/app/context/AuthContext';
import JobKittLayout from '@/app/components/JobkittLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jobkitt',
  description: 'We make sense of job search',
};

const pagesThatDoNotShareGlobalLayout = ['landing', 'signin', 'signup'];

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
          </JobKittLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
