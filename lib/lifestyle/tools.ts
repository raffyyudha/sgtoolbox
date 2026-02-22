import {
    Gift, DollarSign, Dumbbell, Film, Utensils, Beer,
    Hotel, Flower2, Box, Calendar, Library, Users, Search
} from "lucide-react";

export const lifestyleToolsData = [
    {
        id: "lifestyle-consumption",
        title: "Gaya Hidup & Konsumsi",
        description: "Ang Bao rates, CDC Vouchers, dan promosi makan.",
        icon: Gift,
        items: [
            { id: "angbao-rates", title: "Wedding Ang Bao Generator", desc: "Cek rate angpao hotel di SG (Siang/Malam/Akhir Pekan).", icon: Gift, href: "/tools/lifestyle/angbao-rates" },
            { id: "cdc-merchant", title: "CDC Voucher Merchant", desc: "Cari toko/hawker yang terima CDC vaucher di dekatmu.", icon: DollarSign, href: "/tools/lifestyle/cdc-merchant" },
            { id: "gym-price", title: "Gym Membership Price", desc: "Bandingkan harga bulanan Anytime Fitness vs ActiveSG.", icon: Dumbbell, href: "/tools/lifestyle/gym-price" },
            { id: "movie-ticket", title: "Movie Ticket Price", desc: "Bandingkan GV vs Shaw vs Cathay (termasuk promo kartu kredit).", icon: Film, href: "/tools/lifestyle/movie-ticket" },
            { id: "dining-promo", title: "Dining Promo Finder", desc: "Cari tumpukan diskon Chope/Burpple/Entertainer.", icon: Utensils, href: "/tools/lifestyle/dining-promo" },
            { id: "supermarket-price", title: "Unit Price Comparison", desc: "Bandingkan harga per gram/liter di FairPrice/Cold Storage.", icon: Search, href: "/tools/lifestyle/supermarket-price" },
            { id: "alcohol-tax", title: "Alcohol Tax Calc", desc: "Hitung bea cukai alkohol (Duty + GST) saat bawa masuk SG.", icon: Beer, href: "/tools/lifestyle/alcohol-tax" },
            { id: "staycation-deal", title: "Staycation Optimizer", desc: "Cari hotel deal terbaik dengan penggunaan SRV (jika ada).", icon: Hotel, href: "/tools/lifestyle/staycation-deal" },
            { id: "pet-grooming", title: "Pet Grooming Rates", desc: "Bandingkan harga grooming anjing/kucing.", icon: Users, href: "/tools/lifestyle/pet-grooming" },
            { id: "flower-delivery", title: "Flower Delivery Tracker", desc: "Cek ongkir dan kecepatan pengiriman bunga.", icon: Flower2, href: "/tools/lifestyle/flower-delivery" },
            { id: "sub-box", title: "Subscription Box Compare", desc: "Bandingkan kopi/kosmetik subscription box.", icon: Box, href: "/tools/lifestyle/sub-box" },
            { id: "holiday-planner", title: "Long Weekend Planner", desc: "Optimalkan cuti tahunan dengan tanggal merah SG.", icon: Calendar, href: "/tools/lifestyle/holiday-planner" },
            { id: "library-book", title: "Library Book Finder", desc: "Cek ketersediaan buku di NLB terdekat.", icon: Library, href: "/tools/lifestyle/library-book" },
            { id: "cc-course", title: "CC Course Fee Tracker", desc: "Cek harga kursus di Community Club (PA).", icon: Users, href: "/tools/lifestyle/cc-course" },
        ]
    }
];
