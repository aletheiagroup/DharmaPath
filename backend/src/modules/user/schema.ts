import { z } from 'zod';

export const userProfileSchema = {
  params: z.object({
    id: z.string().uuid().optional(), // id is taken from req.user usually but added for future
  }),
};

export const userProgressSchema = {
  // Empty for now as it just uses userId from auth
};
