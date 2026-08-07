export const SERVICE_TYPES = [
  "delivery",
  "pick-up",
  "payment",
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_LABELS: Record<ServiceType, string> = {
  delivery: "Delivery",
  "pick-up": "Pick-up",
  payment: "Payment",
};

export interface CreateLeadInput {
  name: string;
  email: string;
  mobile: string;
  postcode: string;
  services: ServiceType[];
}

export interface Lead extends CreateLeadInput {
  id: string;
  createdAt: string;
}

export type LeadFieldErrors = Partial<
  Record<keyof CreateLeadInput, string>
>;