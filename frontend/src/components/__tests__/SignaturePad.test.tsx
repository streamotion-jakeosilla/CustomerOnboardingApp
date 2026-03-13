import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignaturePad } from "../SignaturePad";
import { describe, expect, it, vi,} from "vitest";

describe("SignaturePad", () => {
  it("renders canvas and clear button", () => {
    render(<SignaturePad />);

    expect(screen.getByLabelText(/signature/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /clear/i })
    ).toBeInTheDocument();
  });

  it("calls onChange when clear button is clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<SignaturePad onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: /clear/i }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("");
  });
});