/**
 * Singapore Locations Data
 * Used for pSEO location-based pages
 */

export interface SGLocation {
    id: string;
    name: string;
    region: string;
}

export const sgLocations: SGLocation[] = [
    // Central
    { id: "orchard", name: "Orchard", region: "Central" },
    { id: "bugis", name: "Bugis", region: "Central" },
    { id: "tanjong-pagar", name: "Tanjong Pagar", region: "Central" },
    { id: "raffles-place", name: "Raffles Place", region: "Central" },
    { id: "chinatown", name: "Chinatown", region: "Central" },
    { id: "dhoby-ghaut", name: "Dhoby Ghaut", region: "Central" },
    { id: "marina-bay", name: "Marina Bay", region: "Central" },
    { id: "clarke-quay", name: "Clarke Quay", region: "Central" },
    { id: "lavender", name: "Lavender", region: "Central" },
    { id: "little-india", name: "Little India", region: "Central" },
    { id: "novena", name: "Novena", region: "Central" },
    { id: "bishan", name: "Bishan", region: "Central" },
    { id: "toa-payoh", name: "Toa Payoh", region: "Central" },
    { id: "ang-mo-kio", name: "Ang Mo Kio", region: "Central" },
    { id: "serangoon", name: "Serangoon", region: "Central" },

    // East
    { id: "tampines", name: "Tampines", region: "East" },
    { id: "bedok", name: "Bedok", region: "East" },
    { id: "pasir-ris", name: "Pasir Ris", region: "East" },
    { id: "katong", name: "Katong", region: "East" },
    { id: "paya-lebar", name: "Paya Lebar", region: "East" },
    { id: "changi", name: "Changi", region: "East" },
    { id: "simei", name: "Simei", region: "East" },
    { id: "eunos", name: "Eunos", region: "East" },

    // West
    { id: "jurong-east", name: "Jurong East", region: "West" },
    { id: "jurong-west", name: "Jurong West", region: "West" },
    { id: "clementi", name: "Clementi", region: "West" },
    { id: "buona-vista", name: "Buona Vista", region: "West" },
    { id: "one-north", name: "One-North", region: "West" },
    { id: "dover", name: "Dover", region: "West" },
    { id: "bukit-batok", name: "Bukit Batok", region: "West" },
    { id: "choa-chu-kang", name: "Choa Chu Kang", region: "West" },

    // North
    { id: "woodlands", name: "Woodlands", region: "North" },
    { id: "yishun", name: "Yishun", region: "North" },
    { id: "sembawang", name: "Sembawang", region: "North" },
    { id: "admiralty", name: "Admiralty", region: "North" },
    { id: "sengkang", name: "Sengkang", region: "North-East" },
    { id: "punggol", name: "Punggol", region: "North-East" },
    { id: "hougang", name: "Hougang", region: "North-East" },
    { id: "kovan", name: "Kovan", region: "North-East" },

    // South
    { id: "harbourfront", name: "HarbourFront", region: "South" },
    { id: "tiong-bahru", name: "Tiong Bahru", region: "South" },
    { id: "queenstown", name: "Queenstown", region: "South" },
    { id: "bukit-merah", name: "Bukit Merah", region: "South" },
];
