import { bizFields1 } from "./fields1";
import { bizFields2 } from "./fields2";
import { FormField } from "@/types";

export function getBizFields(toolId: string): FormField[] {
    const allFields = { ...bizFields1, ...bizFields2 };
    return allFields[toolId] || [];
}
