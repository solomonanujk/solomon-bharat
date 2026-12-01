import { Router } from 'express';
import { z } from 'zod';
import { requireAdmin, requireAuth } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { asyncHandler } from '../../utils/asyncHandler';
import { buildPaginationMeta, paginationQuerySchema } from '../../utils/pagination';
import { sendCreated, sendSuccess } from '../../utils/response';
import { prisma } from '../../config/prisma';

const submitSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(120),
  phone: z
    .string()
    .trim()
    .min(6, 'Enter a valid phone number')
    .max(30)
    .regex(/^[+()\d\s-]+$/, 'Enter a valid phone number'),
});

export const catalogLeadsRouter = Router();

// Public: visitor submits name + phone to unlock the catalog link
catalogLeadsRouter.post(
  '/',
  validate(submitSchema),
  asyncHandler(async (req, res) => {
    const { name, phone } = req.body as z.infer<typeof submitSchema>;
    const lead = await prisma.catalogLead.create({ data: { name, phone } });
    sendCreated(res, { id: lead.id }, 'Thank you! Opening the catalog…');
  }),
);

// Admin: list all leads, newest first
catalogLeadsRouter.get(
  '/',
  requireAuth,
  requireAdmin,
  validate(paginationQuerySchema, 'query'),
  asyncHandler(async (req, res) => {
    const { page, limit } = req.query as { page: number; limit: number };
    const skip = (page - 1) * limit;
    const [leads, total] = await prisma.$transaction([
      prisma.catalogLead.findMany({ orderBy: { createdAt: 'desc' }, skip, take: limit }),
      prisma.catalogLead.count(),
    ]);
    sendSuccess(res, leads, 'OK', 200, buildPaginationMeta(total, page, limit));
  }),
);
