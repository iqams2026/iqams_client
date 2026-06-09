export type Department = {
  createdAt: string;
  id: string;
  name: string;
  updatedAt: string;
  _count: {
    events: number;
    faculties: number;
    programs: number;
  };
};

export type DepartmentOption = {
  id: string;
  name: string;
};

export type DepartmentListParams = {
  page: number;
  pageSize: number;
  search?: string;
};

export type DepartmentRequest = {
  name: string;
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
