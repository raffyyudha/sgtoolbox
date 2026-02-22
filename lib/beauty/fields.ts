import { getBeautyFields1, type FieldDef } from "./fields1";
import { getBeautyFields2 } from "./fields2";

export type { FieldDef };

export const getBeautyFields = (toolId: string): FieldDef[] => {
    const r1 = getBeautyFields1(toolId);
    if (r1.length > 0) return r1;
    return getBeautyFields2(toolId);
};
