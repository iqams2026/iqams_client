"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { Loader2, Plus, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { useCreateCourse } from "../hooks/use-create-course";
import { createCourseSchema } from "../schemas/course.schema";
import type { CreateCourseFormData } from "../schemas/course.schema";
import type { CourseFacultyOption } from "../types/course";

type ApiErrorResponse = {
  message?: string;
};

type CourseFormProps = {
  facultyOptions: CourseFacultyOption[];
  isOptionsLoading: boolean;
};

export function CourseForm({
  facultyOptions,
  isOptionsLoading,
}: CourseFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const createCourse = useCreateCourse();
  const createCourseError =
    createCourse.error instanceof AxiosError
      ? (createCourse.error.response?.data as ApiErrorResponse | undefined)
          ?.message
      : undefined;
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateCourseFormData>({
    defaultValues: {
      courseCode: "",
      courseTitle: "",
      credits: 3,
      facultyId: "",
    },
    resolver: zodResolver(createCourseSchema),
  });

  const onSubmit = handleSubmit((values) => {
    createCourse.mutate(
      {
        courseCode: values.courseCode,
        courseTitle: values.courseTitle,
        credits: values.credits,
        facultyId: values.facultyId || null,
      },
      {
        onSuccess: () => {
          reset();
          setIsOpen(false);
        },
      },
    );
  });

  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">Courses</h2>
          <p className="text-sm text-[#667085]">
            Add course records before assigning faculty ownership.
          </p>
        </div>
        <button
          className="inline-flex h-10 w-fit items-center gap-2 rounded-md bg-[#7c2d12] px-4 text-sm font-bold text-white transition hover:bg-[#9a3412]"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {isOpen ? "Close" : "Add Course"}
        </button>
      </div>

      {isOpen ? (
        <form
          className="grid gap-4 border-t border-[#e4eaf0] p-5 lg:grid-cols-2"
          onSubmit={onSubmit}
        >
          <label className="block">
            <span className="text-sm font-semibold text-[#344054]">
              Course Code
            </span>
            <input
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] px-3 text-sm outline-none transition focus:border-[#7c2d12]"
              placeholder="CSE301"
              type="text"
              {...register("courseCode")}
            />
            {errors.courseCode ? (
              <p className="mt-1 text-xs font-semibold text-[#b42318]">
                {errors.courseCode.message}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#344054]">
              Course Title
            </span>
            <input
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] px-3 text-sm outline-none transition focus:border-[#7c2d12]"
              placeholder="Data Structures"
              type="text"
              {...register("courseTitle")}
            />
            {errors.courseTitle ? (
              <p className="mt-1 text-xs font-semibold text-[#b42318]">
                {errors.courseTitle.message}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#344054]">
              Credits
            </span>
            <input
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] px-3 text-sm outline-none transition focus:border-[#7c2d12]"
              min="0.5"
              step="0.5"
              type="number"
              {...register("credits", { valueAsNumber: true })}
            />
            {errors.credits ? (
              <p className="mt-1 text-xs font-semibold text-[#b42318]">
                {errors.credits.message}
              </p>
            ) : null}
          </label>

          <label className="block lg:col-span-2">
            <span className="text-sm font-semibold text-[#344054]">
              Faculty
            </span>
            <select
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#7c2d12]"
              disabled={isOptionsLoading || createCourse.isPending}
              {...register("facultyId")}
            >
              <option value="">Assign later</option>
              {facultyOptions.map((faculty) => (
                <option key={faculty.id} value={faculty.id}>
                  {faculty.fullName}
                </option>
              ))}
            </select>
          </label>

          {createCourse.isError ? (
            <p className="text-sm font-semibold text-[#b42318] lg:col-span-2">
              {createCourseError ??
                "Unable to add this course. Check the course code and try again."}
            </p>
          ) : null}

          <div className="flex justify-end lg:col-span-2">
            <button
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#7c2d12] px-4 text-sm font-bold text-white transition hover:bg-[#9a3412] disabled:cursor-not-allowed disabled:bg-[#d8e0ea] disabled:text-[#667085]"
              disabled={createCourse.isPending}
              type="submit"
            >
              {createCourse.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              Save Course
            </button>
          </div>
        </form>
      ) : null}
    </section>
  );
}
