import { getPetFields1, type FieldDef } from "./fields1";
import { getPetFields2 } from "./fields2";

export type { FieldDef };

export const getPetFields = (toolId: string): FieldDef[] => {
    const r1 = getPetFields1(toolId);
    if (r1.length > 0) return r1;
    return getPetFields2(toolId);
};
