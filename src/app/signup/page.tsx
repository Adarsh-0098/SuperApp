import AuthForm from "@/components/auth/auth-form";

export default function SignupPage() {
  return (
    <main className="h-screen w-full flex items-center justify-center">
      <AuthForm type="signup" />
    </main>
  )
}
