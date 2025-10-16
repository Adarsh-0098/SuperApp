
import AuthForm from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <AuthForm type="login" />
    </main>
  );
}
