import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/instrument-sans/700.css";
import "./globals.css";

export const metadata = {
  title: {
    default: "StartupForge | Build your startup team",
    template: "%s | StartupForge",
  },
  description:
    "StartupForge connects startup founders with developers, designers and marketers who want to build something new.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="forge">
      <body className="min-h-screen bg-base-200 text-base-content">
        {children}
      </body>
    </html>
  );
}
