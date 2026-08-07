import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Lead } from "../types/lead";

const getDataFile = (): string =>
  process.env.LEADS_DATA_FILE ??
  path.join(process.cwd(), "data", "leads.json");

const ensureDataFile = async (): Promise<string> => {
  const dataFile = getDataFile();
  const dataDirectory = path.dirname(dataFile);

  await mkdir(dataDirectory, { recursive: true });

  try {
    await readFile(dataFile, "utf8");
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      await writeFile(dataFile, "[]", "utf8");
    } else {
      throw error;
    }
  }

  return dataFile;
};

export const getLeads = async (): Promise<Lead[]> => {
  const dataFile = await ensureDataFile();
  const contents = await readFile(dataFile, "utf8");
  const parsed: unknown = JSON.parse(contents);

  if (!Array.isArray(parsed)) {
    throw new Error("Lead data file does not contain an array");
  }

  return parsed as Lead[];
};

export const addLead = async (lead: Lead): Promise<Lead> => {
  const leads = await getLeads();
  const dataFile = getDataFile();

  leads.push(lead);

  await writeFile(
    dataFile,
    JSON.stringify(leads, null, 2),
    "utf8",
  );

  return lead;
};