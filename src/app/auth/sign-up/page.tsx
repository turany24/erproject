import { Logo } from "@/components/logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6 text-center">
        <Link href="/" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-md">
            <Logo size={24} />
          </div>
          ShadcnStore
        </Link>
        <p className="text-muted-foreground">Kayıt özelliği şu an kapalı. Giriş yapmak için:</p>
        <Button asChild>
          <Link href="/auth/sign-in">Giriş sayfasına git</Link>
        </Button>
      </div>
    </div>
  );
}
