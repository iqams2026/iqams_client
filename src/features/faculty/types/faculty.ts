export type FacultyDesignation =
  | "PROFESSOR"
  | "ASSOCIATE_PROFESSOR"
  | "ASSISTANT_PROFESSOR"
  | "DEAN"
  | "PRINCIPAL";

export type DepartmentOption = {
  id: string;
  name: string;
};

export type Faculty = {
  address: string | null;
  createdAt: string;
  department: DepartmentOption;
  departmentId: string;
  designation: FacultyDesignation;
  email: string;
  employeeCode: string;
  fullName: string;
  id: string;
  phone: string;
  updatedAt: string;
  user: {
    id: string;
    isActive: boolean;
    role: "FACULTY";
  } | null;
};

export type CreateFacultyRequest = {
  address?: string;
  confirmPassword: string;
  designation: FacultyDesignation;
  email: string;
  employeeCode: string;
  facultyOtpVerificationId: string;
  fullName: string;
  password: string;
  phone: string;
};

export type FacultyListParams = {
  page: number;
  pageSize: number;
  search?: string;
};

export type PaginationMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type ApiCollectionResponse<TData> = {
  success: true;
  data: TData;
  meta: PaginationMeta;
};

export type ApiResourceResponse<TData> = {
  success: true;
  data: TData;
};
