import { Geist, Geist_Mono, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const lato = Lato({
  variable: "--font-lato",
  weight: ['300', '400', '700', '900'], 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
 title: "Doddabetta Ooty | Doddabetta Peak Timing | Doddabetta Peak Ooty",
  description: "Doddabetta situated in Ooty. It is the highest mountain in Nilgiri ranges. Dodabetta Peak gives a view of an entire city. Visit peak from morning to evening",
   alternates: {
    canonical: "https://doddabetta.com/"
  },
   icons: {
    icon: [
      { url: '/doddabetta-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/doddabetta-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/doddabetta-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lato.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
