"use client";

import { GraduationCap, Shield, UserCog, Users } from "lucide-react";
import Link from "next/link";
import { getSession, signIn } from "next-auth/react";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";

import { PasswordInput } from "@/components/shared/password-input";

type AccessRole = {
  id: "ADMINISTRATOR" | "IQAC" | "HOD" | "FACULTY";
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const accessRoles: AccessRole[] = [
  {
    id: "ADMINISTRATOR",
    title: "Administrator",
    description: "System settings & user coordination",
    icon: Shield,
  },
  {
    id: "IQAC",
    title: "IQAC",
    description: "Quality assurance & accreditation",
    icon: UserCog,
  },
  {
    id: "HOD",
    title: "HOD",
    description: "Departmental oversight & management",
    icon: Users,
  },
  {
    id: "FACULTY",
    title: "Faculty",
    description: "Academic records & assessment",
    icon: GraduationCap,
  },
];

function getDashboardPath(role?: string) {
  if (role === "IQAC") {
    return "/iqac-dashboard";
  }

  if (role === "HOD") {
    return "/hod-dashboard";
  }

  if (role === "FACULTY") {
    return "/faculty-dashboard";
  }

  return "/dashboard";
}

export function LoginForm() {
  const [selectedRole, setSelectedRole] = useState<AccessRole["id"]>(
    "ADMINISTRATOR",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      role: selectedRole,
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError(result.error);
      return;
    }

    const session = await getSession();

    window.location.href = getDashboardPath(session?.user.role);
  }

  return (
    <form className="w-full max-w-[33rem]" onSubmit={handleSubmit}>
      <div className="text-center">
        <h2 className="text-4xl font-bold tracking-normal text-auth-panel-foreground">
          Sign in
        </h2>
        <p className="mt-4 text-xl text-auth-text-muted">
          Select your role to access the dashboard
        </p>
      </div>

      <div className="mt-9">
        <p className="mb-5 text-xl font-semibold text-auth-panel-foreground">
          Access Role
        </p>

        <div className="space-y-4" role="radiogroup" aria-label="Access role">
          {accessRoles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;

            return (
              <button
                aria-checked={isSelected}
                className={[
                  "flex min-h-24 w-full items-center gap-5 rounded-xl border-2 px-5 text-left transition focus:outline-none focus:ring-2 focus:ring-[#513cff] focus:ring-offset-2",
                  isSelected
                    ? "border-[#513cff] bg-auth-card-selected shadow-[0_0_0_3px_rgba(81,60,255,0.12)]"
                    : "border-border bg-auth-card hover:border-[#c6c6d2] hover:bg-auth-card-hover",
                ].join(" ")}
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                role="radio"
                type="button"
              >
                <span
                  className={[
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
                    isSelected
                      ? "bg-[#513cff] text-white"
                      : "bg-auth-icon-bg text-auth-icon-muted",
                  ].join(" ")}
                >
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-bold text-auth-panel-foreground">
                    {role.title}
                  </span>
                  <span className="mt-2 block text-base text-auth-text-muted">
                    {role.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
            Email
          </span>
          <input
            autoComplete="email"
            className="h-12 w-full rounded-lg border border-border bg-auth-card px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@institution.edu"
            required
            type="email"
            value={email}
          />
        </label>

        <PasswordInput
          autoComplete="current-password"
          className="h-12 w-full rounded-lg border border-border bg-auth-card px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
          label="Password"
          labelClassName="mb-2 block text-base font-semibold text-auth-panel-foreground"
          onChange={(event) => setPassword(event.target.value)}
          required
          value={password}
        />

        <div className="flex justify-end">
          <Link
            className="text-sm font-semibold text-[#513cff] transition hover:text-[#432fe0]"
            href="/forgot-password"
          >
            Forgot password?
          </Link>
        </div>

        {error ? (
          <p className="text-sm font-medium text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        <button
          className="h-12 w-full rounded-lg bg-[#513cff] px-4 text-base font-semibold text-white transition hover:bg-[#432fe0] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </div>
    </form>
  );
}
