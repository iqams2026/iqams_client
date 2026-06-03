import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-auth-panel text-auth-panel-foreground transition-colors lg:grid-cols-2">
      <section className="flex min-h-[42rem] flex-col justify-between bg-[#17181c] px-8 py-10 text-white sm:px-12 lg:min-h-screen lg:px-14">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#4f35f5] text-3xl font-semibold">
            I
          </div>
          <span className="text-3xl font-bold tracking-normal">IQAMS</span>
        </div>

        <div className="max-w-[43rem]">
          <h1 className="text-4xl font-bold leading-[1.18] tracking-normal sm:text-5xl">
            Institutional Quality Assurance{" "}
            <span className="text-[#6f6cff]">Management</span> System.
          </h1>
          <p className="mt-8 max-w-[42rem] text-xl leading-8 text-[#b8bdcb]">
            A comprehensive platform designed to streamline accreditation
            documentation, track academic benchmarks, and ensure institutional
            excellence.
          </p>
        </div>

        <p className="text-base text-[#8790a3]">
          © 2026 IQAMS Core. All rights reserved.
        </p>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <LoginForm />
      </section>
    </main>
  );
}
