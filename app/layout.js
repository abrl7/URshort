
import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata = {
  title: "URL--Shortener",
  description: "This is a app that shortens a URL",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={` h-full antialiased bg-purple-50`}
    >
      <body className="min-h-full flex flex-col">
        <NavBar/>
        {children}
        </body>
    </html>
  );
}
