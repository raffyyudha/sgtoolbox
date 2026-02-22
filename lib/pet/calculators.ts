export { groomingCalc, boardingCalc } from "./calc-grooming-boarding";
export { foodCalc, suppliesCalc } from "./calc-food-supplies";
export { trainingCalc, petTransportCalc } from "./calc-training-transport";
export { adoptionCalc, activitiesCalc } from "./calc-adoption-activities";
export { petBizCalc, petBudgetCalc } from "./calc-biz-budget";

import { groomingCalc, boardingCalc } from "./calc-grooming-boarding";
import { foodCalc, suppliesCalc } from "./calc-food-supplies";
import { trainingCalc, petTransportCalc } from "./calc-training-transport";
import { adoptionCalc, activitiesCalc } from "./calc-adoption-activities";
import { petBizCalc, petBudgetCalc } from "./calc-biz-budget";

export const petCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "grooming": groomingCalc,
    "boarding": boardingCalc,
    "food": foodCalc,
    "supplies": suppliesCalc,
    "training": trainingCalc,
    "pet-transport": petTransportCalc,
    "adoption": adoptionCalc,
    "activities": activitiesCalc,
    "pet-biz": petBizCalc,
    "pet-budget": petBudgetCalc,
};
