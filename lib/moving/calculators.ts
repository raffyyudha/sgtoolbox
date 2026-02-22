export { movingCostCalc, packingCalc } from "./calc-cost-packing";
export { storageCalc, furnitureCalc } from "./calc-storage-furniture";
export { adminCalc, transportCalc } from "./calc-admin-transport";
export { internationalCalc, preMoveCalc } from "./calc-intl-premove";
export { postMoveCalc, specialCalc } from "./calc-postmove-special";

import { movingCostCalc, packingCalc } from "./calc-cost-packing";
import { storageCalc, furnitureCalc } from "./calc-storage-furniture";
import { adminCalc, transportCalc } from "./calc-admin-transport";
import { internationalCalc, preMoveCalc } from "./calc-intl-premove";
import { postMoveCalc, specialCalc } from "./calc-postmove-special";

export const movingCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "moving-cost": movingCostCalc,
    "packing": packingCalc,
    "storage": storageCalc,
    "furniture": furnitureCalc,
    "admin": adminCalc,
    "transport": transportCalc,
    "international": internationalCalc,
    "pre-move": preMoveCalc,
    "post-move": postMoveCalc,
    "special": specialCalc,
};
