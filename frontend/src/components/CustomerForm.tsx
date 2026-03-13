import { useState } from "react";
import styled from "styled-components";
import { createCustomer } from "../services/api";
import { useForm } from "../hooks/useForm";
import { SignaturePad } from "./SignaturePad";

interface CustomerFormProps {
  onCustomerCreated: () => void;
}

const Card = styled.section`
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
`;

const CardTitle = styled.h2`
  margin-top: 0;
`;

const Alert = styled.div<{ type: "success" | "error" }>`
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: ${props => props.type === "success"
    ? "rgba(22, 163, 74, 0.1)"
    : "rgba(220, 38, 38, 0.1)"};
  color: ${props => props.type === "success"
    ? "var(--success)"
    : "var(--danger)"};
  border-color: ${props => props.type === "success"
    ? "rgba(22, 163, 74, 0.35)"
    : "rgba(220, 38, 38, 0.35)"};
`;

const Form = styled.form`
  display: grid;
  gap: 14px;
`;

const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
`;

const FieldError = styled.div`
  margin-top: 4px;
  color: var(--danger);
  font-size: 13px;
`;

const PrimaryButton = styled.button`
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  background: var(--primary);
  color: var(--primary-contrast);

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export function CustomerForm({ onCustomerCreated }: CustomerFormProps) {
  const { form, updateField, setField, resetForm } = useForm({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    signatureBase64: "",
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSignatureChange = (dataUrl: string) => {
    setField("signatureBase64", dataUrl);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setFieldErrors({});
    setSaving(true);

    try {
      await createCustomer(form);
      setMessage({ type: "success", text: "Customer registered successfully." });
      resetForm();
      onCustomerCreated();
    } catch (err: any) {
      if (err?.errors) {
        const mapped = err.errors.reduce((acc: Record<string, string>, item: any) => {
          if (!item?.propertyName) return acc;
          return { ...acc, [item.propertyName]: item.errorMessage };
        }, {});
        setFieldErrors(mapped);
        setMessage({ type: "error", text: "Please fix validation errors." });
      } else {
        setMessage({ type: "error", text: err.message ?? "Failed to create customer." });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardTitle>New customer</CardTitle>
      {message && (
        <Alert type={message.type}>
          {message.text}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <Label>
          First name
          <Input
            value={form.firstName}
            onChange={updateField("firstName")}
            required
            placeholder="Jane"
            aria-invalid={!!fieldErrors.firstName}
          />
          {fieldErrors.firstName && <FieldError>{fieldErrors.firstName}</FieldError>}
        </Label>

        <Label>
          Last name
          <Input
            value={form.lastName}
            onChange={updateField("lastName")}
            required
            placeholder="Doe"
            aria-invalid={!!fieldErrors.lastName}
          />
          {fieldErrors.lastName && <FieldError>{fieldErrors.lastName}</FieldError>}
        </Label>

        <Label>
          Email
          <Input
            type="email"
            value={form.email}
            onChange={updateField("email")}
            required
            placeholder="jane@example.com"
            aria-invalid={!!fieldErrors.email}
          />
          {fieldErrors.email && <FieldError>{fieldErrors.email}</FieldError>}
        </Label>

        <Label>
          Phone number
          <Input
            value={form.phoneNumber}
            onChange={updateField("phoneNumber")}
            required
            placeholder="(555) 555-5555"
            aria-invalid={!!fieldErrors.phoneNumber}
          />
          {fieldErrors.phoneNumber && <FieldError>{fieldErrors.phoneNumber}</FieldError>}
        </Label>

        <SignaturePad value={form.signatureBase64} onChange={handleSignatureChange} />

        <PrimaryButton type="submit" disabled={saving}>
          {saving ? "Registering…" : "Register customer"}
        </PrimaryButton>
      </Form>
    </Card>
  );
}