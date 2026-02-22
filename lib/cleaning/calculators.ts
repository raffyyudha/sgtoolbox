export { homeCleanCalc, deepCleanCalc } from "./calc-home";
export { postRenoCalc, officeCleanCalc } from "./calc-reno-office";
export { upholsteryCalc, kitchenCleanCalc } from "./calc-upholstery-kitchen";
export { exteriorCalc, laundryCalc } from "./calc-exterior-laundry";
export { pestCalc, suppliesCalc } from "./calc-pest-supplies";

import { homeCleanCalc, deepCleanCalc } from "./calc-home";
import { postRenoCalc, officeCleanCalc } from "./calc-reno-office";
import { upholsteryCalc, kitchenCleanCalc } from "./calc-upholstery-kitchen";
import { exteriorCalc, laundryCalc } from "./calc-exterior-laundry";
import { pestCalc, suppliesCalc } from "./calc-pest-supplies";

export const cleaningCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "home-clean": homeCleanCalc,
    "deep-clean": deepCleanCalc,
    "post-reno": postRenoCalc,
    "office-clean": officeCleanCalc,
    "upholstery": upholsteryCalc,
    "kitchen-clean": kitchenCleanCalc,
    "exterior": exteriorCalc,
    "laundry": laundryCalc,
    "pest": pestCalc,
    "supplies": suppliesCalc,
};
