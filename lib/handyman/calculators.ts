export { paintingCalc, carpentryCalc } from "./calc-painting-carpentry";
export { electricalCalc, plumbingCalc } from "./calc-electrical-plumbing";
export { flooringCalc, windowCalc } from "./calc-flooring-window";
export { smartHomeCalc, airconCalc } from "./calc-smart-aircon";
export { handymanCalc, materialCalc } from "./calc-misc-material";

import { paintingCalc, carpentryCalc } from "./calc-painting-carpentry";
import { electricalCalc, plumbingCalc } from "./calc-electrical-plumbing";
import { flooringCalc, windowCalc } from "./calc-flooring-window";
import { smartHomeCalc, airconCalc } from "./calc-smart-aircon";
import { handymanCalc, materialCalc } from "./calc-misc-material";

export const handymanCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "painting": paintingCalc,
    "carpentry": carpentryCalc,
    "electrical": electricalCalc,
    "plumbing": plumbingCalc,
    "flooring": flooringCalc,
    "window": windowCalc,
    "smarthome": smartHomeCalc,
    "aircon": airconCalc,
    "handyman": handymanCalc,
    "materials": materialCalc,
};
