"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Check,
  FileText,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useAcademicYears } from "@/features/academic-years/hooks/use-academic-years";
import { useMyCourses } from "@/features/courses/hooks/use-my-courses";

import { useCourseFile } from "../hooks/use-course-file";
import {
  useCreateCourseOutcome,
  useDeleteCourseOutcome,
  useUpdateCourseOutcome,
} from "../hooks/use-course-outcome-mutations";
import { useCourseOutcomes } from "../hooks/use-course-outcomes";
import { useSaveCourseFile } from "../hooks/use-save-course-file";
import {
  courseFileSchema,
  type CourseFileFormData,
} from "../schemas/course-file.schema";
import type { CourseFile } from "../types/course-file";
import type {
  BloomTaxonomyLevel,
  CourseOutcome,
} from "../types/course-outcome";

const fieldGroups: Array<{
  description: string;
  fields: Array<{
    name: keyof CourseFileFormData;
    placeholder: string;
    title: string;
  }>;
  title: string;
}> = [
  {
    description: "Basic details that identify how the course is delivered.",
    fields: [
      {
        name: "courseInstructorDetails",
        placeholder:
          "Instructor name, email, classroom, contact number, contact hours.",
        title: "Course Instructor Details",
      },
      {
        name: "courseContent",
        placeholder:
          "5 to 6 lines describing what is taught in the course.",
        title: "Course Content",
      },
      {
        name: "prerequisites",
        placeholder: "Prerequisites for the program/course.",
        title: "Prerequisites",
      },
    ],
    title: "Course Design",
  },
  {
    description: "Outcomes, mapping, and curriculum statements.",
    fields: [
      {
        name: "courseObjectives",
        placeholder: "Course objectives.",
        title: "Course Objectives",
      },
      {
        name: "courseOutcomes",
        placeholder: "Course outcomes.",
        title: "Course Outcomes",
      },
      {
        name: "coPoMapping",
        placeholder: "Mapping of COs with POs.",
        title: "CO-PO Mapping",
      },
      {
        name: "syllabus",
        placeholder: "Course content/syllabus.",
        title: "Course Content / Syllabus",
      },
    ],
    title: "Outcomes and Syllabus",
  },
  {
    description: "Teaching plan and class delivery records.",
    fields: [
      {
        name: "assessmentPlan",
        placeholder: "Assessment tests, quizzes, AATs, etc.",
        title: "Assessment Plan",
      },
      {
        name: "teachingMethods",
        placeholder: "Teaching methods, chalk and talk, PPT, NPTEL, CDs, etc.",
        title: "Method of Teaching",
      },
      {
        name: "timetable",
        placeholder: "Time table.",
        title: "Time Table",
      },
      {
        name: "studentList",
        placeholder: "List of students.",
        title: "List of Students",
      },
      {
        name: "lessonPlan",
        placeholder: "Lesson planning.",
        title: "Lesson Planning",
      },
      {
        name: "syllabusCopy",
        placeholder: "Syllabus copy.",
        title: "Syllabus Copy",
      },
      {
        name: "lectureNotes",
        placeholder: "Lecture notes and handouts.",
        title: "Lecture Notes / Handouts",
      },
    ],
    title: "Teaching Records",
  },
  {
    description: "Assessment evidence and result analysis.",
    fields: [
      {
        name: "testPapers",
        placeholder:
          "Test papers mentioning COs, POs, PSOs, and Bloom taxonomy.",
        title: "Test Papers",
      },
      {
        name: "schemeAndSolutions",
        placeholder: "Scheme and solution of internal tests.",
        title: "Scheme and Solutions",
      },
      {
        name: "sampleAnswerPapers",
        placeholder: "Sample answer papers.",
        title: "Sample Answer Papers",
      },
      {
        name: "labPrograms",
        placeholder: "List of lab programs.",
        title: "List of Lab Programs",
      },
      {
        name: "markSheet",
        placeholder: "Mark sheet.",
        title: "Mark Sheet",
      },
      {
        name: "universityQuestionPapers",
        placeholder: "University question papers.",
        title: "University Question Papers",
      },
      {
        name: "internalResultAnalysis",
        placeholder: "Result analysis for internal exams/tests with CO-POs.",
        title: "Internal Result Analysis",
      },
      {
        name: "externalResultAnalysis",
        placeholder: "Result analysis for external/university exams.",
        title: "External Result Analysis",
      },
    ],
    title: "Assessment and Results",
  },
];

