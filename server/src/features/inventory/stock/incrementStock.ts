// No verificado por humano
import { QUANTITY_DECIMALS } from "./roundQuantity.js";

export const incrementStock = (quantity: number) => [
    { $set: { "inventory.stock": { $round: [{ $add: ["$inventory.stock", quantity] }, QUANTITY_DECIMALS] } } }
];
