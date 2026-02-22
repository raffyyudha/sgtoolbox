/**
 * Shared types — re-exported so legacy `@/types` imports resolve.
 */

export type FormField = {
    id?: string;
    name?: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: number;
    options?: any[];
    defaultValue?: any;
    min?: number;
    max?: number;
    help?: string;
};
