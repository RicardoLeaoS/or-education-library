import { render, screen } from "@testing-library/react";
import React from "react";
import { copy } from "@copy";
import { PremiumPlans } from "@components/sections/PremiumPlans";

describe("PremiumPlans", () => {
  it("renders premium plans with CTA labels", () => {
    render(<PremiumPlans />);

    expect(screen.getByText(copy.premium!.headline)).toBeInTheDocument();
    copy.premium!.plans.forEach((plan) => {
      expect(screen.getByText(plan.title)).toBeInTheDocument();
      expect(screen.getByRole("link", { name: plan.ctaLabel })).toBeInTheDocument();
    });
  });
});
