import "./globals.css";
import { Footer } from "@shared/ui/Footer";

export const metadata = {
  title: "Next Holidays Challenge",
  description: "Desafio técnico de Lucas Barros",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        <main className="w-full p-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
