import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { leadSubmissionSchema } from "@validators";
import { LeadForm } from "@components/sections/LeadForm";

describe("LeadForm validation", () => {
  it("rejects payload without consent", () => {
    const result = leadSubmissionSchema.safeParse({
      fullName: "Ana Costa",
      email: "ana@universidade.edu",
      organization: "Universidade XPTO",
      interest: "course-edition",
      notes: "",
      consent: false,
      source: "test"
    });

    expect(result.success).toBe(false);
  });

  it("shows error messages when submitting vazio", async () => {
    render(<LeadForm />);

    const submit = screen.getByRole("button", { name: /enviar/i });
    fireEvent.click(submit);

    await waitFor(() => {
      expect(screen.getByText(/Algo deu errado/)).toBeInTheDocument();
      expect(screen.getByText(/Informe nome completo/)).toBeInTheDocument();
      expect(screen.getByText(/Digite um e-mail válido/)).toBeInTheDocument();
      expect(screen.getByText(/É necessário aceitar o contato/)).toBeInTheDocument();
    });
  });
});
