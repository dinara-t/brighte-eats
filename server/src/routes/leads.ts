import { randomUUID } from "node:crypto";
import { Router } from "express";
import { addLead, getLeads } from "../storage/leadStore";
import type { Lead } from "../types/lead";
import { validateCreateLead } from "../validation/leadValidation";

export const leadsRouter = Router();

leadsRouter.post("/", async (request, response) => {
  const validation = validateCreateLead(request.body);

  if (!validation.success) {
    return response.status(400).json({
      message: "Validation failed",
      fieldErrors: validation.errors,
    });
  }

  const lead: Lead = {
    id: randomUUID(),
    ...validation.data,
    createdAt: new Date().toISOString(),
  };

  try {
    const savedLead = await addLead(lead);

    return response.status(201).json(savedLead);
  } catch (error) {
    console.error("Failed to save lead:", error);

    return response.status(500).json({
      message: "Unable to save the lead",
    });
  }
});

leadsRouter.get("/", async (_request, response) => {
  try {
    const leads = await getLeads();

    const newestFirst = leads.sort((first, second) =>
      second.createdAt.localeCompare(first.createdAt),
    );

    return response.status(200).json(newestFirst);
  } catch (error) {
    console.error("Failed to retrieve leads:", error);

    return response.status(500).json({
      message: "Unable to retrieve leads",
    });
  }
});