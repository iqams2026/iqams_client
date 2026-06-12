export type AcademicYear = {
  createdAt: string;
  currentAcademicYear: string;
  currentYear: string;
  id: string;
  updatedAt: string;
};

export type AcademicYearRequest = {
  currentAcademicYear: string;
};

export type ApiResourceResponse<TData> = {
  success: true;
  data: TData;
};
