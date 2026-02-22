import { autoFields1 } from "./fields1";
import { autoFields2 } from "./fields2";
import { FormField } from "@/types";

export function getAutoFields(toolId: string): FormField[] {
    const allFields = { ...autoFields1, ...autoFields2 };
    return allFields[toolId] || []; // Return empty if not found (or basic fields)
}
