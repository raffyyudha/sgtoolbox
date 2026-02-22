import { getWeddingFields1, type FieldDef } from "./fields1";
import { getWeddingFields2 } from "./fields2";

export type { FieldDef };

export const getWeddingFields = (toolId: string): FieldDef[] => {
    const r1 = getWeddingFields1(toolId);
    if (r1.length > 0) return r1;
    return getWeddingFields2(toolId);
};
