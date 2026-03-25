import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwitchAI - Always the right AI",
  description: "Unified AI chat platform with smart model routing. Access GPT, Gemini, Claude, and more from one interface.",
  keywords: ["AI", "ChatGPT", "Claude", "Gemini", "LLM", "chat", "artificial intelligence"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        {children}
      </body>
    </html>
  );
}
