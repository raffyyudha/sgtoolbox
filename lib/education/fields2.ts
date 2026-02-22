import type { FieldDef } from "./fields1";

export const getEduFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== STUDY PLANNING (10) =====
        "study-schedule": [
            { name: "subjects", label: "Subjects", type: "select", options: ["2", "3", "4", "5", "6"] },
            { name: "hours", label: "Study Hours/Day", type: "select", options: ["1", "2", "3", "4", "5"] },
        ],
        "revision-planner": [
            { name: "days", label: "Days Until Exam", type: "number", placeholder: "30" },
            { name: "subjects", label: "Subjects", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "exam-countdown": [
            { name: "exam", label: "Exam", type: "select", options: ["psle", "o-level", "a-level"] },
        ],
        "subject-split": [
            { name: "subjects", label: "Total Subjects", type: "select", options: ["3", "4", "5", "6"] },
            { name: "weakSubject", label: "Weak Subjects", type: "select", options: ["1", "2"] },
        ],
        "break-timer": [
            { name: "study", label: "Study (min)", type: "select", options: ["15", "20", "25", "30", "45"] },
            { name: "breakTime", label: "Break (min)", type: "select", options: ["3", "5", "10"] },
            { name: "totalHours", label: "Total Study Hours", type: "select", options: ["1", "2", "3", "4"] },
        ],
        "homework-tracker": [
            { name: "subjects", label: "Subjects with HW", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "goal-planner": [
            { name: "current", label: "Current Grade", type: "select", options: ["F", "E", "D", "C", "B", "A"] },
            { name: "target", label: "Target Grade", type: "select", options: ["D", "C", "B", "A", "A*"] },
        ],
        "timetable-maker": [
            { name: "periods", label: "Periods/Day", type: "select", options: ["6", "7", "8", "9"] },
        ],
        "cca-schedule": [
            { name: "sessions", label: "CCA Sessions/Week", type: "select", options: ["1", "2", "3", "4"] },
        ],
        "holiday-study": [
            { name: "weeks", label: "Holiday Weeks", type: "select", options: ["2", "3", "4", "6"] },
            { name: "hours", label: "Study Hours/Day", type: "select", options: ["2", "3", "4", "5"] },
        ],
        // ===== SCHOOL SUPPLIES (10) =====
        "textbook-cost": [
            { name: "level", label: "Level", type: "select", options: ["primary", "secondary", "jc"] },
        ],
        "uniform-cost": [
            { name: "sets", label: "Uniform Sets", type: "select", options: ["2", "3", "4"] },
            { name: "pe", label: "PE Attire Sets", type: "select", options: ["1", "2", "3"] },
        ],
        "stationery-budget": [
            { name: "level", label: "Level", type: "select", options: ["primary", "secondary", "jc"] },
        ],
        "bag-cost": [
            { name: "type", label: "Bag Type", type: "select", options: ["budget", "ergonomic", "branded"] },
        ],
        "shoes-cost": [
            { name: "type", label: "Shoe Type", type: "select", options: ["canvas", "leather", "sport"] },
            { name: "pairs", label: "Pairs", type: "select", options: ["1", "2", "3"] },
        ],
        "art-supplies": [
            { name: "level", label: "Level", type: "select", options: ["primary", "secondary", "enrichment"] },
        ],
        "school-start-kit": [
            { name: "level", label: "Level", type: "select", options: ["primary", "secondary", "jc"] },
        ],
        "laptop-student": [
            { name: "use", label: "Primary Use", type: "select", options: ["general", "design", "coding"] },
        ],
        "calculator-cost": [
            { name: "type", label: "Calculator Type", type: "select", options: ["scientific", "graphing"] },
        ],
        "supplies-annual": [
            { name: "level", label: "Level", type: "select", options: ["primary", "secondary", "jc"] },
        ],
        // ===== TRANSPORT (10) =====
        "school-bus": [
            { name: "distance", label: "Distance", type: "select", options: ["near", "medium", "far"] },
        ],
        "public-transport": [
            { name: "concession", label: "Concession Pass?", type: "checkbox" },
        ],
        "carpool-cost": [
            { name: "families", label: "Families", type: "select", options: ["2", "3", "4"] },
            { name: "fuel", label: "Total Monthly Fuel ($)", type: "number", placeholder: "200" },
        ],
        "grab-school": [
            { name: "cost", label: "Cost Per Trip ($)", type: "number", placeholder: "10" },
        ],
        "walk-cycle": [
            { name: "distance", label: "Distance (km)", type: "number", placeholder: "1" },
        ],
        "transport-compare": [
            { name: "bus", label: "School Bus ($/mo)", type: "number", placeholder: "200" },
            { name: "grab", label: "Grab ($/mo)", type: "number", placeholder: "440" },
        ],
        "commute-time": [
            { name: "distance", label: "Distance (km)", type: "number", placeholder: "5" },
        ],
        "tuition-transport": [
            { name: "mode", label: "Transport Mode", type: "select", options: ["public", "grab", "car"] },
            { name: "sessions", label: "Sessions/Month", type: "select", options: ["4", "8", "12"] },
        ],
        "enrichment-travel": [
            { name: "activities", label: "Activities/Week", type: "select", options: ["1", "2", "3", "4"] },
            { name: "costPerTrip", label: "Cost/Trip ($)", type: "number", placeholder: "3" },
        ],
        "annual-transport": [
            { name: "monthly", label: "Monthly Transport ($)", type: "number", placeholder: "200" },
        ],
        // ===== ACTIVITIES (10) =====
        "cca-cost": [
            { name: "type", label: "CCA Type", type: "select", options: ["sports", "performing-arts", "clubs", "uniform-groups"] },
        ],
        "camp-fees": [
            { name: "type", label: "Camp Type", type: "select", options: ["outdoor", "leadership", "adventure"] },
            { name: "days", label: "Days", type: "select", options: ["2", "3", "5", "7"] },
        ],
        "field-trip": [
            { name: "trips", label: "Trips/Year", type: "select", options: ["2", "3", "4", "6"] },
        ],
        "competition-fees": [
            { name: "type", label: "Competition", type: "select", options: ["math", "science", "robotics", "debate-quiz"] },
        ],
        "exam-fees": [
            { name: "exam", label: "Exam Board", type: "select", options: ["abrsm", "trinity"] },
            { name: "grade", label: "Grade", type: "select", options: ["grade-1", "grade-5", "grade-8", "initial", "intermediate", "advanced"] },
        ],
        "project-cost": [
            { name: "type", label: "Project Type", type: "select", options: ["science-fair", "art-project", "tech-project"] },
        ],
        "overseas-trip": [
            { name: "destination", label: "Destination", type: "select", options: ["malaysia", "china", "japan", "australia", "europe"] },
            { name: "days", label: "Days", type: "select", options: ["3", "5", "7", "10"] },
        ],
        "sports-equipment": [
            { name: "sport", label: "Sport", type: "select", options: ["basketball", "badminton", "swimming", "tennis", "track-field"] },
        ],
        "instrument-cost": [
            { name: "instrument", label: "Instrument", type: "select", options: ["piano", "violin", "guitar", "flute"] },
            { name: "option", label: "Buy or Rent", type: "select", options: ["buy", "rent"] },
        ],
        "activities-annual": [
            { name: "cca", label: "CCA ($)", type: "number", placeholder: "100" },
            { name: "camps", label: "Camps ($)", type: "number", placeholder: "200" },
            { name: "competitions", label: "Competitions ($)", type: "number", placeholder: "80" },
            { name: "trips", label: "Trips ($)", type: "number", placeholder: "60" },
        ],
        // ===== TUTOR BIZ (10) =====
        "tutor-rate": [
            { name: "level", label: "Teaching Level", type: "select", options: ["primary", "secondary", "jc"] },
            { name: "experience", label: "Experience", type: "select", options: ["part-time", "full-time", "ex-moe"] },
        ],
        "student-capacity": [
            { name: "hours", label: "Available Hours/Week", type: "number", placeholder: "20" },
            { name: "lessonsPerWeek", label: "Lessons/Student/Week", type: "select", options: ["1", "2"] },
        ],
        "tutor-income": [
            { name: "students", label: "Number of Students", type: "number", placeholder: "15" },
            { name: "rate", label: "Hourly Rate ($)", type: "number", placeholder: "50" },
            { name: "sessions", label: "Sessions/Student/Month", type: "select", options: ["4", "8"] },
        ],
        "material-cost": [
            { name: "students", label: "Number of Students", type: "number", placeholder: "15" },
        ],
        "travel-expense": [
            { name: "visits", label: "Home Visits/Week", type: "number", placeholder: "10" },
            { name: "travelCost", label: "Cost/Trip ($)", type: "number", placeholder: "5" },
        ],
        "group-class-plan": [
            { name: "students", label: "Students/Class", type: "select", options: ["3", "4", "5", "6", "8"] },
            { name: "rate", label: "Rate/Student ($)", type: "number", placeholder: "30" },
            { name: "rental", label: "Venue Rental ($)", type: "number", placeholder: "50" },
        ],
        "tutor-schedule": [
            { name: "students", label: "Total Students", type: "number", placeholder: "15" },
            { name: "slots", label: "Slots/Day", type: "select", options: ["2", "3", "4"] },
        ],
        "tuition-centre-cost": [
            { name: "size", label: "Centre Size", type: "select", options: ["small", "medium"] },
        ],
        "tutor-marketing": [
            { name: "budget", label: "Monthly Budget ($)", type: "number", placeholder: "200" },
        ],
        "annual-tutor-income": [
            { name: "monthly", label: "Monthly Income ($)", type: "number", placeholder: "4000" },
        ],
        // ===== ONLINE LEARNING (10) =====
        "online-course": [
            { name: "type", label: "Lesson Type", type: "select", options: ["live", "recorded", "hybrid"] },
        ],
        "platform-compare": [
            { name: "price1", label: "Platform 1 ($/mo)", type: "number", placeholder: "100" },
            { name: "price2", label: "Platform 2 ($/mo)", type: "number", placeholder: "150" },
            { name: "price3", label: "Platform 3 ($/mo)", type: "number", placeholder: "120" },
        ],
        "video-lesson": [
            { name: "type", label: "Type", type: "select", options: ["recorded", "live"] },
        ],
        "app-subscription": [
            { name: "type", label: "App Type", type: "select", options: ["learning", "practice", "all-in-one"] },
        ],
        "internet-req": [
            { name: "participants", label: "Simultaneous Users", type: "select", options: ["1", "2", "3"] },
            { name: "quality", label: "Video Quality", type: "select", options: ["sd", "hd", "fullhd"] },
        ],
        "device-budget": [
            { name: "type", label: "Device Type", type: "select", options: ["tablet", "laptop", "chromebook"] },
        ],
        "online-safety": [
            { name: "age", label: "Age Group", type: "select", options: ["3-6", "7-12", "13-17"] },
        ],
        "hybrid-cost": [
            { name: "online", label: "Online Cost ($/mo)", type: "number", placeholder: "100" },
            { name: "physical", label: "Physical Cost ($/mo)", type: "number", placeholder: "250" },
            { name: "onlinePct", label: "Online %", type: "select", options: ["25", "50", "75"] },
        ],
        "e-assessment": [
            { name: "type", label: "Plan", type: "select", options: ["monthly", "term", "annual"] },
        ],
        "online-annual": [
            { name: "monthly", label: "Monthly Cost ($)", type: "number", placeholder: "50" },
        ],
        // ===== EDU BUDGET (8) =====
        "total-edu-cost": [
            { name: "tuition", label: "Tuition ($/mo)", type: "number", placeholder: "800" },
            { name: "enrichment", label: "Enrichment ($/mo)", type: "number", placeholder: "400" },
            { name: "transport", label: "Transport ($/mo)", type: "number", placeholder: "200" },
            { name: "supplies", label: "Supplies ($/mo)", type: "number", placeholder: "50" },
        ],
        "per-child-cost": [
            { name: "level", label: "Education Level", type: "select", options: ["preschool", "primary", "secondary", "jc"] },
        ],
        "multi-child": [
            { name: "children", label: "Number of Children", type: "select", options: ["2", "3", "4"] },
            { name: "avgCost", label: "Avg Cost/Child ($/mo)", type: "number", placeholder: "1200" },
        ],
        "edu-savings": [
            { name: "currentAge", label: "Child's Current Age", type: "number", placeholder: "5" },
            { name: "targetAge", label: "Target Age", type: "select", options: ["12", "16", "18", "23"] },
            { name: "target", label: "Savings Target ($)", type: "number", placeholder: "50000" },
        ],
        "cost-by-stage": [],
        "tuition-roi": [
            { name: "cost", label: "Monthly Tuition ($)", type: "number", placeholder: "300" },
            { name: "gradeImprovement", label: "Grade Improvement", type: "select", options: ["1", "2", "3"] },
        ],
        "budget-optimizer": [
            { name: "budget", label: "Monthly Budget ($)", type: "number", placeholder: "1000" },
            { name: "subjects", label: "Subjects", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "yearly-forecast": [
            { name: "monthly", label: "Current Monthly ($)", type: "number", placeholder: "1000" },
        ],
    };
    return f[toolId] || [];
};
