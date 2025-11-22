import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";
import { z } from "zod";
import {
  insertUsuarioSchema,
  updateUsuarioSchema,
  insertPeliculaSchema,
  updatePeliculaSchema,
} from "@shared/schema";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8000";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // ==================== USUARIOS ====================
  
  // Listar usuarios
  app.get("/api/usuarios", async (req, res) => {
    try {
      const skip = parseInt(req.query.skip as string) || 0;
      const limit = parseInt(req.query.limit as string) || 100;
      
      const response = await axiosInstance.get("/api/usuarios/", {
        params: { skip, limit },
      });
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching usuarios:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener usuarios",
      });
    }
  });

  // Crear usuario
  app.post("/api/usuarios", async (req, res) => {
    try {
      const validatedData = insertUsuarioSchema.parse(req.body);
      const response = await axiosInstance.post("/api/usuarios/", validatedData);
      res.status(201).json(response.data);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating usuario:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al crear usuario",
      });
    }
  });

  // Obtener usuario por ID
  app.get("/api/usuarios/:id", async (req, res) => {
    try {
      const response = await axiosInstance.get(`/api/usuarios/${req.params.id}`);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching usuario:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener usuario",
      });
    }
  });

  // Actualizar usuario
  app.put("/api/usuarios/:id", async (req, res) => {
    try {
      const validatedData = updateUsuarioSchema.parse(req.body);
      const response = await axiosInstance.put(
        `/api/usuarios/${req.params.id}`,
        validatedData
      );
      res.json(response.data);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error updating usuario:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al actualizar usuario",
      });
    }
  });

  // Eliminar usuario
  app.delete("/api/usuarios/:id", async (req, res) => {
    try {
      await axiosInstance.delete(`/api/usuarios/${req.params.id}`);
      res.status(204).send();
    } catch (error: any) {
      console.error("Error deleting usuario:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al eliminar usuario",
      });
    }
  });

  // ==================== FAVORITOS ====================

  // Listar favoritos de un usuario
  app.get("/api/usuarios/:id/favoritos", async (req, res) => {
    try {
      const response = await axiosInstance.get(
        `/api/usuarios/${req.params.id}/favoritos`
      );
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching favoritos:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener favoritos",
      });
    }
  });

  // Agregar favorito
  app.post("/api/usuarios/:userId/favoritos/:peliculaId", async (req, res) => {
    try {
      const response = await axiosInstance.post(
        `/api/usuarios/${req.params.userId}/favoritos/${req.params.peliculaId}`
      );
      res.status(201).json(response.data);
    } catch (error: any) {
      console.error("Error adding favorito:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al agregar favorito",
      });
    }
  });

  // Eliminar favorito
  app.delete("/api/usuarios/:userId/favoritos/:peliculaId", async (req, res) => {
    try {
      await axiosInstance.delete(
        `/api/usuarios/${req.params.userId}/favoritos/${req.params.peliculaId}`
      );
      res.status(204).send();
    } catch (error: any) {
      console.error("Error removing favorito:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al eliminar favorito",
      });
    }
  });

  // Estadísticas de usuario
  app.get("/api/usuarios/:id/estadisticas", async (req, res) => {
    try {
      const response = await axiosInstance.get(
        `/api/usuarios/${req.params.id}/estadisticas`
      );
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching estadisticas:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener estadísticas",
      });
    }
  });

  // ==================== PELÍCULAS ====================

  // Listar películas con filtros
  app.get("/api/peliculas", async (req, res) => {
    try {
      const params: any = {};
      
      if (req.query.skip) params.skip = parseInt(req.query.skip as string);
      if (req.query.limit) params.limit = parseInt(req.query.limit as string);
      if (req.query.titulo) params.titulo = req.query.titulo;
      if (req.query.genero) params.genero = req.query.genero;
      if (req.query.año) params.año = parseInt(req.query.año as string);
      if (req.query.director) params.director = req.query.director;
      if (req.query.calificacion_min) {
        params.calificacion_min = parseFloat(req.query.calificacion_min as string);
      }
      
      const response = await axiosInstance.get("/api/peliculas/", { params });
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching peliculas:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener películas",
      });
    }
  });

  // Crear película
  app.post("/api/peliculas", async (req, res) => {
    try {
      const validatedData = insertPeliculaSchema.parse(req.body);
      const response = await axiosInstance.post("/api/peliculas/", validatedData);
      res.status(201).json(response.data);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating pelicula:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al crear película",
      });
    }
  });

  // Obtener película por ID
  app.get("/api/peliculas/:id", async (req, res) => {
    try {
      const response = await axiosInstance.get(`/api/peliculas/${req.params.id}`);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error fetching pelicula:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al obtener película",
      });
    }
  });

  // Actualizar película
  app.put("/api/peliculas/:id", async (req, res) => {
    try {
      const validatedData = updatePeliculaSchema.parse(req.body);
      const response = await axiosInstance.put(
        `/api/peliculas/${req.params.id}`,
        validatedData
      );
      res.json(response.data);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error updating pelicula:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al actualizar película",
      });
    }
  });

  // Eliminar película
  app.delete("/api/peliculas/:id", async (req, res) => {
    try {
      await axiosInstance.delete(`/api/peliculas/${req.params.id}`);
      res.status(204).send();
    } catch (error: any) {
      console.error("Error deleting pelicula:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al eliminar película",
      });
    }
  });

  // Buscar películas
  app.get("/api/peliculas/buscar", async (req, res) => {
    try {
      const response = await axiosInstance.get("/api/peliculas/buscar/", {
        params: { q: req.query.q },
      });
      res.json(response.data);
    } catch (error: any) {
      console.error("Error searching peliculas:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Error al buscar películas",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
