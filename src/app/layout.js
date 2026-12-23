import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramTracker from '../components/TelegramTracker';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://digitalallght.com/"),
  verification: {
  google: "ZVxknKzLE0r7XA1U3HmYjlZo4cjUsczwF69VKbQNBUo",
},

  title: "Cummins Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "Cummins Alight Worklife sign in — manage Cummins Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

  icons: {
    icon: "/workk copy.svg",
    shortcut: "/workk copy.svg",
    apple: "/workk copy.svg",
  },

  keywords: [
    "cummins",
    "cummins center",
    "benefits portal",
    "employee portal",
    "cat ",
    "digital alight",
  ],

  authors: [{ name: "Your Benefits Resource - - Greeting Page" }],
  creator: "Your Benefits Resource - - Greeting Page",
  publisher: "Your Benefits Resource - - Greeting Page",
  applicationName: "Your Benefits Resource - - Greeting Page",
  category: "business",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
   title: "Cummins Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "Cummins Alight Worklife sign in — manage Cummins Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

    url: "https://digitalallght.com/",
    siteName: "Your Benefits Resource - - Greeting Page",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/workk copy.svg",
        width: 1200,
        height: 630,
        alt: "Your Benefits Resource - - Greeting Page",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Cummins Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "Cummins Alight Worklife sign in — manage Cummins Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

    images: ["/workk copy.svg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TelegramTracker/>
        {children}</body>
    </html>
  );
}
