import {
    ShoppingCart, Truck, ExternalLink, Calculator, Percent, Package,
    Clock, Globe, DollarSign, RefreshCw, Archive, BarChart
} from "lucide-react";

export const ecommerceToolsData = [
    {
        id: "ecommerce-logistics",
        title: "E-commerce & Logistik",
        description: "Kalkulator fee seller, ongkir, dan margin toko online.",
        icon: ShoppingCart,
        items: [
            { id: "shopee-fee", title: "Shopee SG Seller Fee", desc: "Hitung biaya transaksi & komisi Shopee.", icon: ShoppingCart, href: "/tools/ecommerce/shopee-fee" },
            { id: "lazada-commission", title: "Lazada SG Commission", desc: "Cek potongan fee Lazada untuk seller.", icon: Percent, href: "/tools/ecommerce/lazada-commission" },
            { id: "tiktok-margin", title: "TikTok Shop Margin", desc: "Hitung profit bersih jualan di TikTok Shop.", icon: BarChart, href: "/tools/ecommerce/tiktok-margin" },
            { id: "singpost-fee", title: "SingPost Postage Fee", desc: "Cek tarif pos surat/paket lokal & internasional.", icon: Truck, href: "/tools/ecommerce/singpost-fee" },
            { id: "ninjavan-qxpress", title: "NinjaVan vs Qxpress", desc: "Bandingkan harga kurir last-mile.", icon: Package, href: "/tools/ecommerce/ninjavan-qxpress" },
            { id: "forwarder-tracker", title: "Intl. Shipping Forwarder", desc: "Tracking ezbuy/vPost/Buyandship.", icon: Globe, href: "/tools/ecommerce/forwarder-tracker" },
            { id: "dropship-profit", title: "Dropshipping Profit", desc: "Hitung margin dropship (COGS vs Sale Price).", icon: DollarSign, href: "/tools/ecommerce/dropship-profit" },
            { id: "gst-calc", title: "GST 9% Price Calc", desc: "Hitung harga setelah/sebelum GST 9%.", icon: Calculator, href: "/tools/ecommerce/gst-calc" },
            { id: "amazon-history", title: "Amazon SG Price History", desc: "Cek riwayat harga produk Amazon SG.", icon: Clock, href: "/tools/ecommerce/amazon-history" },
            { id: "voucher-stack", title: "Voucher Stacking Value", desc: "Hitung total diskon dari tumpukan voucher.", icon: Percent, href: "/tools/ecommerce/voucher-stack" },
            { id: "food-delivery", title: "Food Delivery Fee", desc: "Bandingkan ongkir GrabFood vs Foodpanda.", icon: Truck, href: "/tools/ecommerce/food-delivery" },
            { id: "volumetric-weight", title: "Volumetric Weight Calc", desc: "Hitung berat volume paket (PxLxT/5000).", icon: Package, href: "/tools/ecommerce/volumetric-weight" },
            { id: "return-policy", title: "Return Policy Checker", desc: "Cek kebijakan retur toko online SG.", icon: RefreshCw, href: "/tools/ecommerce/return-policy" },
            { id: "bnpl-tracker", title: "BNPL Schedule Tracker", desc: "Jadwal bayar Atome/ShopBack PayLater.", icon: Clock, href: "/tools/ecommerce/bnpl-tracker" },
            { id: "warehouse-sale", title: "SG Warehouse Sale", desc: "Kalender obral gudang di Singapura.", icon: Archive, href: "/tools/ecommerce/warehouse-sale" },
        ]
    }
];
