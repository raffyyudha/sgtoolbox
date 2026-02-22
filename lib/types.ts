import { LucideIcon } from 'lucide-react';

export interface ToolItem {
    id: string;
    title: string;
    desc: string;
    href: string;
    icon?: any;
}

export interface Category {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    items: ToolItem[];
}
