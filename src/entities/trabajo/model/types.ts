export interface TrabajoTitulacion {
  id: string;
  titulo: string;
  autor: string;
  carrera: string;
  anio: number;
  user_id: string;
  created_at: string;
}

export interface CreateTrabajoInput {
  titulo: string;
  autor: string;
  carrera: string;
  anio: number;
}

export interface UpdateTrabajoInput {
  id: string;
  titulo?: string;
  autor?: string;
  carrera?: string;
  anio?: number;
}
