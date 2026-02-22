import { getMovingFields1, type FieldDef } from "./fields1";
import { getMovingFields2 } from "./fields2";

export type { FieldDef };

export const getMovingFields = (toolId: string): FieldDef[] => {
    const r1 = getMovingFields1(toolId);
    if (r1.length > 0) return r1;
    return getMovingFields2(toolId);
};
