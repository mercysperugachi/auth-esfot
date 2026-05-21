import { supabase } from "@/shared/api/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TRABAJOS_QUERY_KEY } from "./useGetTrabajos";

export const useDeleteTrabajo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("trabajos_titulacion")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TRABAJOS_QUERY_KEY });
    },
  });
};
