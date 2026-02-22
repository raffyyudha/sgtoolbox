import { getHandymanFields1, type FieldDef } from "./fields1";
import { getHandymanFields2 } from "./fields2";

export type { FieldDef };

export const getHandymanFields = (toolId: string): FieldDef[] => {
    const r1 = getHandymanFields1(toolId);
    if (r1.length > 0) return r1;
    return getHandymanFields2(toolId);
};
