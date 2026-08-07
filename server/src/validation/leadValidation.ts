import {
  SERVICE_TYPES,
  type CreateLeadInput,
  type ServiceType,
} from "../types/lead";

type FieldErrors = Partial<Record<keyof CreateLeadInput, string>>;

type ValidationResult =
  | {
    success: true;
    data: CreateLeadInput;
  }
  | {
    success: false;
    errors: FieldErrors;
  };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isServiceType = (value: unknown): value is ServiceType =>
  typeof value === "string" &&
  SERVICE_TYPES.includes(value as ServiceType);

export const validateCreateLead = (
  body: unknown,
): ValidationResult => {
  if (!isRecord(body)) {
    return {
      success: false,
      errors: {
        name: "Request body must be a JSON object",
      },
    };
  }

  const name =
    typeof body.name === "string" ? body.name.trim() : "";

  const email =
    typeof body.email === "string"
      ? body.email.trim().toLowerCase()
      : "";

  const mobile =
    typeof body.mobile === "string" ? body.mobile.trim() : "";

  const postcode =
    typeof body.postcode === "string"
      ? body.postcode.trim()
      : "";

  const services = Array.isArray(body.services)
    ? [...new Set(body.services)]
    : [];

  const errors: FieldErrors = {};

  if (!name) {
    errors.name = "Name is required";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer";
  }

  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  }

  const mobileDigits = mobile.replace(/\D/g, "");
  const hasValidMobileCharacters =
    /^\+?[\d\s()-]+$/.test(mobile);

  if (!mobile) {
    errors.mobile = "Mobile is required";
  } else if (
    !hasValidMobileCharacters ||
    mobileDigits.length < 8 ||
    mobileDigits.length > 15
  ) {
    errors.mobile = "Enter a valid mobile number";
  }

  if (!postcode) {
    errors.postcode = "Postcode is required";
  } else if (!/^\d{4}$/.test(postcode)) {
    errors.postcode = "Postcode must contain exactly 4 digits";
  }

  if (services.length === 0) {
    errors.services = "Select at least one service";
  } else if (!services.every(isServiceType)) {
    errors.services = "One or more services are invalid";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    };
  }

  return {
    success: true,
    data: {
      name,
      email,
      mobile,
      postcode,
      services: services as ServiceType[],
    },
  };
};