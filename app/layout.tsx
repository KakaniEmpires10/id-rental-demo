import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import "./rental.css"
import { RentalProvider } from "@/components/rental-provider"
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})
export const metadata: Metadata = {
  title: "Rental Kendaraan — Prototype Sewa Motor & Mobil",
  description:
    "Prototype rental motor dan mobil dengan pencarian kendaraan, simulasi aplikasi mobile, serta dashboard pengelolaan.",
  icons: { icon: "/images/rental-logo.svg" },
}
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={geist.variable}>
      <body>
        <RentalProvider>{children}</RentalProvider>
      </body>
    </html>
  )
}
