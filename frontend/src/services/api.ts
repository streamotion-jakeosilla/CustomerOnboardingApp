import { Customer, CreateCustomerRequest, ApiError } from "../types";

const API_BASE = "http://localhost:5081";

export class ApiValidationError extends Error {
  errors: Array<{ propertyName: string; errorMessage: string }>;

  constructor(message: string, errors: Array<{ propertyName: string; errorMessage: string }> = []) {
    super(message);
    this.errors = errors;
    this.name = "ApiValidationError";
  }
}

export async function createCustomer(data: CreateCustomerRequest): Promise<Customer> {
  const response = await fetch(`${API_BASE}/api/customers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData: ApiError = await response.json().catch(() => ({} as ApiError));

    if (errorData?.errors) {
      throw new ApiValidationError("Validation failed", errorData.errors);
    }

    throw new Error(errorData.message ?? "Failed to create customer");
  }

  return response.json();
}

export async function getCustomers(): Promise<Customer[]> {
  const response = await fetch(`${API_BASE}/api/customers`);
  if (!response.ok) throw new Error("Failed to load customers");
  return response.json();
}
