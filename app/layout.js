
import "./globals.css";
import SmoothScroll from "../components/smoothScroll/Smoothscroll"
import Reactprovider from "../components/Provider/Reactprovider";
import { Toaster } from "sonner";
import { Header } from "../components/HomePage/Header";
export const metadata = {
   title: "Just Vent Out — Feelings, Finally Written",
  description: "A warm community space for honest expression. Read stories, write your own, and find people who feel like you do.",
icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
     
    ><SmoothScroll></SmoothScroll>

      <body className="min-h-full flex flex-col">
            <Header/>
     <Reactprovider >
        {children}
<Toaster position="top-right" richColors />
     </Reactprovider>

      
        </body>
    </html>
  );
}
