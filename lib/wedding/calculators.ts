export { budgetCalc, venueCalc } from "./calc-budget-venue";
export { cateringCalc, photoCalc } from "./calc-catering-photo";
export { bridalCalc, decorCalc } from "./calc-bridal-decor";
export { inviteCalc, entertainCalc } from "./calc-invite-entertain";
export { logisticsCalc, honeymoonCalc } from "./calc-logistics-honeymoon";

import { budgetCalc, venueCalc } from "./calc-budget-venue";
import { cateringCalc, photoCalc } from "./calc-catering-photo";
import { bridalCalc, decorCalc } from "./calc-bridal-decor";
import { inviteCalc, entertainCalc } from "./calc-invite-entertain";
import { logisticsCalc, honeymoonCalc } from "./calc-logistics-honeymoon";

export const weddingCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "budget": budgetCalc,
    "venue": venueCalc,
    "catering": cateringCalc,
    "photo": photoCalc,
    "bridal": bridalCalc,
    "decor": decorCalc,
    "invitation": inviteCalc,
    "entertainment": entertainCalc,
    "logistics": logisticsCalc,
    "honeymoon": honeymoonCalc,
};
