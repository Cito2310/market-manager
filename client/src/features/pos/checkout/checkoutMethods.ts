// No verificado por humano
import type { PaymentMethod } from "@shared/sales/ticket.schema";
import { PAYMENT_METHODS } from "@shared/sales/ticket.schema";

export const CHECKOUT_METHODS: readonly PaymentMethod[] = PAYMENT_METHODS;

export const CUSTOMER_PICKER_ID = "checkout-customer";
