import "./globals.css";

export const metadata = {
  title: "Dwi Pratiwi Aprilya Wahid | IT Developer",
  description:
    "Portfolio of Dwi Pratiwi Aprilya Wahid — IT Developer focused on web application development, backend engineering, and machine learning.",
  openGraph: {
    title: "Dwi Pratiwi Aprilya Wahid | IT Developer",
    description:
      "Software development portfolio showcasing web applications, backend systems, and machine learning projects.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
