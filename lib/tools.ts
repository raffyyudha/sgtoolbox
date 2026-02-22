import { LucideIcon, Home, Zap, Droplets, Construction, Shield, Truck, Car, Package, Briefcase, Laptop, Printer, ShoppingBag, Music, Plane, Heart, Dog, Microscope, GraduationCap, Clock, Info, Anchor, Coffee, Settings, Utensils, Brush, Move, Pencil, Globe, Calculator, Users, Building, Wrench as ToolIcon } from 'lucide-react';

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

import { propertyphysicalItems } from './property-physical/tools';
import { cleaningItems } from './cleaning/tools';
import { logisticsautoItems } from './logistics-auto/tools';
import { businesstechItems } from './business-tech/tools';
import { lifestylewellnessItems } from './lifestyle-wellness/tools';
import { educationhobbyItems } from './education-hobby/tools';
import { environmentalpetItems } from './environmental-pet/tools';
import { eventstourismItems } from './events-tourism/tools';
import { microutilityItems } from './micro-utility/tools';
import { maritimespecializedItems } from './maritime-specialized/tools';

export const toolsData: Category[] = [
  {
    id: 'property-physical',
    title: 'Property & Physical',
    description: 'Home maintenance, structural repairs, and hardware services.',
    icon: Home,
    items: propertyphysicalItems
  },
  {
    id: 'cleaning',
    title: 'Cleaning & Sanitation',
    description: 'Professional cleaning, waste disposal, and sanitation services.',
    icon: Brush,
    items: cleaningItems
  },
  {
    id: 'logistics-auto',
    title: 'Logistics & Auto',
    description: 'Moving services, vehicle care, and industrial logistics.',
    icon: Truck,
    items: logisticsautoItems
  },
  {
    id: 'business-tech',
    title: 'Business & Tech',
    description: 'B2B services, IT support, and digital admin automation.',
    icon: Briefcase,
    items: businesstechItems
  },
  {
    id: 'lifestyle-wellness',
    title: 'Lifestyle & Wellness',
    description: 'Personal care, hobby maintenance, and smart home wellness.',
    icon: Heart,
    items: lifestylewellnessItems
  },
  {
    id: 'education-hobby',
    title: 'Education & Hobby',
    description: 'Academic tuition, skills training, and creative hobby tools.',
    icon: GraduationCap,
    items: educationhobbyItems
  },
  {
    id: 'environmental-pet',
    title: 'Environmental & Pet',
    description: 'Pest control, eco-maintenance, and advanced pet care.',
    icon: Dog,
    items: environmentalpetItems
  },
  {
    id: 'events-tourism',
    title: 'Events & Tourism',
    description: 'Event production, festive services, and F&B operations.',
    icon: Utensils,
    items: eventstourismItems
  },
  {
    id: 'micro-utility',
    title: 'Micro & Utility',
    description: 'Local directory finders, data tools, and community info.',
    icon: Info,
    items: microutilityItems
  },
  {
    id: 'maritime-specialized',
    title: 'Maritime & Specialized',
    description: 'Maritime technical services and specialized industrial repair.',
    icon: Anchor,
    items: maritimespecializedItems
  },
];
