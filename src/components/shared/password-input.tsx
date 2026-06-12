"use client";

import { Eye, EyeOff } from "lucide-react";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  useId,
  useState,
} from "react";

type PasswordInputProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  error?: string;
  errorClassName?: string;
  label: string;
  labelClassName?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      className,
      error,
      errorClassName = "mt-1 block text-sm font-medium text-red-600",
      id,
      label,
      labelClassName = "mb-2 block text-sm font-semibold text-[#344054]",
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const VisibilityIcon = isPasswordVisible ? EyeOff : Eye;

    return (
      <div className="block">
        <label className={labelClassName} htmlFor={inputId}>
          {label}
        </label>
        <div className="relative">
          <input
            {...props}
            className={[className, "pr-11"].filter(Boolean).join(" ")}
            id={inputId}
            ref={ref}
            type={isPasswordVisible ? "text" : "password"}
          />
          <button
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            aria-pressed={isPasswordVisible}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-[#667085] transition hover:text-[#344054] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-current"
            onClick={() => setIsPasswordVisible((current) => !current)}
            title={isPasswordVisible ? "Hide password" : "Show password"}
            type="button"
          >
            <VisibilityIcon aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        {error ? <span className={errorClassName}>{error}</span> : null}
      </div>
    );
  },
);
