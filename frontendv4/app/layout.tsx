// app/layout.tsx
'use client';
import { BrowserRouter as Router } from 'react-router-dom';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Router>
          {children}
        </Router>
      </body>
    </html>
  );
}