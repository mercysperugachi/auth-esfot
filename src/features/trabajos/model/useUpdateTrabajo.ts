import { UpdateTrabajoInput } from "@/entities/trabajo/model/types";
import { supabase } from "@/shared/api/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TRABAJOS_QUERY_KEY } from "./useGetTrabajos";

export const useUpdateTrabajo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: UpdateTrabajoInput) => {
      const { data, error } = await supabase
        .from("trabajos_titulacion")
        .update(updates)
        .eq("id", id)
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TRABAJOS_QUERY_KEY });
    },
  });
};
