import type { Metadata } from 'next';

import './globals.css';
import { Toaster } from 'sonner';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL('https://compliancetracker-app.com'),
  title: 'Compliance Tracker',
  description: 'Track business compliance requirements, organise evidence, assign responsibility, manage corrective actions and monitor deadlines with ComplianceTracker.',
  applicationName: 'ComplianceTracker',
  keywords: ['compliance tracker', 'compliance tracking software', 'business compliance tracker', 'compliance register', 'compliance evidence management', 'compliance action tracking'],
  openGraph: {
    type: 'website',
    siteName: 'ComplianceTracker',
    locale: 'en_GB',
  },
  twitter: { card: 'summary' },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zq93tdoepo");`}
        </Script>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}

