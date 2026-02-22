import {
    Briefcase, Calendar, Clock, Building, Users, FileText, CheckSquare,
    Calculator, Laptop, Coffee, MapPin, Award
} from "lucide-react";

export const employmentToolsData = [
    {
        id: "employment-ops",
        title: "Ketenagakerjaan & Kantor",
        description: "Operasional HR, cuti, dan produktivitas kerja.",
        icon: Briefcase,
        items: [
            { id: "annual-leave", title: "Annual Leave Calculator", desc: "Hitung prorate cuti tahunan (MOM).", icon: Calendar, href: "/tools/employment/annual-leave" },
            { id: "overtime-pay", title: "Overtime (OT) Pay Calc", desc: "Hitung 1.5x atau 2.0x jam lembur kerja.", icon: Clock, href: "/tools/employment/overtime-pay" },
            { id: "notice-period", title: "Notice Period Finder", desc: "Kapan hari terakhir kerja saya?", icon: Calendar, href: "/tools/employment/notice-period" },
            { id: "coworking-rate", title: "Co-working Daily Rate", desc: "Bandingkan WeWork vs JustCo rate harian/bulanan.", icon: Building, href: "/tools/employment/coworking-rate" },
            { id: "incorp-checklist", title: "Incorp Document Checklist", desc: "Daftar dokumen wajib ACRA.", icon: FileText, href: "/tools/employment/incorp-checklist" },
            { id: "biz-name-check", title: "Business Name Checker", desc: "Cek ketersediaan nama PT/LLP di ACRA (Simulasi).", icon: CheckSquare, href: "/tools/employment/biz-name-check" },
            { id: "office-sqft", title: "Office Space Planner", desc: "Hitung kebutuhan luas kantor per karyawan.", icon: Calculator, href: "/tools/employment/office-sqft" },
            { id: "part-time-pay", title: "Part-time Salary Prorata", desc: "Hitung gaji paruh waktu sesuai hari kerja.", icon: Calculator, href: "/tools/employment/part-time-pay" },
            { id: "intern-allowance", title: "Internship Allowance", desc: "Benchmark uang saku magang di SG.", icon: Award, href: "/tools/employment/intern-allowance" },
            { id: "meeting-room", title: "Meeting Room Cost", desc: "Bandingkan sewa ruang rapat per jam.", icon: Users, href: "/tools/employment/meeting-room" },
            { id: "corp-gift", title: "Corporate Gift Estimator", desc: "Budgeting souvenir/hadiah klien.", icon: Gift, href: "/tools/employment/corp-gift" },
            { id: "nomad-visa", title: "Digital Nomad Visa Check", desc: "Cek kriteria M-Pass/EntrePass.", icon: Globe, href: "/tools/employment/nomad-visa" },
            { id: "prod-grant", title: "SME Productivity Grant", desc: "Cek kelayakan subsidi produktivitas (PSG).", icon: Zap, href: "/tools/employment/prod-grant" },
            { id: "wfh-stipend", title: "WFH Stipend Calc", desc: "Hitung tunjangan listrik/internet WFH.", icon: Remote, href: "/tools/employment/wfh-stipend" },
            { id: "event-space", title: "Event Space Capacity", desc: "Kapasitas vs Harga sewa venue acara.", icon: Users, href: "/tools/employment/event-space" },
        ]
    }
];

// Helper icons needed imports
import { Globe, Zap, Gift, Monitor as Remote } from "lucide-react";
