import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createLead, getLeads } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        phone: z.string().min(1, "Phone is required"),
        message: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        try {
          const lead = await createLead({
            name: input.name,
            phone: input.phone,
            message: input.message,
            source: "whatsapp",
          });
          
          console.log("[Lead Created]", {
            id: lead?.id,
            name: input.name,
            phone: input.phone,
            timestamp: new Date().toISOString(),
          });
          
          return { success: true, leadId: lead?.id };
        } catch (error) {
          console.error("Failed to create lead:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to save lead",
          });
        }
      }),
    list: protectedProcedure.query(async () => {
      try {
        return await getLeads(100);
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch leads",
        });
      }
    }),
  }),
});

export type AppRouter = typeof appRouter;
