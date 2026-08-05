import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from "vitest";
import { createLead } from "../api/leads";
import { LeadForm } from "./LeadForm";

vi.mock("../api/leads", () => ({
  createLead: vi.fn(),

  ApiError: class ApiError extends Error {
    fieldErrors?: Record<string, string>;

    constructor(
      message: string,
      fieldErrors?: Record<string, string>,
    ) {
      super(message);
      this.fieldErrors = fieldErrors;
    }
  },
}));

const mockedCreateLead = vi.mocked(createLead);

describe("LeadForm", () => {
  beforeEach(() => {
    mockedCreateLead.mockReset();
  });

  test("shows validation errors and does not submit an empty form", async () => {
    const user = userEvent.setup();
    const onLeadCreated = vi.fn();

    render(
      <LeadForm onLeadCreated={onLeadCreated} />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /register interest/i,
      }),
    );

    expect(
      await screen.findByText("Name is required"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Email is required"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Select at least one service"),
    ).toBeInTheDocument();

    expect(mockedCreateLead).not.toHaveBeenCalled();
    expect(onLeadCreated).not.toHaveBeenCalled();
  });
});