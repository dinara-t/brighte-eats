import type {
  CreateLeadInput,
  Lead,
  LeadFieldErrors,
} from "../types/lead";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

interface ApiErrorResponse {
  message?: string;
  fieldErrors?: LeadFieldErrors;
}

export class ApiError extends Error {
  fieldErrors?: LeadFieldErrors;

  constructor(
    message: string,
    fieldErrors?: LeadFieldErrors,
  ) {
    super(message);
    this.name = "ApiError";
    this.fieldErrors = fieldErrors;
  }
}

const apiRequest = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  let response: Response;

  try {
    const headers = new Headers(options.headers);

    if (options.body) {
      headers.set("Content-Type", "application/json");
    }

    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      "Unable to connect to the server. Check that the API is running.",
    );
  }

  const data: unknown = await response
    .json()
    .catch(() => null);

  if (!response.ok) {
    const errorResponse =
      data && typeof data === "object"
        ? (data as ApiErrorResponse)
        : {};

    throw new ApiError(
      errorResponse.message ??
        "The request could not be completed.",
      errorResponse.fieldErrors,
    );
  }

  return data as T;
};

export const getLeads = (): Promise<Lead[]> =>
  apiRequest<Lead[]>("/api/leads");

export const createLead = (
  input: CreateLeadInput,
): Promise<Lead> =>
  apiRequest<Lead>("/api/leads", {
    method: "POST",
    body: JSON.stringify(input),
  });