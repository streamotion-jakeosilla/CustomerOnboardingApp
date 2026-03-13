import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CustomerForm } from "../CustomerForm";
import { expect, it, vi } from "vitest";

it("submits valid form", async () => {
  const user = userEvent.setup();

  render(<CustomerForm onCustomerCreated={vi.fn()} />);

  await user.type(screen.getByPlaceholderText("Jane"), "John");
  await user.type(screen.getByPlaceholderText("Doe"), "Smith");
  await user.type(
    screen.getByPlaceholderText("jane@example.com"),
    "john@test.com"
  );
  await user.type(
    screen.getByPlaceholderText("(555) 555-5555"),
    "5555555555"
  );

  await user.click(
    screen.getByRole("button", { name: /register customer/i })
  );

  await waitFor(() => {
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
  });
});