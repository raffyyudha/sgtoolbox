import {
    Car, Truck, ParkingCircle, DollarSign, MapPin, Zap, Fuel, Activity,
    Timer, Bus, Ticket, Bike, Navigation, Calculator, Calendar, Repeat
} from "lucide-react";

export const transportToolsData = [
    {
        id: "transport",
        title: "Transportasi & Otomotif",
        description: "Ongkos jalan, parkir, dan biaya operasional kendaraan.",
        icon: Car,
        items: [
            { id: "coe-predictor", title: "COE Price Predictor", desc: "Prediksi harga COE berikutnya berdasarkan tren kuota.", icon: Activity, href: "/tools/transport/coe-predictor" },
            { id: "erp-checker", title: "ERP Gantry Price Checker", desc: "Cek tarif ERP berdasarkan waktu dan lokasi gantry.", icon: MapPin, href: "/tools/transport/erp-checker" },
            { id: "parking-cbd", title: "Parking Fee Comparison (CBD)", desc: "Bandingkan tarif parkir mall & gedung di CBD.", icon: ParkingCircle, href: "/tools/transport/parking-cbd" },
            { id: "season-parking", title: "HDB Season Parking Calc", desc: "Hitung biaya parkir bulanan HDB.", icon: Calendar, href: "/tools/transport/season-parking" },
            { id: "mrt-fare", title: "MRT Travel Time & Fare", desc: "Estimasi waktu dan biaya perjalanan MRT/LRT.", icon: Ticket, href: "/tools/transport/mrt-fare" },
            { id: "school-bus", title: "School Bus Fee Calc", desc: "Estimasi biaya bus sekolah berdasarkan jarak.", icon: Bus, href: "/tools/transport/school-bus" },
            { id: "road-tax", title: "LTA Road Tax Calculator", desc: "Cek pajak jalan berdasarkan CC mesin.", icon: DollarSign, href: "/tools/transport/road-tax" },
            { id: "ev-charging", title: "EV Charging Cost", desc: "Hitung biaya cas mobil listrik (SP/Shell).", icon: Zap, href: "/tools/transport/ev-charging" },
            { id: "petrol-price", title: "Petrol Price Comparison", desc: "Bandingkan harga bensin (Shell vs Caltex vs Esso) dengan diskon.", icon: Fuel, href: "/tools/transport/petrol-price" },
            { id: "car-rental", title: "Car Rental Rate Comparison", desc: "Bandingkan sewa mobil harian (GetGo/BlueSG/Tribecar).", icon: Car, href: "/tools/transport/car-rental" },
            { id: "coe-pqp", title: "COE PQP Calculator", desc: "Hitung Prevailing Quota Premium untuk perpanjangan COE.", icon: Calculator, href: "/tools/transport/coe-pqp" },
            { id: "parf-rebate", title: "PARF/OMV Rebate Calc", desc: "Cek rebate saat deregistrasi kendaraan.", icon: DollarSign, href: "/tools/transport/parf-rebate" },
            { id: "phv-earnings", title: "Private Hire Fee Estimator", desc: "Estimasi potongan komisi Grab/Gojek.", icon: Calculator, href: "/tools/transport/phv-earnings" },
            { id: "bicycle-route", title: "Bicycle Route Tracker", desc: "Cek jarak dan elevasi rute sepeda (PCN).", icon: Bike, href: "/tools/transport/bicycle-route" },
            { id: "depreciation", title: "Used Car Depreciation", desc: "Hitung depresiasi tahunan mobil bekas.", icon: Activity, href: "/tools/transport/depreciation" },
        ]
    }
];
