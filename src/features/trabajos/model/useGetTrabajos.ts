import { TrabajoTitulacion } from "@/entities/trabajo/model/types";
import { supabase } from "@/shared/api/supabase";
import { useQuery } from "@tanstack/react-query";

export const TRABAJOS_QUERY_KEY = ["trabajos"];

export const useGetTrabajos = () => {
  return useQuery({
    queryKey: TRABAJOS_QUERY_KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trabajos_titulacion")
        .select("*")
        .returns<TrabajoTitulacion[]>();

      if (error) throw error;
      return data || [];
    },
  });
};
