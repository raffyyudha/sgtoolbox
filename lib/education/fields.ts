import { getEduFields1, type FieldDef } from "./fields1";
import { getEduFields2 } from "./fields2";

export type { FieldDef };

export const getEduFields = (toolId: string): FieldDef[] => {
    const r1 = getEduFields1(toolId);
    if (r1.length > 0) return r1;
    return getEduFields2(toolId);
};
