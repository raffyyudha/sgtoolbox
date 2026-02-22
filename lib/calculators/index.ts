export { financeCalculators } from "./finance";
export { paintingCalculators } from "./painting";
export { flooringCalculators } from "./flooring";
export { electricalCalculators } from "./electrical";
export { plumbingCalculators } from "./plumbing";
export { carpentryCalculators } from "./carpentry";
export { furnishingCalculators, movingCalculators, cleaningCalculators, windowsCalculators } from "./remaining"; // Legacy imports

// New Integrated Niches
export { weddingCalculatorMap as weddingCalculators } from "../wedding/calculators";
export { beautyCalculatorMap as beautyCalculators } from "../beauty/calculators";
// export { movingCalculators } from "../moving/calculators"; // Using legacy inline for now? Conflict?
export { eduCalculatorMap as eduCalculators } from "../education/calculators";
export { petCalculatorMap as petCalculators } from "../pet/calculators";
export { handymanCalculatorMap as handymanCalculators } from "../handyman/calculators";
export { autoCalculators } from "../automotive/calculators";
export { businessCalculators } from "../business/calculators";
