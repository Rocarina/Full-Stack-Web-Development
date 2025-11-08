import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Simple Blog System',
  description: 'A blog built with Next.js and MongoDB',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-800 text-white text-center py-6 mt-12">
          <p>© 2025 Simple Blog System. Built with Next.js & MongoDB</p>
        </footer>
      </body>
    </html>
  );
}