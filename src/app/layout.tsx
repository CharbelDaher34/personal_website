import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/lib/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

const me = portfolio.personalInfo;

// Pages with nothing to show stay out of the menu.
const navItems = [
  { name: "Home", href: "/", show: true },
  { name: "About", href: "/about", show: true },
  { name: "Experience", href: "/experience", show: portfolio.experience.length > 0 },
  { name: "Education", href: "/education", show: portfolio.education.length > 0 },
  { name: "Projects", href: "/projects", show: portfolio.projects.length > 0 },
  { name: "Certifications", href: "/certifications", show: portfolio.certifications.length > 0 },
  { name: "Contact", href: "/contact", show: true },
].filter((item) => item.show);

export const metadata: Metadata = {
  title: `${me.name} - ${me.role}`,
  description: me.seo_description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth w-full" suppressHydrationWarning>
      <body className={`${inter.className} w-full`} suppressHydrationWarning>
        <div className="relative flex min-h-screen flex-col w-full">
          <Navbar name={me.name.split(" ")[0]} items={navItems} />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
