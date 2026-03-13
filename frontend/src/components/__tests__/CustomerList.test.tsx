import { render, screen, waitFor } from "@testing-library/react";
import { CustomerList } from "../CustomerList";
import * as api from "../../services/api";
import { describe, expect, it, vi } from "vitest";

vi.mock("../../services/api");

describe("CustomerList", () => {
  it("renders no customers message when list is empty", async () => {
    vi.mocked(api.getCustomers).mockResolvedValueOnce([]);

    render(<CustomerList />);

    await waitFor(() => {
      expect(
        screen.getByText(/no customers registered yet/i)
      ).toBeInTheDocument();
    });
  });

  it("renders customer rows when customers are fetched", async () => {
    const customers = [
      {
        id: "1",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        phoneNumber: "555-1234",
        dateCreated: new Date().toISOString(),
      },
    ];

    vi.mocked(api.getCustomers).mockResolvedValueOnce(customers as any);

    render(<CustomerList />);

    await waitFor(() => {
      expect(screen.getByText(/jane doe/i)).toBeInTheDocument();
      expect(screen.getByText(/jane@example.com/i)).toBeInTheDocument();
      expect(screen.getByText(/555-1234/i)).toBeInTheDocument();
    });
  });
});