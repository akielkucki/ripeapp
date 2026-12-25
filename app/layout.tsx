import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "motion/react";
import { SplashProvider } from "@/components/splash";
import { site } from "@/lib/site";
import "./globals.css";

const fredoka = localFont({
  src: "./fonts/Fredoka-Variable.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Simple meal plans for looking and feeling your best`,
    template: `%s | ${site.name}`,
  },
  description:
    "New to nutrition? Tell us your goal, pick the protein you like and follow a clear meal roadmap for clearer skin, less bloating, more muscle or a leaner body.",
};

export const viewport: Viewport = {
  themeColor: "#f0701a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fredoka.variable} antialiased`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <SplashProvider>{children}</SplashProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
