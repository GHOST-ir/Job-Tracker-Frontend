import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Job Tracker",
  description: "Smart Job Tracker Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
