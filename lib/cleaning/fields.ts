import { getCleaningFields1, type FieldDef } from "./fields1";
import { getCleaningFields2 } from "./fields2";

export type { FieldDef };

export const getCleaningFields = (toolId: string): FieldDef[] => {
    const r1 = getCleaningFields1(toolId);
    if (r1.length > 0) return r1;
    return getCleaningFields2(toolId);
};
