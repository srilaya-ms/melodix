import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm ">
        <LoginForm />
      </div>
    </div>
  )
}