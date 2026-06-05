export const institutionTypeOptions = [
  "INSTITUTE_OF_NATIONAL_IMPORTANCE",
  "DEEMED_UNIVERSITY",
  "UNIVERSITY",
  "AUTONOMOUS",
  "NON_AUTONOMOUS",
  "OTHER",
] as const;

export const ownershipTypeOptions = [
  "CENTRAL_GOVERNMENT",
  "STATE_GOVERNMENT",
  "GRANT_IN_AID",
  "SELF_FINANCING",
  "OTHER",
] as const;

export type InstitutionType = (typeof institutionTypeOptions)[number];
export type OwnershipType = (typeof ownershipTypeOptions)[number];

export type Institution = {
  createdAt: string;
  establishmentYear: number;
  hoi: {
    fullName: string;
    id: string;
  } | null;
  id: string;
  institutionType: InstitutionType;
  name: string;
  nbaCoordinator: {
    fullName: string;
    id: string;
  } | null;
  ownershipType: OwnershipType;
  updatedAt: string;
};

export type CreateInstitutionRequest = {
  establishmentYear: number;
  institutionType: InstitutionType;
  iqacConfirmPassword: string;
  iqacEmail: string;
  iqacName: string;
  iqacOtpVerificationId: string;
  iqacPassword: string;
  name: string;
  ownershipType: OwnershipType;
};

export type CreateInstitutionResponse = {
  institution: Institution;
  iqacUser: {
    email: string;
    fullName: string;
    id: string;
    role: "IQAC";
  };
};

export type InstitutionListParams = {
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
