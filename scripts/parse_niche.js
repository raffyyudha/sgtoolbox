
const fs = require('fs');
const path = require('path');

function parseNicheList(filePath) {
    const data = fs.readFileSync(filePath, 'utf-8');
    const lines = data.split('\n');

    const categories = [];
    let currentCategory = null;

    // YMYL filtering
    const ymylKeywords = ['investment', 'legal advice', 'medical', 'financial advice', 'tax advice', 'mortgage'];

    for (let line of lines) {
        line = line.trim();
        if (!line) continue;

        const headerMatch = line.match(/^([IVXLCDM]+\.)\s+(.+)$/);
        if (headerMatch) {
            let catName = headerMatch[2].trim();
            catName = catName.replace(/\(Part\s+\d+\)/i, '').trim();

            currentCategory = categories.find(c => c.name === catName);
            if (!currentCategory) {
                currentCategory = {
                    name: catName,
                    tools: []
                };
                categories.push(currentCategory);
            }
            continue;
        }

        if (currentCategory && line.includes(':')) {
            const parts = line.split(':');
            const masterName = parts[0].trim();
            const masterDesc = parts.slice(1).join(':').trim();

            if (masterName.toLowerCase().startsWith('gemini said') || masterName.toLowerCase().startsWith('gue hajar')) continue;
            if (ymylKeywords.some(kw => masterDesc.toLowerCase().includes(kw) || masterName.toLowerCase().includes(kw))) continue;

            const items = masterDesc.split(',');

            for (let item of items) {
                let baseName = item.trim().replace(/\.$/, '');
                if (!baseName) continue;

                // ULTRA MULTIPLIER (12-15 Tools per niche service)
                const variants = [
                    {
                        suffix: "Market Rate Estimator (2025)",
                        desc: `Calculate the latest market rates for ${baseName} in Singapore. Includes HDB, Condo, and Landed property variations.`
                    },
                    {
                        suffix: "Emergency & After-Hours Surcharge",
                        desc: `Plan for urgent ${baseName} needs. Calculate premiums for Public Holidays, late nights, and weekend service calls.`
                    },
                    {
                        suffix: "Budget vs Premium Tier Comparison",
                        desc: `Compare economy vs luxury options for ${baseName}. Find out which equipment and labor grade fits your budget.`
                    },
                    {
                        suffix: "Preparation & Safety Checklist",
                        desc: `Everything you need to prepare at your Singapore premises before the ${baseName} professional arrives.`
                    },
                    {
                        suffix: "Post-Service Quality Inspection Guide",
                        desc: `How to verify the job was done correctly. Checklist for inspecting ${baseName} work before final payment.`
                    },
                    {
                        suffix: "DIY vs Professional Cost Analysis",
                        desc: `Should you do ${baseName} yourself? We compare tool costs, time spent, and risk of error vs hiring a pro.`
                    },
                    {
                        suffix: "Bulk Booking & Subscription Savings",
                        desc: `Calculate potential discounts of 10-25% for recurring ${baseName} services or multi-site projects.`
                    },
                    {
                        suffix: "CBD, Jurong & Tuas Surcharge Tracker",
                        desc: `Calculate extra logistics fees for ${baseName} in restricted or remote areas including ERP and parking estimates.`
                    },
                    {
                        suffix: "Material Grade Upgrade Calculator",
                        desc: `See the price difference when using high-end materials or industrial-grade parts for ${baseName}.`
                    },
                    {
                        suffix: "Seasonal Demand & Wait-Time Predictor",
                        desc: `Identifies peak periods in Singapore (CNY, Raya, Year End) when ${baseName} prices spike or bookings are full.`
                    },
                    {
                        suffix: "Warranty & Protection Plan Checker",
                        desc: `Standard warranty terms for ${baseName} in Singapore. Learn what's covered and for how many months.`
                    },
                    {
                        suffix: "Cancellation & Rescheduling Penalty Calc",
                        desc: `Understand typical fees when you change plans for your ${baseName} booking at the last minute.`
                    }
                ];

                // Category-Specific Boosters
                if (currentCategory.name.includes("Cleaning") || baseName.toLowerCase().includes("wash")) {
                    variants.push({
                        suffix: "All-in-One Package Bundle Saver",
                        desc: `Combine ${baseName} with other cleaning tasks to see how much you save on transport and setup fees.`
                    });
                }

                if (currentCategory.name.includes("Logistics") || currentCategory.name.includes("Moving")) {
                    variants.push({
                        suffix: "Heavy Lifting & Manpower Surcharge",
                        desc: `Calculate extra costs for staircase carry, long-distance pushing, or bulky items during ${baseName}.`
                    });
                }

                if (currentCategory.name.includes("Business") || currentCategory.name.includes("Admin")) {
                    variants.push({
                        suffix: "Compliance & PDPA Audit Tool",
                        desc: `Check if your ${baseName} operations meet the latest Singapore government regulations and standards.`
                    });
                }

                if (currentCategory.name.includes("Pet") || currentCategory.name.includes("Animals")) {
                    variants.push({
                        suffix: "Age & Size Specific Fee Calculator",
                        desc: `Adjust prices for ${baseName} based on your pet's age, weight, and temperament for a fair quote.`
                    });
                }

                for (const variant of variants) {
                    const fullName = `${baseName} ${variant.suffix}`;
                    if (!currentCategory.tools.some(t => t.name.toLowerCase() === fullName.toLowerCase())) {
                        currentCategory.tools.push({
                            name: fullName,
                            description: variant.desc
                        });
                    }
                }
            }
        }
    }

    return categories;
}

const inputPath = 'c:\\Users\\wcast\\Downloads\\sgtoolbox\\NICHE.LIST';
const outputPath = 'c:\\Users\\wcast\\Downloads\\sgtoolbox\\scripts\\niche_parsed.json';

const nicheData = parseNicheList(inputPath);
fs.writeFileSync(outputPath, JSON.stringify(nicheData, null, 2), 'utf-8');
console.log(`Parsed ${nicheData.length} categories.`);
console.log(`Total tools after ULTRA MULTIPLIER expansion: ${nicheData.reduce((acc, cat) => acc + cat.tools.length, 0)}`);
