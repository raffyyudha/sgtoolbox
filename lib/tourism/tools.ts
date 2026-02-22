import {
    Ticket, Trees, Calendar, Smile, MapPin, Watch, Ship, Music, Utensils
} from "lucide-react";

export const tourismToolsData = [
    {
        id: "attr-tickets",
        title: "Turisme & Hiburan Lokal",
        description: "Optimalkan tiket atraksi, jadwal fery, dan reservasi BBQ.",
        icon: Ticket,
        items: [
            { id: "sentosa-bundle", title: "Sentosa Bundle Calc", desc: "Hitung total tiket USS + Aquarium + Luge.", icon: Ticket, href: "/tools/tourism/sentosa-bundle" },
            { id: "zoo-bird-opt", title: "Zoo/Bird Paradise Optimizer", desc: "Optimalkan tiket Mandai Wildlife.", icon: Trees, href: "/tools/tourism/zoo-bird-opt" },
            { id: "gbtb-event", title: "Gardens by the Bay Events", desc: "Kalender event Supertree Grove & Cloud Forest.", icon: Calendar, href: "/tools/tourism/gbtb-event" },
            { id: "bbq-booking", title: "BBQ Pit Booking", desc: "Cek ketersediaan pit NParks (ECP/Pasir Ris).", icon: Smile, href: "/tools/tourism/bbq-booking" },
            { id: "free-museum", title: "Museum Free Entry", desc: "Cek kelayakan gratis masuk museum SG.", icon: MapPin, href: "/tools/tourism/free-museum" },
            { id: "night-safari", title: "Night Safari Timing", desc: "Pilih slot waktu tram safari terbaik.", icon: Watch, href: "/tools/tourism/night-safari" },
            { id: "hiking-trail", title: "Hiking Trail Estimator", desc: "Estimasi waktu & kesulitan MacRitchie/Bukit Timah.", icon: Trees, href: "/tools/tourism/hiking-trail" },
            { id: "bin-ferry", title: "Pulau Ubin Ferry Schedule", desc: "Cek jadwal & biaya bumboat Changi.", icon: Ship, href: "/tools/tourism/bin-ferry" },
            { id: "concert-seat", title: "Concert Seat Preview", desc: "Preview view panggung National Stadium/Indoor Stadium.", icon: Music, href: "/tools/tourism/concert-seat" },
            { id: "buffet-promo", title: "Buffet Price & Promo", desc: "Kalender promo 1-for-1 buffet hotel.", icon: Utensils, href: "/tools/tourism/buffet-promo" },
        ]
    }
];

// --------------------------------------------------------------------------------

import {
    Map, Smartphone, CloudRain, Trash2, Banknote
} from "lucide-react";

export const miscToolsData = [
    {
        id: "misc-utility",
        title: "Utility Lain-lain",
        description: "Alat mikro data untuk kebutuhan spesifik.",
        icon: Map,
        items: [
            { id: "postal-district", title: "Postal Code -> District", desc: "Konversi 6 digit kode pos ke distrik properti (D09/D10).", icon: Map, href: "/tools/misc/postal-district" },
            { id: "singpass-check", title: "Singpass Device Check", desc: "Cek kompatibilitas HP dengan aplikasi Singpass.", icon: Smartphone, href: "/tools/misc/singpass-check" },
            { id: "weather-psi", title: "NEA Weather & PSI", desc: "Tracker hujan & jerebu (Haze) real-time.", icon: CloudRain, href: "/tools/misc/weather-psi" },
            { id: "blue-bin", title: "Recycling Bin Finder", desc: "Cari lokasi tong daur ulang biru terdekat.", icon: Trash2, href: "/tools/misc/blue-bin" },
            { id: "exchange-rate", title: "Currency Exchange Tracker", desc: "Catat rate SGD ke MYR/IDR manual.", icon: Banknote, href: "/tools/misc/exchange-rate" },
        ]
    }
];
