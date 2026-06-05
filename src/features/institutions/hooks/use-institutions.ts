import { useQuery } from "@tanstack/react-query";

import { getInstitutions } from "../services/institution.service";
import type { InstitutionListParams } from "../types/institution";

export function useInstitutions(params: InstitutionListParams) {
  return useQuery({
    queryKey: ["institutions", params],
    queryFn: () => getInstitutions(params),
  });
}