const defaultValues: CourseFileFormData = {
  academicYearId: "",
  assessmentPlan: "",
  coPoMapping: "",
  courseContent: "",
  courseInstructorDetails: "",
  courseObjectives: "",
  courseOutcomes: "",
  externalResultAnalysis: "",
  internalResultAnalysis: "",
  labPrograms: "",
  lectureNotes: "",
  lessonPlan: "",
  markSheet: "",
  prerequisites: "",
  sampleAnswerPapers: "",
  schemeAndSolutions: "",
  studentList: "",
  syllabus: "",
  syllabusCopy: "",
  teachingMethods: "",
  testPapers: "",
  timetable: "",
  universityQuestionPapers: "",
};

const bloomLevels = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
] as const;

type CourseOutcomeRow = {
  bloomTaxonomyLevel: BloomTaxonomyLevel;
  id: string;
  code: string;
  statement: string;
};

export function CourseFilePage() {
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [activeGroupIndex, setActiveGroupIndex] = useState<number | null>(null);
  const [activeFieldName, setActiveFieldName] = useState<
    keyof CourseFileFormData | null
  >(null);
  const [editingOutcomeId, setEditingOutcomeId] = useState<string | null>(null);
  const [outcomeBloomLevel, setOutcomeBloomLevel] = useState<BloomTaxonomyLevel>(
    bloomLevels[0],
  );
  const [outcomeStatement, setOutcomeStatement] = useState("");
  const coursesQuery = useMyCourses({
    page: 1,
    pageSize: 100,
  });
  const academicYearsQuery = useAcademicYears();
  const saveCourseFile = useSaveCourseFile();
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<CourseFileFormData>({
    defaultValues,
    resolver: zodResolver(courseFileSchema),
  });
  const formValues = useWatch({
    control,
  });

  const assignedCourses = useMemo(
    () => coursesQuery.data?.data ?? [],
    [coursesQuery.data?.data],
  );
  const academicYears = useMemo(
    () =>
      [...(academicYearsQuery.data ?? [])].sort(
        (first, second) =>
          getAcademicYearOrder(first.currentYear) -
          getAcademicYearOrder(second.currentYear),
      ),
    [academicYearsQuery.data],
  );
  const cayAcademicYear = academicYears.find(
    (academicYear) => academicYear.currentYear === "CAY",
  );
  const activeCourseId = selectedCourseId || assignedCourses[0]?.id || "";
  const courseFileQuery = useCourseFile(activeCourseId);
  const courseOutcomesQuery = useCourseOutcomes(activeCourseId);
  const createCourseOutcome = useCreateCourseOutcome();
  const updateCourseOutcome = useUpdateCourseOutcome();
  const deleteCourseOutcome = useDeleteCourseOutcome();
  const activeGroup =
    activeGroupIndex === null ? null : fieldGroups[activeGroupIndex];
  const activeField = activeGroup?.fields.find(
    (field) => field.name === activeFieldName,
  );
  const outcomeRows = mapCourseOutcomes(courseOutcomesQuery.data ?? []);

  useEffect(() => {
    reset({
      ...mapCourseFileToForm(courseFileQuery.data),
      academicYearId:
        courseFileQuery.data?.academicYearId ?? cayAcademicYear?.id ?? "",
    });
  }, [cayAcademicYear?.id, courseFileQuery.data, reset]);

  const onSubmit = handleSubmit((values) => {
    if (!activeCourseId) {
      return;
    }

    saveCourseFile.mutate(
      {
        ...values,
        academicYearId: values.academicYearId || undefined,
        courseId: activeCourseId,
      },
      {
        onSuccess: () => {
          setActiveGroupIndex(null);
          setActiveFieldName(null);
        },
      },
    );
  });

  function resetOutcomeEditor() {
    setEditingOutcomeId(null);
    setOutcomeBloomLevel(bloomLevels[0]);
    setOutcomeStatement("");
  }

  function saveOutcomeRow() {
    const statement = outcomeStatement.trim();

    if (!statement) {
      return;
    }

    if (editingOutcomeId === null) {
      createCourseOutcome.mutate(
        {
          bloomTaxonomyLevel: outcomeBloomLevel,
          courseId: activeCourseId,
          statement,
        },
        {
          onSuccess: resetOutcomeEditor,
        },
      );
    } else {
      updateCourseOutcome.mutate(
        {
          bloomTaxonomyLevel: outcomeBloomLevel,
          id: editingOutcomeId,
          statement,
        },
        {
          onSuccess: resetOutcomeEditor,
        },
      );
    }
  }

  function editOutcomeRow(row: CourseOutcomeRow) {
    setEditingOutcomeId(row.id);
    setOutcomeBloomLevel(row.bloomTaxonomyLevel || bloomLevels[0]);
    setOutcomeStatement(row.statement);
  }

  function removeOutcomeRow(row: CourseOutcomeRow) {
    deleteCourseOutcome.mutate(row.id);

    if (editingOutcomeId === row.id) {
      resetOutcomeEditor();
    }
  }

  return (
    <div className="space-y-5 px-5 py-6 sm:px-8">
      <section className="rounded-lg border border-[#d8e0ea] bg-white p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.55fr_0.75fr] lg:items-end">
          <div>
            <h2 className="text-lg font-bold">Course File</h2>
            <p className="mt-1 text-sm text-[#667085]">
              Select an assigned course and fill the required course-file
              records.
            </p>
          </div>
          <label className="block">
            <span className="text-sm font-semibold text-[#344054]">
              Academic Year
            </span>
            <select
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#4f46e5]"
              disabled={
                academicYearsQuery.isLoading || academicYears.length === 0
              }
              {...register("academicYearId")}
            >
              {academicYears.length === 0 ? (
                <option value="">No academic years</option>
              ) : null}
              {academicYears.map((academicYear) => (
                <option key={academicYear.id} value={academicYear.id}>
                  {academicYear.currentYear} -{" "}
                  {academicYear.currentAcademicYear}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-[#344054]">
              Assigned Course
            </span>
            <select
              className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#4f46e5]"
              disabled={coursesQuery.isLoading || assignedCourses.length === 0}
              onChange={(event) => setSelectedCourseId(event.target.value)}
              value={activeCourseId}
            >
              {assignedCourses.length === 0 ? (
                <option value="">No assigned courses</option>
              ) : null}
              {assignedCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.courseCode} - {course.courseTitle}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {coursesQuery.isLoading ? (
        <div className="flex min-h-64 items-center justify-center gap-2 rounded-lg border border-[#d8e0ea] bg-white text-sm font-semibold text-[#667085]">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading assigned courses
        </div>
      ) : null}

      {!coursesQuery.isLoading && assignedCourses.length === 0 ? (
        <div className="min-h-64 rounded-lg border border-[#d8e0ea] bg-white px-5 py-10 text-center">
          <p className="font-semibold text-[#172033]">No courses assigned.</p>
          <p className="mt-2 text-sm text-[#667085]">
            Course-file records can be filled after your HOD assigns a course.
          </p>
        </div>
      ) : null}

      {!coursesQuery.isLoading && assignedCourses.length > 0 ? (
        <form className="space-y-5" onSubmit={onSubmit}>
          {courseFileQuery.isLoading ? (
            <div className="flex min-h-32 items-center justify-center gap-2 rounded-lg border border-[#d8e0ea] bg-white text-sm font-semibold text-[#667085]">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading course file
            </div>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {fieldGroups.map((group, index) => (
              <button
                className="rounded-lg border border-[#d8e0ea] bg-white p-5 text-left transition hover:border-[#4f46e5] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                key={group.title}
                onClick={() => {
                  setActiveGroupIndex(index);
                  setActiveFieldName(null);
                  resetOutcomeEditor();
                }}
                type="button"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#eef2ff] text-[#4f46e5]">
                  <FileText className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#172033]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm text-[#667085]">
                  {group.description}
                </p>
                <p className="mt-4 text-sm font-bold text-[#4f46e5]">
                  Open fields
                </p>
              </button>
            ))}
          </div>

          {saveCourseFile.isError ? (
            <p className="rounded-lg border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm font-semibold text-[#b42318]">
              Unable to save this course file. Please try again.
            </p>
          ) : null}

          {saveCourseFile.isSuccess ? (
            <p className="rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm font-semibold text-[#047857]">
              Course file saved.
            </p>
          ) : null}

          {activeGroup ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/45 px-4 py-6">
              <section className="max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-xl">
                <div className="flex items-start justify-between gap-4 border-b border-[#e4eaf0] px-5 py-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#172033]">
                      {activeGroup.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#667085]">
                      {activeGroup.description}
                    </p>
                  </div>
                  <button
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#d8e0ea] text-[#465366] transition hover:bg-[#eef3f7]"
                    onClick={() => {
                      setActiveGroupIndex(null);
                      setActiveFieldName(null);
                      resetOutcomeEditor();
                    }}
                    title="Close"
                    type="button"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="max-h-[62vh] overflow-y-auto p-5">
                  {!activeField ? (
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {activeGroup.fields.map((field) => {
                        const value = formValues[field.name];
                        const isFilled = Boolean(value?.trim());

                        return (
                          <button
                            className="rounded-lg border border-[#d8e0ea] bg-[#fbfdff] p-4 text-left transition hover:border-[#4f46e5] hover:bg-white hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                            key={field.name}
                            onClick={() => {
                              setActiveFieldName(field.name);
                              resetOutcomeEditor();
                            }}
                            type="button"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-xs font-bold uppercase text-[#667085]">
                                  Attribute
                                </p>
                                <h4 className="mt-2 font-bold text-[#172033]">
                                  {field.title}
                                </h4>
                              </div>
                              <span
                                className={[
                                  "shrink-0 rounded-md border px-2 py-1 text-xs font-bold",
                                  isFilled
                                    ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#047857]"
                                    : "border-[#c7d2fe] bg-[#eef2ff] text-[#4338ca]",
                                ].join(" ")}
                              >
                                {isFilled ? "Filled" : "Open"}
                              </span>
                            </div>
                            <p className="mt-3 line-clamp-2 text-sm text-[#667085]">
                              {field.placeholder}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <button
                        className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d8e0ea] px-3 text-sm font-bold text-[#465366] transition hover:bg-[#eef3f7]"
                        onClick={() => setActiveFieldName(null)}
                        type="button"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back to cards
                      </button>

                      {activeField.name === "courseOutcomes" ? (
                        <section className="rounded-lg border border-[#d8e0ea] bg-[#fbfdff] p-5">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <h4 className="text-base font-bold text-[#172033]">
                                Course Outcomes
                              </h4>
                              <p className="mt-1 text-sm text-[#667085]">
                                Add CO statements and map each one to a Bloom&apos;s
                                taxonomy level.
                              </p>
                            </div>
                            <span className="w-fit rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-2 py-1 text-xs font-bold text-[#4338ca]">
                              {outcomeRows.length} outcomes
                            </span>
                          </div>

                          <div className="mt-5 rounded-lg border border-[#d8e0ea] bg-white p-4">
                            <div className="grid gap-3 lg:grid-cols-[1fr_220px_auto] lg:items-end">
                              <label className="block">
                                <span className="text-sm font-semibold text-[#344054]">
                                  CO Statement
                                </span>
                                <textarea
                                  className="mt-2 min-h-24 w-full resize-y rounded-md border border-[#d8e0ea] px-3 py-2 text-sm outline-none transition focus:border-[#4f46e5]"
                                  onChange={(event) =>
                                    setOutcomeStatement(event.target.value)
                                  }
                                  placeholder="Write the course outcome statement."
                                  value={outcomeStatement}
                                />
                              </label>

                              <label className="block">
                                <span className="text-sm font-semibold text-[#344054]">
                                  Bloom&apos;s Taxonomy
                                </span>
                                <select
                                  className="mt-2 h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#4f46e5]"
                                  onChange={(event) => {
                                    const nextValue = event.target.value;

                                    if (isBloomLevel(nextValue)) {
                                      setOutcomeBloomLevel(nextValue);
                                    }
                                  }}
                                  value={outcomeBloomLevel}
                                >
                                  {bloomLevels.map((level) => (
                                    <option key={level} value={level}>
                                      {level}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <button
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#4f46e5] px-4 text-sm font-bold text-white transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:bg-[#d8e0ea] disabled:text-[#667085]"
                                disabled={!outcomeStatement.trim()}
                                onClick={saveOutcomeRow}
                                type="button"
                              >
                                {editingOutcomeId === null ? (
                                  <Plus className="h-4 w-4" />
                                ) : (
                                  <Check className="h-4 w-4" />
                                )}
                                {editingOutcomeId === null ? "Add" : "Update"}
                              </button>
                            </div>
                          </div>

                          <div className="mt-5 overflow-x-auto rounded-lg border border-[#d8e0ea] bg-white">
                            <table className="w-full min-w-[760px] text-left text-sm">
                              <thead className="bg-[#eef2ff] text-xs uppercase text-[#4338ca]">
                                <tr>
                                  <th className="px-4 py-3 font-bold">CO</th>
                                  <th className="px-4 py-3 font-bold">
                                    Statement
                                  </th>
                                  <th className="px-4 py-3 font-bold">
                                    Bloom&apos;s Level
                                  </th>
                                  <th className="px-4 py-3 font-bold">
                                    Actions
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#e4eaf0]">
                                {outcomeRows.length === 0 ? (
                                  <tr>
                                    <td
                                      className="px-4 py-8 text-center text-sm font-semibold text-[#667085]"
                                      colSpan={4}
                                    >
                                      No course outcomes added yet.
                                    </td>
                                  </tr>
                                ) : null}
                                {outcomeRows.map((row, index) => (
                                  <tr
                                    className="align-top transition hover:bg-[#f8fafc]"
                                    key={row.id}
                                  >
                                    <td className="px-4 py-4">
                                      <span className="rounded-md bg-[#4f46e5] px-2 py-1 text-xs font-bold text-white">
                                        {row.code || `CO${index + 1}`}
                                      </span>
                                    </td>
                                    <td className="px-4 py-4 font-medium text-[#172033]">
                                      {row.statement}
                                    </td>
                                    <td className="px-4 py-4">
                                      <span className="rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-1 text-xs font-bold text-[#047857]">
                                        {row.bloomTaxonomyLevel}
                                      </span>
                                    </td>
                                    <td className="px-4 py-4">
                                      <div className="flex gap-2">
                                        <button
                                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#c7d2fe] text-[#4338ca] transition hover:bg-[#eef2ff]"
                                          onClick={() => editOutcomeRow(row)}
                                          title={`Edit CO${index + 1}`}
                                          type="button"
                                        >
                                          <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#fecaca] text-[#b42318] transition hover:bg-[#fef2f2]"
                                          onClick={() => removeOutcomeRow(row)}
                                          title={`Delete CO${index + 1}`}
                                          type="button"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </section>
                      ) : (
                        <label className="block rounded-lg border border-[#d8e0ea] bg-[#fbfdff] p-5">
                          <span className="text-base font-bold text-[#172033]">
                            {activeField.title}
                          </span>
                          <textarea
                            className="mt-3 min-h-64 w-full resize-y rounded-md border border-[#d8e0ea] bg-white px-3 py-2 text-sm outline-none transition focus:border-[#4f46e5]"
                            placeholder={activeField.placeholder}
                            {...register(activeField.name)}
                          />
                          {errors[activeField.name] ? (
                            <p className="mt-2 text-xs font-semibold text-[#b42318]">
                              {errors[activeField.name]?.message}
                            </p>
                          ) : null}
                        </label>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 border-t border-[#e4eaf0] px-5 py-4">
                  <button
                    className="h-11 rounded-md border border-[#d8e0ea] px-5 text-sm font-bold text-[#465366] transition hover:bg-[#eef3f7]"
                    onClick={() => {
                      setActiveGroupIndex(null);
                      setActiveFieldName(null);
                      resetOutcomeEditor();
                    }}
                    type="button"
                  >
                    Close
                  </button>
                  <button
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-[#4f46e5] px-5 text-sm font-bold text-white transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:bg-[#d8e0ea] disabled:text-[#667085]"
                    disabled={saveCourseFile.isPending || !activeCourseId}
                    type="submit"
                  >
                    {saveCourseFile.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4" />
                    )}
                    Save
                  </button>
                </div>
              </section>
            </div>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}

function mapCourseFileToForm(courseFile?: CourseFile | null): CourseFileFormData {
  if (!courseFile) {
    return defaultValues;
  }

  return {
    academicYearId: courseFile.academicYearId ?? "",
    assessmentPlan: courseFile.assessmentPlan ?? "",
    coPoMapping: courseFile.coPoMapping ?? "",
    courseContent: courseFile.courseContent ?? "",
    courseInstructorDetails: courseFile.courseInstructorDetails ?? "",
    courseObjectives: courseFile.courseObjectives ?? "",
    courseOutcomes: courseFile.courseOutcomes ?? "",
    externalResultAnalysis: courseFile.externalResultAnalysis ?? "",
    internalResultAnalysis: courseFile.internalResultAnalysis ?? "",
    labPrograms: courseFile.labPrograms ?? "",
    lectureNotes: courseFile.lectureNotes ?? "",
    lessonPlan: courseFile.lessonPlan ?? "",
    markSheet: courseFile.markSheet ?? "",
    prerequisites: courseFile.prerequisites ?? "",
    sampleAnswerPapers: courseFile.sampleAnswerPapers ?? "",
    schemeAndSolutions: courseFile.schemeAndSolutions ?? "",
    studentList: courseFile.studentList ?? "",
    syllabus: courseFile.syllabus ?? "",
    syllabusCopy: courseFile.syllabusCopy ?? "",
    teachingMethods: courseFile.teachingMethods ?? "",
    testPapers: courseFile.testPapers ?? "",
    timetable: courseFile.timetable ?? "",
    universityQuestionPapers: courseFile.universityQuestionPapers ?? "",
  };
}

function mapCourseOutcomes(courseOutcomes: CourseOutcome[]): CourseOutcomeRow[] {
  return courseOutcomes.map((courseOutcome) => ({
    bloomTaxonomyLevel:
      courseOutcome.bloomTaxonomyLevel && isBloomLevel(courseOutcome.bloomTaxonomyLevel)
        ? courseOutcome.bloomTaxonomyLevel
        : bloomLevels[0],
    code: courseOutcome.code,
    id: courseOutcome.id,
    statement: courseOutcome.statement,
  }));
}

function isBloomLevel(value: string): value is BloomTaxonomyLevel {
  return bloomLevels.some((level) => level === value);
}

function getAcademicYearOrder(symbol: string) {
  if (symbol === "CAY") {
    return 0;
  }

  return Number(symbol.replace("CAYm", ""));
}
