import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giriş - ShadcnStore",
  description: "Hesabınıza giriş yapın veya yeni hesap oluşturun",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
