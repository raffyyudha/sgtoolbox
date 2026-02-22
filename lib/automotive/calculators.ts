import { ownershipCalc } from "./calc-ownership";
import { drivingCalc } from "./calc-driving-maintain";
import { miscPhrCalc } from "./calc-misc-phv";

export const autoCalculators: Record<string, (i: any) => any> = {
    ...ownershipCalc,
    ...drivingCalc,
    ...miscPhrCalc
};
