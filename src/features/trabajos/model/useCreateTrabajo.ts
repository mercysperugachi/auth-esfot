import { CreateTrabajoInput } from "@/entities/trabajo/model/types";
import { useSession } from "@/features/session/model/useSession";
import { supabase } from "@/shared/api/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TRABAJOS_QUERY_KEY } from "./useGetTrabajos";

export const useCreateTrabajo = () => {
  const queryClient = useQueryClient();
  const { user } = useSession();

  return useMutation({
    mutationFn: async (input: CreateTrabajoInput) => {
      if (!user?.id) throw new Error("Usuario no autenticado");

      const { data, error } = await supabase
        .from("trabajos_titulacion")
        .insert({
          titulo: input.titulo,
          autor: input.autor,
          carrera: input.carrera,
          anio: input.anio,
          user_id: user.id,
        })
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TRABAJOS_QUERY_KEY });
    },
  });
};
