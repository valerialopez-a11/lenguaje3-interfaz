import { z } from "zod";

// Usuario schemas - coincide con la API externa
export const usuarioSchema = z.object({
  id: z.number(),
  nombre: z.string(),
  correo: z.string().email(),
  fecha_registro: z.string().optional(), // Campo de la API que no usamos en UI
});

export const insertUsuarioSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido").max(100),
  correo: z.string().email("Correo electrónico inválido"),
});

export const updateUsuarioSchema = z.object({
  nombre: z.string().min(1).max(100).optional(),
  correo: z.string().email().optional(),
});

export type Usuario = z.infer<typeof usuarioSchema>;
export type InsertUsuario = z.infer<typeof insertUsuarioSchema>;
export type UpdateUsuario = z.infer<typeof updateUsuarioSchema>;

// Película schemas - adaptado a la API externa
export const peliculaSchema = z.object({
  id: z.number(),
  titulo: z.string(),
  sinopsis: z.string().nullable().optional(),
  genero: z.string().nullable().optional(),
  año: z.number().nullable().optional(),
  director: z.string().nullable().optional(),
  duracion: z.number().nullable().optional(),
  clasificacion: z.string().nullable().optional(),
  fecha_creacion: z.string().optional(), // Campo de la API que no usamos
  // Campos del frontend que no están en la API - los hacemos opcionales
  poster_url: z.string().nullable().optional(),
  calificacion: z.number().nullable().optional(),
});

export const insertPeliculaSchema = z.object({
  titulo: z.string().min(1, "El título es requerido"),
  sinopsis: z.string().optional(),
  genero: z.string().optional(),
  año: z.number().min(1800).max(2100).optional(),
  director: z.string().optional(),
  duracion: z.number().min(1).optional(),
  clasificacion: z.string().optional(),
});

export const updatePeliculaSchema = insertPeliculaSchema.partial();

export type Pelicula = z.infer<typeof peliculaSchema>;
export type InsertPelicula = z.infer<typeof insertPeliculaSchema>;
export type UpdatePelicula = z.infer<typeof updatePeliculaSchema>;

// Estadísticas de usuario
export const estadisticasUsuarioSchema = z.object({
  total_favoritos: z.number(),
  generos_preferidos: z.array(
    z.object({
      genero: z.string(),
      cantidad: z.number(),
    })
  ),
  peliculas_por_año: z.array(
    z.object({
      año: z.number(),
      cantidad: z.number(),
    })
  ).optional(),
  calificacion_promedio: z.number().optional(),
});

export type EstadisticasUsuario = z.infer<typeof estadisticasUsuarioSchema>;
