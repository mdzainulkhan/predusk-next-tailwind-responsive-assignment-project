import "./globals.css";

export const metadata = {
  title: "Predusk AI | Frontend Assignment",
  description:
    "Responsive corporate landing page for Predusk Technology Pvt. Ltd. built with Next.js and Tailwind CSS."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
