import './globals.css';

export const metadata = {
  title: 'HMS - Super Admin Portal',
  description: 'Hotel Management System - Super Admin Portal',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
