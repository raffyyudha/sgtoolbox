import { salaryCalc } from "./calc-salary";
import { cpfTaxCalc } from "./calc-cpf-tax";
import { miscBizCalc } from "./calc-misc-biz";

export const businessCalculators: Record<string, (i: any) => any> = {
    ...salaryCalc,
    ...cpfTaxCalc,
    ...miscBizCalc
};
