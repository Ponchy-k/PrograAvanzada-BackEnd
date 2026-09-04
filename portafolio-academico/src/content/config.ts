import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'Proyecto Integrador',
      'I+D',
      'Laboratorio',
      'Software & Sistemas',
      'Hardware & IoT',
      'Redes & Infraestructura',
      'AI & Asistentes',
    ]),
    status: z.enum(['En curso', 'Completado', 'En revisión']),
    startDate: z.string(),
    endDate: z.string().optional(),
    institution: z.string(),
    supervisor: z.string().optional(),
    collaborators: z.array(z.string()).optional(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    repoUrl: z.string().url().optional(),
    paperUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    datasetUrl: z.string().url().optional(),
  }),
});

const publications = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number(),
    type: z.enum([
      'Reporte Técnico / Artículo Académico',
      'Proyecto de Grado / Reporte',
      'Investigación Aplicada',
      'Artículo de Divulgación',
    ]),
    doi: z.string().optional(),
    pdfUrl: z.string().optional(),
    bibtex: z.string(),
    featured: z.boolean().default(false),
    citations: z.number().default(0),
    tags: z.array(z.string()),
  }),
});

export const collections = { projects, publications };
