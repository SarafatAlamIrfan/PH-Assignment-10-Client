import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/instrument-sans/700.css";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: {
    default: "StartupForge | Build your startup team",
    template: "%s | StartupForge",
  },
  description:
    "StartupForge connects startup founders with developers, designers and marketers who want to build something new.",
};

// set the saved theme before the page paints (no flash)
const themeScript = `
try {
  var t = localStorage.getItem("sf-theme");
  if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "forge-dark" : "forge";
  document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="forge" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-base-200 text-base-content">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: { borderRadius: "12px", fontSize: "14px" },
          }}
        />
      </body>
    </html>
  );
}
