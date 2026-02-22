export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getWeddingFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== BUDGET (12) =====
        "total-budget": [
            { name: "tier", label: "Wedding Tier", type: "select", options: ["budget", "mid", "premium", "luxury"] },
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "200" },
        ],
        "per-guest-cost": [
            { name: "banquetPerTable", label: "Banquet Price/Table ($)", type: "number", placeholder: "1200" },
            { name: "decorTotal", label: "Decor Total ($)", type: "number", placeholder: "3000" },
            { name: "photoTotal", label: "Photo/Video Total ($)", type: "number", placeholder: "5000" },
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
        ],
        "payment-timeline": [
            { name: "monthsAway", label: "Months Until Wedding", type: "select", options: ["1", "3", "6", "9", "12", "18"] },
        ],
        "savings-goal": [
            { name: "budget", label: "Target Budget ($)", type: "number", placeholder: "30000" },
            { name: "months", label: "Months to Save", type: "number", placeholder: "12" },
            { name: "savings", label: "Current Savings ($)", type: "number", placeholder: "0" },
        ],
        "guest-list-size": [
            { name: "budget", label: "Total Budget ($)", type: "number", placeholder: "30000" },
            { name: "venueMax", label: "Venue Max Capacity", type: "number", placeholder: "300" },
            { name: "perGuestCost", label: "Est. Cost/Guest ($)", type: "number", placeholder: "150" },
        ],
        "vendor-split": [
            { name: "budget", label: "Total Budget ($)", type: "number", placeholder: "30000" },
        ],
        "hotel-vs-restaurant": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
            { name: "hotelRate", label: "Hotel Rate/Table ($)", type: "number", placeholder: "1500" },
            { name: "restRate", label: "Restaurant Rate/Table ($)", type: "number", placeholder: "900" },
        ],
        "rom-cost": [
            { name: "venue", label: "ROM Venue", type: "select", options: ["rom-building", "external-venue", "home"] },
            { name: "flowers", label: "Add Flowers?", type: "checkbox" },
            { name: "photographer", label: "Add Photographer?", type: "checkbox" },
        ],
        "solemnization-cost": [
            { name: "type", label: "Venue Type", type: "select", options: ["church", "mosque", "temple", "garden", "hotel"] },
        ],
        "wedding-timeline": [
            { name: "church", label: "Include Church Ceremony?", type: "checkbox" },
        ],
        "vendor-compare": [
            { name: "vendor1Price", label: "Vendor 1 Price ($)", type: "number", placeholder: "3000" },
            { name: "vendor2Price", label: "Vendor 2 Price ($)", type: "number", placeholder: "3500" },
            { name: "vendor3Price", label: "Vendor 3 Price ($)", type: "number", placeholder: "2800" },
        ],
        "countdown-calc": [
            { name: "monthsAway", label: "Months Until Wedding", type: "select", options: ["1", "3", "6", "9", "12", "18", "24"] },
        ],
        // ===== VENUE (10) =====
        "banquet-price": [
            { name: "tier", label: "Hotel Tier", type: "select", options: ["3-star", "4-star", "5-star", "luxury"] },
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
            { name: "peakSeason", label: "Peak Season?", type: "checkbox" },
        ],
        "venue-capacity": [
            { name: "sqft", label: "Venue Area (sqft)", type: "number", placeholder: "3000" },
        ],
        "table-layout": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
            { name: "style", label: "Table Style", type: "select", options: ["round", "long", "mixed"] },
        ],
        "setup-cost": [
            { name: "type", label: "Venue Type", type: "select", options: ["hotel", "restaurant", "outdoor", "void-deck"] },
        ],
        "void-deck-cost": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "15" },
            { name: "cateringPerTable", label: "Catering/Table ($)", type: "number", placeholder: "500" },
        ],
        "garden-wedding": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "100" },
        ],
        "church-wedding": [
            { name: "churchFee", label: "Church Fee ($)", type: "number", placeholder: "500" },
            { name: "receptionBudget", label: "Reception Budget ($)", type: "number", placeholder: "20000" },
        ],
        "beach-wedding": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "80" },
        ],
        "seating-chart": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
        ],
        "parking-estimate": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
            { name: "valet", label: "Valet Parking?", type: "checkbox" },
        ],
        // ===== CATERING (10) =====
        "fnb-cost": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "200" },
            { name: "cuisine", label: "Cuisine", type: "select", options: ["chinese", "western", "malay", "indian", "mixed"] },
            { name: "courses", label: "Number of Courses", type: "select", options: ["6", "8", "10", "12"] },
        ],
        "cake-servings": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "100" },
        ],
        "drinks-quantity": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "200" },
            { name: "hours", label: "Drinking Hours", type: "number", placeholder: "4" },
        ],
        "dessert-table": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "100" },
        ],
        "cocktail-qty": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "100" },
            { name: "duration", label: "Duration (hours)", type: "select", options: ["1", "1.5", "2"] },
        ],
        "dietary-split": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
            { name: "halalPercent", label: "Halal % Estimate", type: "number", placeholder: "15" },
            { name: "vegPercent", label: "Vegetarian % Estimate", type: "number", placeholder: "10" },
            { name: "otherPercent", label: "Other Dietary %", type: "number", placeholder: "5" },
        ],
        "buffet-cost": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
            { name: "banquetRate", label: "Banquet Rate/Table ($)", type: "number", placeholder: "1200" },
            { name: "buffetRate", label: "Buffet Rate/Guest ($)", type: "number", placeholder: "60" },
        ],
        "tea-ceremony": [
            { name: "familySize", label: "Family Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "kids-menu": [
            { name: "kids", label: "Number of Kids", type: "number", placeholder: "10" },
        ],
        "late-night-snack": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "100" },
            { name: "type", label: "Snack Type", type: "select", options: ["mcdonalds", "supper", "snackbar", "prata"] },
        ],
    };
    return f[toolId] || [];
};
