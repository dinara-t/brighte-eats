import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Lead } from "../types/lead";

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "leads.json");

const ensureDataFile = async (): Promise<void> => {
  await mkdir(dataDirectory, { recursive: true });

  try {
    await readFile(dataFile, "utf8");
  } catch {
    await writeFile(dataFile, "[]", "utf8");
  }
};

export const getLeads = async (): Promise<Lead[]> => {
  await ensureDataFile();

  const contents = await readFile(dataFile, "utf8");
  const parsed: unknown = JSON.parse(contents);

  if (!Array.isArray(parsed)) {
    throw new Error("Lead data file does not contain an array");
  }

  return parsed as Lead[];
};

export const addLead = async (lead: Lead): Promise<Lead> => {
  const leads = await getLeads();

  leads.push(lead);

  await writeFile(
    dataFile,
    JSON.stringify(leads, null, 2),
    "utf8",
  );

  return lead;
};