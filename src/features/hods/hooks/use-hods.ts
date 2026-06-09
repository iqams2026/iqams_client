import { useQuery } from "@tanstack/react-query";

import { getHods } from "../services/hod.service";
import type { HodListParams } from "../types/hod";

export function useHods(params: HodListParams) {
  return useQuery({
    queryKey: ["hods", params],
    queryFn: () => getHods(params),
  });
}
