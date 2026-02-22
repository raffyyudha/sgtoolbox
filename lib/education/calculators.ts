export { tuitionCostCalc, enrichmentCalc } from "./calc-tuition-enrichment";
export { preschoolCalc, studyPlanCalc } from "./calc-preschool-study";
export { suppliesCalc, transportCalc } from "./calc-supplies-transport";
export { activitiesCalc, tutorBizCalc } from "./calc-activities-tutor";
export { onlineCalc, eduBudgetCalc } from "./calc-online-budget";

import { tuitionCostCalc, enrichmentCalc } from "./calc-tuition-enrichment";
import { preschoolCalc, studyPlanCalc } from "./calc-preschool-study";
import { suppliesCalc, transportCalc } from "./calc-supplies-transport";
import { activitiesCalc, tutorBizCalc } from "./calc-activities-tutor";
import { onlineCalc, eduBudgetCalc } from "./calc-online-budget";

export const eduCalculatorMap: Record<string, Record<string, (inputs: any) => any>> = {
    "tuition-cost": tuitionCostCalc,
    "enrichment": enrichmentCalc,
    "preschool": preschoolCalc,
    "study-plan": studyPlanCalc,
    "supplies": suppliesCalc,
    "transport": transportCalc,
    "activities": activitiesCalc,
    "tutor-biz": tutorBizCalc,
    "online": onlineCalc,
    "edu-budget": eduBudgetCalc,
};
