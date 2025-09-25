import AuthForm from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <main className="h-screen w-full flex items-center justify-center">
      <AuthForm type="login" />
    </main>
  )
}
