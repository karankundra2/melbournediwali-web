import "./globals.css";
import BottomTabs from "../components/BottomTabs";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0b0616] text-white">
        {/* Full background */}
        <div className="min-h-screen bg-gradient-to-b from-[#1b0f3a] via-[#0b0616] to-black">
          {/* Centered “phone” container for desktop */}
          <div className="mx-auto min-h-screen w-full max-w-md px-4 pb-24 pt-6">
            {children}
            <BottomTabs />
          </div>

          {/* Bottom safe area overlay */}
          <div className="pointer-events-none fixed inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </body>
    </html>
  );
}