import { z } from 'zod';
import { insertInspectionSchema, inspections } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
};

export const api = {
  inspections: {
    list: {
      method: 'GET' as const,
      path: '/api/inspections',
      responses: {
        200: z.array(z.custom<typeof inspections.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/inspections',
      input: insertInspectionSchema,
      responses: {
        201: z.custom<typeof inspections.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/inspections/:id',
      responses: {
        200: z.custom<typeof inspections.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
