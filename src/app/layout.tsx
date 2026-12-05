import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DemoStoreProvider } from "@/context/DemoStoreContext";
import { DemoBannerAndNav } from "@/components/DemoBannerAndNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Claim Ready — Connected Reimbursement Workflow (MVP Demo)",
  description:
    "Two-portal demonstration application showing reimbursement claim initiation, simulated document collection, and rule-based insurer review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 antialiased`}
      >
        <DemoStoreProvider>
          <DemoBannerAndNav />
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            {children}
          </main>
        </DemoStoreProvider>
      </body>
    </html>
  );
}
