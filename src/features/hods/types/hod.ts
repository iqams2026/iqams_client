export type DepartmentOption = {
  id: string;
  name: string;
};

export type Hod = {
  address: string | null;
  createdAt: string;
  department: DepartmentOption;
  departmentId: string;
  email: string;
  employeeCode: string;
  fullName: string;
  id: string;
  phone: string;
  updatedAt: string;
  user: {
    id: string;
    isActive: boolean;
    role: "HOD";
  } | null;
};

export type CreateHodRequest = {
  address?: string;
  confirmPassword: string;
  departmentId: string;
  email: string;
  employeeCode: string;
  fullName: string;
  hodOtpVerificationId: string;
  password: string;
  phone: string;
};

export type UpdateHodRequest = {
  address?: string;
  departmentId: string;
  email: string;
  employeeCode: string;
  fullName: string;
  phone: string;
};

export type HodListParams = {
  departmentId?: string;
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
