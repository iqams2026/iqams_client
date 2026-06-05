"use client";

import { GraduationCap, Shield, UserCog, Users } from "lucide-react";
import { getSession, signIn } from "next-auth/react";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";

type AccessRole = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const accessRoles: AccessRole[] = [
  {
    id: "administrator",
    title: "Administrator",
    description: "System settings & user coordination",
    icon: Shield,
  },
  {
    id: "iqac",
    title: "IQAC",
    description: "Quality assurance & accreditation",
    icon: UserCog,
  },
  {
    id: "hod",
    title: "HOD",
    description: "Departmental oversight & management",
    icon: Users,
  },
  {
    id: "faculty",
    title: "Faculty",
    description: "Academic records & assessment",
    icon: GraduationCap,
  },
];

function getDashboardPath(role?: string) {
  if (role === "IQAC") {
    return "/iqac-dashboard";
  }

  return "/dashboard";
}

export function LoginForm() {
  const [selectedRole, setSelectedRole] = useState("administrator");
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
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError("Invalid email or password");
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

        <label className="block">
          <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
            Password
          </span>
          <input
            autoComplete="current-password"
            className="h-12 w-full rounded-lg border border-border bg-auth-card px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
        </label>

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
