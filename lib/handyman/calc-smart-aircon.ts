export const smartHomeCalc: Record<string, (i: any) => any> = {
    "digital-lock": (inputs) => {
        const type = inputs.type || "gate+door";
        const model = inputs.model || "Samsung";
        const cost = type === "door-only" ? 500 : 900; // Bundle price
        return { result: `$${cost}`, unit: "Installation Incl.", details: "Fingerprint/RFID/PIN access. 2-year warranty standard." };
    },
    "smart-switch": (inputs) => {
        const qty = inputs.qty || 5;
        const protocol = inputs.protocol || "zigbee";
        const rate = protocol === "wifi" ? 45 : 60; // zigbee needs hub usually
        return { result: `$${qty * rate}`, unit: `${qty} Switches`, details: "Replace traditional switches. Neutral wire required? Check first." };
    },
    "cctv-install": (inputs) => {
        const cameras = inputs.cameras || 2;
        const resolution = inputs.res || "2MP";
        const rate = resolution === "4MP" ? 250 : 180; // per camera + recorder share
        return { result: `$${cameras * rate}`, unit: "System Cost", details: "Wiring + DVR/NVR + HDD (1TB approx). Mobile app view." };
    },
    "smart-curtain": (inputs) => {
        const tracks = inputs.tracks || 2;
        const length = inputs.length || 3; // meters
        const rate = 350; // motor + track
        return { result: `$${tracks * rate}`, unit: "Motorized Track", details: "Requires power point near curtain box. Remote/App control." };
    },
    "smart-lighting": (inputs) => {
        const length = inputs.length || 5; // meters LED strip
        const type = inputs.type || "RGB";
        const rate = type === "RGBIC" ? 40 : 25; // per meter
        return { result: `$${length * rate}`, unit: "LED Strip", details: "Driver/Controller included. Aluminium profile +$10/m." };
    },
    "mesh-wifi": (inputs) => {
        const nodes = inputs.nodes || 2;
        const brand = inputs.brand || "TP-Link";
        const cost = brand === "Asus" ? 500 : 300; // 2-pack
        return { result: `$${cost}`, unit: "Hardware Cost", details: "Setup fee +$80 if needed. Coverage ~2000sqft." };
    },
    "smart-hub": (inputs) => {
        const type = inputs.type || "Google Nest";
        const cost = type === "Apple HomePod" ? 140 : 80; // mini versions
        return { result: `$${cost}`, unit: "Smart Speaker", details: "Voice control center for your home." };
    },
    "doorbell-cam": (inputs) => {
        const model = inputs.model || "Google Nest";
        const cost = model === "Ring" ? 280 : 220;
        return { result: `$${cost}`, unit: "Video Doorbell", details: "Battery or wired version. Cloud subscription extra for recording." };
    },
    "smart-laundry": (inputs) => {
        const type = inputs.type || "basic"; // heater/fan
        const cost = type === "premium" ? 800 : 500;
        return { result: `$${cost}`, unit: "Automated Rack", details: "Remote control lifting. LED light + Fan blowers." };
    },
    "smarthome-package": (inputs) => {
        const size = inputs.size || "4-room";
        const type = inputs.level || "basic";
        const cost = type === "advanced" ? 2500 : 1200;
        return { result: `$${cost}`, unit: "Whole House", details: "Switches + Lock + Hub + Basic Sensors." };
    },
};

export const airconCalc: Record<string, (i: any) => any> = {
    "aircon-service": (inputs) => {
        const units = inputs.units || 3;
        const type = inputs.contract ? "Contract" : "One-time";
        const rate = inputs.contract ? 25 : 40; // per fancoil
        return { result: `$${units * rate}`, unit: type, details: "General cleaning: Filter, Cover, Drainage, Fan blower vacuum." };
    },
    "chemical-wash": (inputs) => {
        const units = inputs.units || 1;
        const rate = 80;
        return { result: `$${units * rate}`, unit: "Chemical Wash", details: "Non-dismantle wash. Coil cleaning solution." };
    },
    "chemical-overhaul": (inputs) => {
        const units = inputs.units || 1;
        const rate = 150;
        return { result: `$${units * rate}`, unit: "Full Overhaul", details: "100% Dismantle. Chemical bath for parts. Warranty usually 3 months." };
    },
    "gas-topup": (inputs) => {
        const type = inputs.gas || "R410"; // or R32
        const cost = type === "R22" ? 80 : 50; // R22 old expensive
        return { result: `$${cost}`, unit: "Top-up", details: "Pressure check included. If leak found, repair separate." };
    },
    "aircon-install": (inputs) => {
        const system = inputs.system || "System 3";
        const btu = inputs.btu || "9k";
        const costs: Record<string, number> = { "System 2": 2200, "System 3": 3200, "System 4": 4000, "System 5": 4800 };
        return { result: `$${costs[system] || 3200}`, unit: "Mitsubishi/Daikin", details: "Includes piping upgrade (G23 copper, 1/2 inch insulation). 5 ticks." };
    },
    "leaking-fix": (inputs) => {
        const units = inputs.units || 1;
        const rate = 50;
        return { result: `$${rate * units}`, unit: "Leak Repair", details: "Vacuum drainage pipe + flush. 1-3 month warranty." };
    },
    "pcb-repair": (inputs) => {
        const type = inputs.type || "indoor";
        const cost = type === "outdoor" ? 350 : 180;
        return { result: `$${cost}`, unit: "Board Replace", details: "Refurbished or New PCB. Outdoor unit inverter board expensive." };
    },
    "remote-replace": (inputs) => {
        const original = inputs.original || false;
        const cost = original ? 50 : 25; // OEM
        return { result: `$${cost}`, unit: "Controller", details: "Compatible universal remote vs Original brand." };
    },
    "pipe-insulation": (inputs) => {
        const points = inputs.points || 3;
        const rate = 120; // replace armaflex visible part
        return { result: `$${points * rate}`, unit: "Re-insulation", details: "Prevent condensation/trunking sweating." };
    },
    "condenser-bracket": (inputs) => {
        const type = inputs.type || "HDB";
        const rate = 150;
        return { result: `$${rate}`, unit: "Stainless Steel", details: "PUB approved bracket installation." };
    },
};
