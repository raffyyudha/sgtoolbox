export { hairCalc, nailCalc } from "./calc-hair-nails";
export { facialCalc, massageCalc } from "./calc-facial-massage";
export { lashBrowCalc, hairRemovalCalc } from "./calc-lash-removal";
export { makeupCalc, mensCalc } from "./calc-makeup-mens";
export { bodyCalc, packageCalc } from "./calc-body-packages";

import { hairCalc, nailCalc } from "./calc-hair-nails";
import { facialCalc, massageCalc } from "./calc-facial-massage";
import { lashBrowCalc, hairRemovalCalc } from "./calc-lash-removal";
import { makeupCalc, mensCalc } from "./calc-makeup-mens";
import { bodyCalc, packageCalc } from "./calc-body-packages";

export const beautyCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "hair": hairCalc,
    "nails": nailCalc,
    "facial": facialCalc,
    "massage": massageCalc,
    "lash-brow": lashBrowCalc,
    "hair-removal": hairRemovalCalc,
    "makeup": makeupCalc,
    "mens": mensCalc,
    "body": bodyCalc,
    "packages": packageCalc,
};
