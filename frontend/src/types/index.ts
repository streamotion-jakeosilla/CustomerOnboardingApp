export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateCreated: string;
  signatureBase64?: string;
}

export interface CreateCustomerRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  signatureBase64: string;
}

export interface ApiError {
  errors?: Array<{ propertyName: string; errorMessage: string }>;
  message?: string;
}