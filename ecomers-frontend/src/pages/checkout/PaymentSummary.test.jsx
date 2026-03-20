import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import PaymentSummary from "./PaymentSummary";
import axios from "axios";

vi.mock("axios");

describe("Payment Summary component", () => {
  let loadeCart, paymentSummary, user;
  beforeEach(() => {
    paymentSummary = {
      totalItems: 3,
      productCostCents: 4275,
      shippingCostCents: 499,
      totalCostBeforeTaxCents: 4774,
      taxCents: 477,
      totalCostCents: 5251,
    };
    loadeCart = vi.fn();
    user = userEvent.setup();
  });
  it("display the correcy detals", () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadeCart={loadeCart} />
      </MemoryRouter>,
    );
    expect(screen.getByText("Items (3):")).toBeInTheDocument();
    expect(
      within(screen.getByTestId("payment-summary-product-cost")).getByText(
        "$42.75",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("payment-summary-shipping-cost"),
    ).toHaveTextContent("$4.99");
    expect(
      screen.getByTestId("payment-summary-total-before-tax"),
    ).toHaveTextContent("$47.74");
    expect(screen.getByTestId("payment-summary-tax")).toHaveTextContent(
      "$4.77",
    );
    expect(screen.getByTestId("payment-summary-total")).toHaveTextContent(
      "$52.51",
    );
  });
  it("place an order", async () => {
    const Location = () => {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    };
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadeCart={loadeCart} />
        <Location />
      </MemoryRouter>,
    );
    const placeOrderButton = screen.getByTestId("place-order-button");
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith("/api/orders");
    expect(loadeCart).toHaveBeenCalled();
    expect(screen.getByTestId("url-path")).toHaveTextContent("/orders");
  });
});
