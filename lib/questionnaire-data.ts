
import { User, Briefcase, Award, CheckSquare, Laptop, BookOpen, ClipboardList, Target, Users, Zap, BarChart, Shield, Globe, Leaf, TrendingUp, Settings, Lightbulb, GraduationCap, AlertTriangle, FileText } from "lucide-react"

export const generalSkillLabels = [
  { val: 1, label: "Do not have these skills" },
  { val: 2, label: "Somewhat familiar" },
  { val: 3, label: "Basic level" },
  { val: 4, label: "Intermediate level" },
  { val: 5, label: "Advanced level" }
];

export const executiveSkillLabels = [
  { val: 1, label: "Awareness" },
  { val: 2, label: "Basic" },
  { val: 3, label: "Competent" },
  { val: 4, label: "Advanced" },
  { val: 5, label: "Strategic" }
];

export const extensionTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & AGRICULTURAL COMPETENCE",
    questions: [
      { id: "ext_A1", text: "Demonstrated competence in applying agricultural knowledge within one’s area of specialisation." },
      { id: "ext_A2", text: "Demonstrated competence in advisory support for crop, livestock, or farming systems." },
      { id: "ext_A3", text: "Demonstrated competence in applying technical standards, safety, and best practices." },
      { id: "ext_A4", text: "Demonstrated competence in diagnosing farm-level production or performance issues." },
      { id: "ext_A5", text: "Demonstrated competence in integrating technical advice with farmer production needs." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & FIELD SUPPORT",
    questions: [
      { id: "ext_B1", text: "Demonstrated competence in providing timely and practical advisory support to farmers." },
      { id: "ext_B2", text: "Demonstrated competence in coordinating field activities with other services (intra-/inter-Ministry, parastatals, non-state actors)." },
      { id: "ext_B3", text: "Demonstrated competence in managing farmer groups, demonstrations, or field teams." },
      { id: "ext_B4", text: "Demonstrated competence in documenting advisory visits, trainings, and outcomes." },
      { id: "ext_B5", text: "Demonstrated competence in responding to farm risks and emergencies." },
    ]
  },
  sectionC: {
    title: "SECTION C: INNOVATION, TECHNOLOGY & MODERNISATION",
    questions: [
      { id: "ext_C1", text: "Demonstrated competence in adopting or adapting appropriate farming technologies." },
      { id: "ext_C2", text: "Demonstrated competence in promoting mechanisation, inputs, or automation where relevant." },
      { id: "ext_C3", text: "Demonstrated competence in collaborating with research and innovation partners." },
      { id: "ext_C4", text: "Demonstrated competence in integrating digital tools into extension workflows." },
      { id: "ext_C5", text: "Demonstrated competence in aligning innovation with farmer productivity and business needs." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, COSTING & FARMER ENTERPRISE SUPPORT",
    questions: [
      { id: "ext_D1", text: "Demonstrated competence in cost estimation and value-for-money advice for farmers." },
      { id: "ext_D2", text: "Demonstrated competence in lifecycle management of farm enterprises and practices." },
      { id: "ext_D3", text: "Demonstrated competence in linking advisory services to farm viability and markets." },
      { id: "ext_D4", text: "Demonstrated competence in advising on sustainable farm operation and maintenance." },
      { id: "ext_D5", text: "Demonstrated competence in applying business consciousness in day-to-day advisory duties." },
    ]
  },
  sectionE: {
    title: "SECTION E: DIGITAL PROFICIENCY & INFORMATION MANAGEMENT",
    questions: [
      { id: "ext_E1", text: "Demonstrated competence in using digital tools for advisory, monitoring, or reporting." },
      { id: "ext_E2", text: "Demonstrated competence in applying institutional information systems." },
      { id: "ext_E3", text: "Demonstrated competence in accurate, secure, and responsible data management." },
      { id: "ext_E4", text: "Demonstrated competence in digital coordination and communication with farmers." },
      { id: "ext_E5", text: "Consistent adherence to data security, confidentiality, and integrity requirements." },
    ]
  },
  sectionF: {
    title: "SECTION F: CLIMATE-SMART EXTENSION & SUSTAINABILITY",
    questions: [
      { id: "ext_F1", text: "Demonstrated competence in climate-resilient farming advisory planning." },
      { id: "ext_F2", text: "Demonstrated competence in resource efficiency and sustainability practices." },
      { id: "ext_F3", text: "Demonstrated competence in risk mitigation for climate-related shocks." },
      { id: "ext_F4", text: "Demonstrated competence in environmental safeguards for farming." },
      { id: "ext_F5", text: "Demonstrated competence in aligning extension with national sustainability goals." },
    ]
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE & PROFESSIONAL PRACTICE",
    questions: [
      { id: "ext_G1", text: "Demonstrated competence in planning and managing extension programmes." },
      { id: "ext_G2", text: "Demonstrated competence in coordination with stakeholders across sectors." },
      { id: "ext_G3", text: "Demonstrated competence in adherence to standards, ethics, and accountability." },
      { id: "ext_G4", text: "Demonstrated competence in time, meeting, and workload management." },
      { id: "ext_G5", text: "Demonstrated competence in continuous professional improvement." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "ext_H1", text: "What future skills do you anticipate needing most to enhance extension services?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "ext_R1", text: "Key constraints affecting effective extension service delivery in your context." },
      { id: "ext_R2", text: "Relevance and usability of your education/training for current demands." },
      { id: "ext_R3", text: "Priority capacity investments to improve extension outcomes." },
    ]
  }
};

export const researchTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & RESEARCH COMPETENCE",
    questions: [
      { id: "res_A1", text: "Demonstrated competence in applying scientific or research knowledge within one’s area of specialisation." },
      { id: "res_A2", text: "Demonstrated competence in designing, conducting, or analysing agricultural research trials." },
      { id: "res_A3", text: "Demonstrated competence in applying research standards, ethics, and quality assurance." },
      { id: "res_A4", text: "Demonstrated competence in diagnosing research gaps or experimental issues." },
      { id: "res_A5", text: "Demonstrated competence in integrating research findings with agricultural needs." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & KNOWLEDGE TRANSFER",
    questions: [
      { id: "res_B1", text: "Demonstrated competence in providing timely and practical research-based support to users." },
      { id: "res_B2", text: "Demonstrated competence in coordinating research activities with extension and other services (intra-/inter-Ministry, parastatals, non-state actors)." },
      { id: "res_B3", text: "Demonstrated competence in managing research teams, trials, or collaborations." },
      { id: "res_B4", text: "Demonstrated competence in documenting research processes, results, and publications." },
      { id: "res_B5", text: "Demonstrated competence in responding to research risks and emerging challenges." },
    ]
  },
  sectionC: {
    title: "SECTION C: INNOVATION, TECHNOLOGY & MODERNISATION",
    questions: [
      { id: "res_C1", text: "Demonstrated competence in developing or adapting innovative agricultural technologies." },
      { id: "res_C2", text: "Demonstrated competence in advancing mechanisation, biotech, or automation through research." },
      { id: "res_C3", text: "Demonstrated competence in collaborating with innovation partners and stakeholders." },
      { id: "res_C4", text: "Demonstrated competence in integrating digital tools into research and education workflows." },
      { id: "res_C5", text: "Demonstrated competence in aligning innovations with productivity and business needs." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, COSTING & IMPACT MANAGEMENT",
    questions: [
      { id: "res_D1", text: "Demonstrated competence in cost estimation and value-for-money in research projects." },
      { id: "res_D2", text: "Demonstrated competence in lifecycle management of research outputs and innovations." },
      { id: "res_D3", text: "Demonstrated competence in linking research to enterprise viability and scalability." },
      { id: "res_D4", text: "Demonstrated competence in advising on sustainable adoption of research findings." },
      { id: "res_D5", text: "Demonstrated competence in applying business consciousness in research duties." },
    ]
  },
  sectionE: {
    title: "SECTION E: DIGITAL PROFICIENCY & INFORMATION MANAGEMENT",
    questions: [
      { id: "res_E1", text: "Demonstrated competence in using digital tools for research, analysis, or reporting." },
      { id: "res_E2", text: "Demonstrated competence in applying institutional information systems." },
      { id: "res_E3", text: "Demonstrated competence in accurate, secure, and responsible data management." },
      { id: "res_E4", text: "Demonstrated competence in digital coordination and communication." },
      { id: "res_E5", text: "Consistent adherence to data security, confidentiality, and integrity requirements." },
    ]
  },
  sectionF: {
    title: "SECTION F: CLIMATE-SMART RESEARCH & SUSTAINABILITY",
    questions: [
      { id: "res_F1", text: "Demonstrated competence in climate-resilient research and innovation planning." },
      { id: "res_F2", text: "Demonstrated competence in resource efficiency and sustainability in experiments." },
      { id: "res_F3", text: "Demonstrated competence in risk mitigation for climate-related research shocks." },
      { id: "res_F4", text: "Demonstrated competence in environmental safeguards in research practices." },
      { id: "res_F5", text: "Demonstrated competence in aligning research with national sustainability goals." },
    ]
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE & PROFESSIONAL PRACTICE",
    questions: [
      { id: "res_G1", text: "Demonstrated competence in planning and managing research or education programmes." },
      { id: "res_G2", text: "Demonstrated competence in coordination with stakeholders across sectors." },
      { id: "res_G3", text: "Demonstrated competence in adherence to standards, ethics, and accountability." },
      { id: "res_G4", text: "Demonstrated competence in time, meeting, and workload management." },
      { id: "res_G5", text: "Demonstrated competence in continuous professional improvement." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "res_H1", text: "What future skills do you anticipate needing most to advance research and innovation?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "res_R1", text: "Key constraints affecting effective research and innovation delivery in your context." },
      { id: "res_R2", text: "Relevance and usability of your education/training for current demands." },
      { id: "res_R3", text: "Priority capacity investments to improve research and education outcomes." },
    ]
  }
};

export const veterinaryTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & VETERINARY COMPETENCE",
    questions: [
      { id: "vet_A1", text: "Demonstrated competence in applying veterinary or animal health knowledge within one’s area of specialisation." },
      { id: "vet_A2", text: "Demonstrated competence in diagnosis, treatment, or prevention of animal diseases." },
      { id: "vet_A3", text: "Demonstrated competence in applying veterinary standards, safety, and biosecurity." },
      { id: "vet_A4", text: "Demonstrated competence in diagnosing animal health or production issues." },
      { id: "vet_A5", text: "Demonstrated competence in integrating veterinary solutions with livestock production needs." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & FIELD SUPPORT",
    questions: [
      { id: "vet_B1", text: "Demonstrated competence in providing timely and practical veterinary support to farmers." },
      { id: "vet_B2", text: "Demonstrated competence in coordinating field activities with extension and other services (intra-/inter-Ministry, parastatals, non-state actors)." },
      { id: "vet_B3", text: "Demonstrated competence in managing vaccination campaigns, quarantines, or field teams." },
      { id: "vet_B4", text: "Demonstrated competence in documenting treatments, inspections, and outbreaks." },
      { id: "vet_B5", text: "Demonstrated competence in responding to animal health risks and emergencies." },
    ]
  },
  sectionC: {
    title: "SECTION C: INNOVATION, TECHNOLOGY & MODERNISATION",
    questions: [
      { id: "vet_C1", text: "Demonstrated competence in adopting or adapting veterinary technologies." },
      { id: "vet_C2", text: "Demonstrated competence in animal health mechanisation, diagnostics, or automation where relevant." },
      { id: "vet_C3", text: "Demonstrated competence in collaborating with research and innovation partners." },
      { id: "vet_C4", text: "Demonstrated competence in integrating digital tools into veterinary workflows." },
      { id: "vet_C5", text: "Demonstrated competence in aligning innovations with livestock productivity and business needs." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, COSTING & LIVESTOCK MANAGEMENT",
    questions: [
      { id: "vet_D1", text: "Demonstrated competence in cost estimation and value-for-money in animal health services." },
      { id: "vet_D2", text: "Demonstrated competence in lifecycle management of livestock health and herds." },
      { id: "vet_D3", text: "Demonstrated competence in linking services to livestock enterprise viability." },
      { id: "vet_D4", text: "Demonstrated competence in advising on sustainable animal management and welfare." },
      { id: "vet_D5", text: "Demonstrated competence in applying business consciousness in day-to-day duties." },
    ]
  },
  sectionE: {
    title: "SECTION E: DIGITAL PROFICIENCY & INFORMATION MANAGEMENT",
    questions: [
      { id: "vet_E1", text: "Demonstrated competence in using digital tools for diagnostics, monitoring, or reporting." },
      { id: "vet_E2", text: "Demonstrated competence in applying institutional information systems." },
      { id: "vet_E3", text: "Demonstrated competence in accurate, secure, and responsible data management." },
      { id: "vet_E4", text: "Demonstrated competence in digital coordination and communication." },
      { id: "vet_E5", text: "Consistent adherence to data security, confidentiality, and integrity requirements." },
    ]
  },
  sectionF: {
    title: "SECTION F: CLIMATE-SMART ANIMAL HEALTH & SUSTAINABILITY",
    questions: [
      { id: "vet_F1", text: "Demonstrated competence in climate-resilient livestock health planning." },
      { id: "vet_F2", text: "Demonstrated competence in resource efficiency and sustainability in animal husbandry." },
      { id: "vet_F3", text: "Demonstrated competence in risk mitigation for climate-related animal health shocks." },
      { id: "vet_F4", text: "Demonstrated competence in zoonotic and environmental safeguards." },
      { id: "vet_F5", text: "Demonstrated competence in aligning services with national sustainability goals." },
    ]
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE & PROFESSIONAL PRACTICE",
    questions: [
      { id: "vet_G1", text: "Demonstrated competence in planning and managing veterinary programmes." },
      { id: "vet_G2", text: "Demonstrated competence in coordination with stakeholders across sectors." },
      { id: "vet_G3", text: "Demonstrated competence in adherence to standards, ethics, and accountability." },
      { id: "vet_G4", text: "Demonstrated competence in time, meeting, and workload management." },
      { id: "vet_G5", text: "Demonstrated competence in continuous professional improvement." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "vet_H1", text: "What future skills do you anticipate needing most to strengthen animal health services?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "vet_R1", text: "Key constraints affecting effective animal health service delivery in your context." },
      { id: "vet_R2", text: "Relevance and usability of your education/training for current demands." },
      { id: "vet_R3", text: "Priority capacity investments to improve veterinary outcomes." },
    ]
  }
};

export const engineeringTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & ENGINEERING COMPETENCE",
    questions: [
      { id: "eng_A1", text: "Demonstrated competence in applying engineering or technical knowledge within one’s area of specialisation." },
      { id: "eng_A2", text: "Demonstrated competence in design, supervision, or maintenance of agricultural infrastructure." },
      { id: "eng_A3", text: "Demonstrated competence in applying technical standards, safety, and quality assurance." },
      { id: "eng_A4", text: "Demonstrated competence in diagnosing infrastructure or equipment performance issues." },
      { id: "eng_A5", text: "Demonstrated competence in integrating engineering solutions with agricultural production needs." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & FIELD SUPPORT",
    questions: [
      { id: "eng_B1", text: "Demonstrated competence in providing timely and practical technical support to users." },
      { id: "eng_B2", text: "Demonstrated competence in coordinating field activities with extension and other services (intra-/inter-Ministry, parastatals, non-state actors)." },
      { id: "eng_B3", text: "Demonstrated competence in managing contractors, artisans, or field teams." },
      { id: "eng_B4", text: "Demonstrated competence in documenting works, inspections, and maintenance." },
      { id: "eng_B5", text: "Demonstrated competence in responding to operational risks and emergencies." },
    ]
  },
  sectionC: {
    title: "SECTION C: INNOVATION, TECHNOLOGY & MODERNISATION",
    questions: [
      { id: "eng_C1", text: "Demonstrated competence in adopting or adapting appropriate technologies." },
      { id: "eng_C2", text: "Demonstrated competence in energy efficiency, mechanisation, or automation where relevant." },
      { id: "eng_C3", text: "Demonstrated competence in collaborating with research and innovation partners." },
      { id: "eng_C4", text: "Demonstrated competence in integrating digital tools into engineering workflows." },
      { id: "eng_C5", text: "Demonstrated competence in aligning technical innovation with productivity and business needs." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, COSTING & ASSET MANAGEMENT",
    questions: [
      { id: "eng_D1", text: "Demonstrated competence in cost estimation and value-for-money considerations." },
      { id: "eng_D2", text: "Demonstrated competence in lifecycle management of infrastructure and equipment." },
      { id: "eng_D3", text: "Demonstrated competence in linking infrastructure services to enterprise viability." },
      { id: "eng_D4", text: "Demonstrated competence in advising users on sustainable operation and maintenance." },
      { id: "eng_D5", text: "Demonstrated competence in applying business consciousness in day-to-day duties." },
    ]
  },
  sectionE: {
    title: "SECTION E: DIGITAL PROFICIENCY & INFORMATION MANAGEMENT",
    questions: [
      { id: "eng_E1", text: "Demonstrated competence in using digital tools for design, monitoring, or reporting." },
      { id: "eng_E2", text: "Demonstrated competence in applying institutional information systems." },
      { id: "eng_E3", text: "Demonstrated competence in accurate, secure, and responsible data management." },
      { id: "eng_E4", text: "Demonstrated competence in digital coordination and communication." },
      { id: "eng_E5", text: "Consistent adherence to data security, confidentiality, and integrity requirements." },
    ]
  },
  sectionF: {
    title: "SECTION F: CLIMATE-SMART INFRASTRUCTURE & SUSTAINABILITY",
    questions: [
      { id: "eng_F1", text: "Demonstrated competence in climate-resilient infrastructure planning." },
      { id: "eng_F2", text: "Demonstrated competence in water-use efficiency and resource sustainability." },
      { id: "eng_F3", text: "Demonstrated competence in risk mitigation for climate-related shocks." },
      { id: "eng_F4", text: "Demonstrated competence in environmental safeguards." },
      { id: "eng_F5", text: "Demonstrated competence in aligning infrastructure with national sustainability goals." },
    ]
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE & PROFESSIONAL PRACTICE",
    questions: [
      { id: "eng_G1", text: "Demonstrated competence in planning and managing technical programmes." },
      { id: "eng_G2", text: "Demonstrated competence in coordination with stakeholders across sectors." },
      { id: "eng_G3", text: "Demonstrated competence in adherence to standards, ethics, and accountability." },
      { id: "eng_G4", text: "Demonstrated competence in time, meeting, and workload management." },
      { id: "eng_G5", text: "Demonstrated competence in continuous professional improvement." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "eng_H1", text: "What future skills do you anticipate needing most to improve infrastructure?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "eng_R1", text: "Key constraints affecting effective technical service delivery in your context." },
      { id: "eng_R2", text: "Relevance and usability of your education/training for current demands." },
      { id: "eng_R3", text: "Priority capacity investments to improve infrastructure outcomes." },
    ]
  }
};

export const businessTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & BUSINESS COMPETENCE",
    questions: [
      { id: "biz_A1", text: "Demonstrated competence in applying business or market knowledge within one’s area of specialisation." },
      { id: "biz_A2", text: "Demonstrated competence in market analysis, value chain development, or enterprise support." },
      { id: "biz_A3", text: "Demonstrated competence in applying market standards, trade regulations, and quality assurance." },
      { id: "biz_A4", text: "Demonstrated competence in diagnosing market access or value chain performance issues." },
      { id: "biz_A5", text: "Demonstrated competence in integrating business solutions with agricultural production needs." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & MARKET SUPPORT",
    questions: [
      { id: "biz_B1", text: "Demonstrated competence in providing timely and practical business support to clients/farmers." },
      { id: "biz_B2", text: "Demonstrated competence in coordinating market activities with other services (intra-/inter-Ministry, parastatals, non-state actors)." },
      { id: "biz_B3", text: "Demonstrated competence in managing business groups, cooperatives, or trade teams." },
      { id: "biz_B4", text: "Demonstrated competence in documenting market trends, transactions, and linkages." },
      { id: "biz_B5", text: "Demonstrated competence in responding to market risks and shocks." },
    ]
  },
  sectionC: {
    title: "SECTION C: INNOVATION, TECHNOLOGY & MODERNISATION",
    questions: [
      { id: "biz_C1", text: "Demonstrated competence in adopting or adapting appropriate market technologies/platforms." },
      { id: "biz_C2", text: "Demonstrated competence in promoting e-commerce, fintech, or automation where relevant." },
      { id: "biz_C3", text: "Demonstrated competence in collaborating with private sector and innovation partners." },
      { id: "biz_C4", text: "Demonstrated competence in integrating digital tools into business workflows." },
      { id: "biz_C5", text: "Demonstrated competence in aligning innovation with market demand and profitability." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, COSTING & VALUE CHAIN MANAGEMENT",
    questions: [
      { id: "biz_D1", text: "Demonstrated competence in cost estimation and profit margin analysis." },
      { id: "biz_D2", text: "Demonstrated competence in lifecycle management of business enterprises and products." },
      { id: "biz_D3", text: "Demonstrated competence in linking production to markets and finance." },
      { id: "biz_D4", text: "Demonstrated competence in advising on sustainable business models and operations." },
      { id: "biz_D5", text: "Demonstrated competence in applying business consciousness in day-to-day duties." },
    ]
  },
  sectionE: {
    title: "SECTION E: DIGITAL PROFICIENCY & INFORMATION MANAGEMENT",
    questions: [
      { id: "biz_E1", text: "Demonstrated competence in using digital tools for market analysis, monitoring, or reporting." },
      { id: "biz_E2", text: "Demonstrated competence in applying institutional information systems." },
      { id: "biz_E3", text: "Demonstrated competence in accurate, secure, and responsible data management." },
      { id: "biz_E4", text: "Demonstrated competence in digital coordination and communication." },
      { id: "biz_E5", text: "Consistent adherence to data security, confidentiality, and integrity requirements." },
    ]
  },
  sectionF: {
    title: "SECTION F: CLIMATE-SMART MARKETS & SUSTAINABILITY",
    questions: [
      { id: "biz_F1", text: "Demonstrated competence in climate-resilient market planning." },
      { id: "biz_F2", text: "Demonstrated competence in resource efficiency and sustainability in value chains." },
      { id: "biz_F3", text: "Demonstrated competence in risk mitigation for climate-related market shocks." },
      { id: "biz_F4", text: "Demonstrated competence in environmental safeguards in business practices." },
      { id: "biz_F5", text: "Demonstrated competence in aligning business goals with national sustainability goals." },
    ]
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE & PROFESSIONAL PRACTICE",
    questions: [
      { id: "biz_G1", text: "Demonstrated competence in planning and managing business development programmes." },
      { id: "biz_G2", text: "Demonstrated competence in coordination with stakeholders across sectors." },
      { id: "biz_G3", text: "Demonstrated competence in adherence to standards, ethics, and accountability." },
      { id: "biz_G4", text: "Demonstrated competence in time, meeting, and workload management." },
      { id: "biz_G5", text: "Demonstrated competence in continuous professional improvement." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "biz_H1", text: "What future skills do you anticipate needing most to enhance market access and business development?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "biz_R1", text: "Key constraints affecting effective business service delivery in your context." },
      { id: "biz_R2", text: "Relevance and usability of your education/training for current demands." },
      { id: "biz_R3", text: "Priority capacity investments to improve market outcomes." },
    ]
  }
};

export const landTechnicalSkills = {
  sectionA: {
    title: "SECTION A: TECHNICAL & REGULATORY COMPETENCE",
    questions: [
      { id: "land_A1", text: "Demonstrated competence in land administration, planning, or mapping within one’s specialisation." },
      { id: "land_A2", text: "Demonstrated competence in applying land laws, policies, and regulations." },
      { id: "land_A3", text: "Demonstrated competence in land-use planning or spatial analysis." },
      { id: "land_A4", text: "Demonstrated competence in tenure security processes." },
      { id: "land_A5", text: "Demonstrated competence in quality assurance of land records and data." },
    ]
  },
  sectionB: {
    title: "SECTION B: SERVICE DELIVERY & COORDINATION",
    questions: [
      { id: "land_B1", text: "Demonstrated competence in land-related service delivery to stakeholders." },
      { id: "land_B2", text: "Demonstrated competence in coordination across Ministries, parastatals, and non-state actors." },
      { id: "land_B3", text: "Demonstrated competence in managing stakeholder expectations and disputes." },
      { id: "land_B4", text: "Demonstrated competence in field verification and documentation." },
      { id: "land_B5", text: "Demonstrated competence in feedback loops to inform policy and planning." },
    ]
  },
  sectionC: {
    title: "SECTION C: DIGITAL & GEOSPATIAL SKILLS",
    questions: [
      { id: "land_C1", text: "Demonstrated competence in GIS, mapping, or spatial tools (where relevant)." },
      { id: "land_C2", text: "Demonstrated competence in land information systems." },
      { id: "land_C3", text: "Demonstrated competence in data integrity and security." },
      { id: "land_C4", text: "Demonstrated competence in digital coordination and reporting." },
      { id: "land_C5", text: "Demonstrated competence in applying technology to improve land services." },
    ]
  },
  sectionD: {
    title: "SECTION D: BUSINESS, PLANNING & VALUE CREATION",
    questions: [
      { id: "land_D1", text: "Demonstrated competence in linking land use to productivity and investment." },
      { id: "land_D2", text: "Demonstrated competence in planning for rural industrialisation." },
      { id: "land_D3", text: "Demonstrated competence in advising on land-use efficiency." },
      { id: "land_D4", text: "Demonstrated competence in balancing development and sustainability." },
      { id: "land_D5", text: "Demonstrated competence in applying business consciousness to land services." },
    ]
  },
  sectionE: {
    title: "SECTION E: CLIMATE & SUSTAINABILITY",
    questions: [
      { id: "land_E1", text: "Demonstrated competence in climate-informed land-use planning." },
      { id: "land_E2", text: "Demonstrated competence in environmental safeguards." },
      { id: "land_E3", text: "Demonstrated competence in resilience planning." },
      { id: "land_E4", text: "Demonstrated competence in sustainable land management." },
      { id: "land_E5", text: "Demonstrated competence in aligning land services with national goals." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "land_H1", text: "What future skills do you anticipate needing most for land administration?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "land_R1", text: "Constraints affecting effective land administration/planning." },
      { id: "land_R2", text: "Education/training relevance to land sector demands." },
      { id: "land_R3", text: "Priority capacity improvements for tenure and productivity." },
    ]
  }
};

export const corporateTechnicalSkills = {
  sectionA: {
    title: "SECTION A: PROFESSIONAL & FUNCTIONAL COMPETENCE",
    questions: [
      { id: "corp_A1", text: "Demonstrated competence in applying professional knowledge within one’s support function." },
      { id: "corp_A2", text: "Demonstrated competence in policy, administrative, or financial systems relevant to the role." },
      { id: "corp_A3", text: "Demonstrated competence in records, procurement, HR, finance, or ICT practices (as applicable)." },
      { id: "corp_A4", text: "Demonstrated competence in service quality and compliance." },
      { id: "corp_A5", text: "Demonstrated competence in continuous functional improvement." },
    ]
  },
  sectionB: {
    title: "SECTION B: STRATEGY, OVERSIGHT & ACCOUNTABILITY",
    questions: [
      { id: "corp_B1", text: "Demonstrated competence in supporting strategic planning and execution." },
      { id: "corp_B2", text: "Demonstrated competence in oversight, controls, and risk management." },
      { id: "corp_B3", text: "Demonstrated competence in performance support (not appraisal)." },
      { id: "corp_B4", text: "Demonstrated competence in governance reporting." },
      { id: "corp_B5", text: "Demonstrated competence in accountability systems." },
    ]
  },
  sectionC: {
    title: "SECTION C: COORDINATION & STAKEHOLDER MANAGEMENT",
    questions: [
      { id: "corp_C1", text: "C1. Demonstrated competence in coordination across units and institutions." },
      { id: "corp_C2", text: "C2. Demonstrated competence in managing internal and external stakeholders." },
      { id: "corp_C3", text: "C3. Demonstrated competence in meeting and information management." },
      { id: "corp_C4", text: "C4. Demonstrated competence in communication and facilitation." },
      { id: "corp_C5", text: "C5. Demonstrated competence in alignment and mobilisation of sub-leaders." },
    ]
  },
  sectionD: {
    title: "SECTION D: DIGITAL & INFORMATION MANAGEMENT",
    questions: [
      { id: "corp_D1", text: "Demonstrated competence in institutional digital systems." },
      { id: "corp_D2", text: "Demonstrated competence in data quality and security." },
      { id: "corp_D3", text: "Demonstrated competence in digital reporting and dashboards." },
      { id: "corp_D4", text: "Demonstrated competence in information governance." },
      { id: "corp_D5", text: "Demonstrated competence in digital adaptation." },
    ]
  },
  sectionE: {
    title: "SECTION E: ORGANISATIONAL CULTURE & 21ST-CENTURY SKILLS",
    questions: [
      { id: "corp_E1", text: "E1. Demonstrated competence in teamwork and collaboration." },
      { id: "corp_E2", text: "E2. Demonstrated competence in coaching and mentoring." },
      { id: "corp_E3", text: "E3. Demonstrated competence in diversity and inclusion management." },
      { id: "corp_E4", text: "E4. Demonstrated competence in change and cultural transformation." },
      { id: "corp_E5", text: "E5. Demonstrated competence in problem-solving and adaptability." },
    ]
  },
  sectionH: {
    title: "SECTION H: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "corp_H1", text: "What future skills do you anticipate needing most to support ministry operations?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION (R)",
    type: "text",
    questions: [
      { id: "corp_R1", text: "R1. Constraints limiting effective corporate and support service delivery." },
      { id: "corp_R2", text: "R2. Education/training relevance to current and emerging needs." },
      { id: "corp_R3", text: "R3. Priority institutional reforms or capacity investments." },
    ]
  }
};

export const executiveTechnicalSkills = {
  sectionA: {
    title: "SECTION A: STRATEGIC LEADERSHIP & POLICY DIRECTION",
    questions: [
      { id: "exec_A1", text: "Demonstrated competence in aligning mandates and priorities to AFSRTS II and Vision 2030." },
      { id: "exec_A2", text: "Demonstrated competence in translating national policy into implementable strategies and programmes." },
      { id: "exec_A3", text: "Demonstrated competence in long-term planning under uncertainty and risk." },
      { id: "exec_A4", text: "Demonstrated competence in ensuring policy coherence across departments, directorates, and sectors." },
      { id: "exec_A5", text: "Demonstrated competence in balancing political, technical, and institutional considerations in decision-making." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_A6D", text: "Demonstrated competence in aligning departmental strategies and resources to directorate and national priorities." }
      ],
      "Chief Director": [
        { id: "exec_A6C", text: "Demonstrated competence in steering multi-departmental strategy and portfolio coherence." }
      ],
      "Permanent Secretary": [
        { id: "exec_A6P", text: "Demonstrated competence in shaping national or sector-wide agricultural policy direction." },
        { id: "exec_A7P", text: "Demonstrated competence in anticipating future policy and system demands beyond the current planning cycle." }
      ]
    }
  },
  sectionB: {
    title: "SECTION B: SYSTEMS OVERSIGHT, DELIVERY & ACCOUNTABILITY",
    questions: [
      { id: "exec_B1", text: "Demonstrated competence in overseeing programme and project delivery." },
      { id: "exec_B2", text: "Demonstrated competence in establishing and using accountability and assurance mechanisms." },
      { id: "exec_B3", text: "Demonstrated competence in supporting performance through systems and processes (not appraisal)." },
      { id: "exec_B4", text: "Demonstrated competence in identifying, managing, and escalating risks." },
      { id: "exec_B5", text: "Demonstrated competence in ensuring value-for-money and delivery discipline." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_B6D", text: "Demonstrated competence in coordinating delivery across units within a department." }
      ],
      "Chief Director": [
        { id: "exec_B6C", text: "Demonstrated competence in enforcing delivery discipline across multiple departments." }
      ],
      "Permanent Secretary": [
        { id: "exec_B6P", text: "Demonstrated competence in institutionalising a Ministry-wide culture of accountability." },
        { id: "exec_B7P", text: "Demonstrated competence in aligning delivery systems to national reform and fiscal realities." }
      ]
    }
  },
  sectionC: {
    title: "SECTION C: AGRICULTURAL SYSTEMS, VALUE CHAINS & FARMER RELEVANCE",
    questions: [
      { id: "exec_C1", text: "Demonstrated competence in understanding agricultural production systems." },
      { id: "exec_C2", text: "Demonstrated competence in value-chain and agribusiness dynamics." },
      { id: "exec_C3", text: "Demonstrated competence in appreciating diverse farmer typologies and constraints." },
      { id: "exec_C4", text: "Demonstrated competence in grounding leadership decisions in farmer realities." },
      { id: "exec_C5", text: "Demonstrated competence in ensuring programmes create tangible farmer and market value." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_C6D", text: "Demonstrated competence in high-level agricultural systems oversight." }
      ]
    }
  },
  sectionD: {
    title: "SECTION D: RESEARCH, INNOVATION & MODERNISATION",
    questions: [
      { id: "exec_D1", text: "Demonstrated competence in using research and evidence in decision-making." },
      { id: "exec_D2", text: "Demonstrated competence in promoting innovation, mechanisation, and modernisation." },
      { id: "exec_D3", text: "Demonstrated competence in supporting technology adoption and scaling." },
      { id: "exec_D4", text: "Demonstrated competence in linking research and innovation to productivity and business outcomes." },
      { id: "exec_D5", text: "Demonstrated competence in institutional learning and knowledge use." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_D6D", text: "Demonstrated competence in leading digital and innovation strategies." }
      ]
    }
  },
  sectionE: {
    title: "SECTION E: CLIMATE, NATURAL RESOURCES & RESILIENCE",
    questions: [
      { id: "exec_E1", text: "Demonstrated competence in climate-smart agriculture leadership." },
      { id: "exec_E2", text: "Demonstrated competence in drought, flood, pest, and shock preparedness." },
      { id: "exec_E3", text: "Demonstrated competence in sustainable land and natural resource governance." },
      { id: "exec_E4", text: "Demonstrated competence in balancing development and environmental sustainability." },
      { id: "exec_E5", text: "Demonstrated competence in building institutional resilience and adaptive capacity." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_E6D", text: "Demonstrated competence in strategic resource mobilisation and partnership oversight." }
      ]
    }
  },
  sectionF: {
    title: "SECTION F: MARKETS, FINANCE & RURAL INDUSTRIALISATION",
    questions: [
      { id: "exec_F1", text: "Demonstrated competence in linking agriculture to rural industrialisation and job creation." },
      { id: "exec_F2", text: "Demonstrated competence in promoting agro-processing, SMEs, and value addition." },
      { id: "exec_F3", text: "Demonstrated competence in agricultural markets and trade policy." },
      { id: "exec_F4", text: "Demonstrated competence in agricultural finance and risk management frameworks." },
      { id: "exec_F5", text: "Demonstrated competence in steering agriculture as a business and growth sector." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_F6D", text: "Demonstrated competence in fostering high-performance organisational culture." }
      ]
    }
  },
  sectionG: {
    title: "SECTION G: GOVERNANCE, INSTITUTIONS & STAKEHOLDER MANAGEMENT",
    questions: [
      { id: "exec_G1", text: "Demonstrated competence in public-sector governance and accountability." },
      { id: "exec_G2", text: "Demonstrated competence in decentralisation and provincial coordination." },
      { id: "exec_G3", text: "Demonstrated competence in stakeholder engagement (state and non-state actors)." },
      { id: "exec_G4", text: "Demonstrated competence in inter-ministerial and whole-of-government coordination." },
      { id: "exec_G5", text: "Demonstrated competence in clarifying mandates, roles, and institutional interfaces." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_G6D", text: "Demonstrated competence in coordinating stakeholders at departmental level." }
      ]
    }
  },
  sectionH: {
    title: "SECTION H: PEOPLE, CULTURE & 21ST-CENTURY LEADERSHIP",
    questions: [
      { id: "exec_H1", text: "Demonstrated competence in mobilising and aligning subordinate leaders." },
      { id: "exec_H2", text: "Demonstrated competence in coaching, mentoring, and talent development." },
      { id: "exec_H3", text: "Demonstrated competence in diversity and inclusion management." },
      { id: "exec_H4", text: "Demonstrated competence in driving organisational and cultural transformation." },
      { id: "exec_H5", text: "Demonstrated competence in adaptability, problem-solving, and learning agility." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_H6D", text: "Demonstrated competence in developing leadership capability within a department." }
      ]
    }
  },
  sectionI: {
    title: "SECTION I: DIGITAL, DATA & ADAPTIVE MANAGEMENT",
    questions: [
      { id: "exec_I1", text: "Demonstrated competence in using data for decision-making." },
      { id: "exec_I2", text: "Demonstrated competence in leveraging ZIMSTAT and Vision 2030 data systems." },
      { id: "exec_I3", text: "Demonstrated competence in strategic (not just functional) digital fluency." },
      { id: "exec_I4", text: "Demonstrated competence in monitoring, evaluation, and learning systems." },
      { id: "exec_I5", text: "Demonstrated competence in commissioning and using strategic “deep dives”." }
    ],
    roleSpecific: {
      "Director": [
        { id: "exec_I6D", text: "Demonstrated competence in integrating data and learning into departmental management." }
      ]
    }
  },
  sectionK: {
    title: "SECTION K: ANTICIPATED FUTURE SKILLS",
    type: "text",
    questions: [
      { id: "exec_K1", text: "What future skills do you anticipate needing most to enhance extension services?" }
    ]
  },
  sectionR: {
    title: "FINAL REFLECTION",
    type: "text",
    questions: [
      { id: "exec_R1", text: "Previous capacity-building initiatives undertaken and extent to which acquired skills are utilised." },
      { id: "exec_R2", text: "Key institutional or systemic constraints affecting effective delivery." },
      { id: "exec_R3", text: "Three priority actions to strengthen agricultural transformation delivery." }
    ]
  }
};

export const trainingData = {
  title: "SECTION 5: TRAINING AND DEVELOPMENT",
  questions: [
    {
      id: "train_Q1",
      text: "Which of the following training providers have you participated in for agricultural skills development? (Select all that apply)",
      type: "checkbox",
      options: [
        "Public agricultural colleges",
        "Private agricultural training institutions",
        "Online agricultural training platforms",
        "NGO or community-based training programs",
        "Farmer field schools or extension services",
        "Research institutes or specialized training centres",
        "Other (please specify)"
      ]
    },
    {
      id: "train_Q2",
      text: "Are you willing to reskill/upskill in your field of work?",
      type: "select",
      options: ["Yes", "No"]
    },
    {
      id: "train_Q3",
      text: "What new skills do you think will be essential for your specific agricultural cluster in the next 5 to 10 years, and why?",
      type: "text"
    },
    {
      id: "train_Q4",
      text: "Which types of training methods do you prefer for learning new skills, reskilling/upskilling?",
      type: "checkbox",
      options: [
        "Lecture room-based training or workshops",
        "On-the-job or practical hands-on training",
        "Online or e-learning courses",
        "Peer-to-peer learning or group discussions"
      ]
    },
    {
      id: "train_Q5",
      text: "What challenges have you encountered that make it difficult to acquire new skills?",
      type: "text"
    },
    {
      id: "train_Q6",
      text: "What recommendations do you have for improving agricultural training policies and curricula to better meet the current and future needs of the Agricultural sector?",
      type: "text"
    }
  ]
};

export const challengesData = {
  title: "SECTION 6: CHALLENGES FACED IN EXECUTION OF DUTIES",
  questions: [
    { id: "chall_Q1", text: "What challenges are you facing when performing your duties?", type: "text" },
    { id: "chall_Q2", text: "What future challenges do you foresee impacting your agricultural sub-sector?", type: "text" }
  ]
};

export const generalSkills = {
  title: "SECTION 2: REQUIRED KNOWLEDGE & SKILLS",
  questions: [
    { id: "gen_2A", title: "2A Communication", text: "How do you rate yourself in conveying information, instructions and feedback to colleagues, workers and stakeholders through verbal, written and digital means?" },
    { id: "gen_2B", title: "2B Problem-Solving", text: "How capable are you at identifying challenges, analysing situations and developing practical solutions in dynamic work environments?" },
    { id: "gen_2C", title: "2C Adaptability & Flexibility", text: "How effectively do you adjust to changing conditions, new technologies, market demands and unexpected challenges?" },
    { id: "gen_2D", title: "2D Time Management", text: "How well do you prioritize tasks to ensure efficient operations?" },
    { id: "gen_2E", title: "2E Networking", text: "How effectively do you build and maintain professional relationships to access information, resources and opportunities?" }
  ]
};

export const digitalSkills = {
  title: "SECTION 3: DIGITAL SKILLS",
  questions: [
    { id: "dig_3A", title: "3A Digital Communication", text: "How do you rate your ability to use digital tools effectively to communicate with colleagues, clients and stakeholders? e.g. email, messaging apps, social media" },
    { id: "dig_3B", title: "3B Data Management and Analysis", text: "How capable are you at collecting, organizing, and analysing digital data to support decision-making and improve business or operational outcomes?" },
    { id: "dig_3C", title: "3C Use of Agricultural Technology", text: "How well can you operate and adapt to digital technologies and automated systems specific to agriculture. e.g. sensors, drones, farm management software?" },
    { id: "dig_3D", title: "3D Cybersecurity Awareness", text: "How knowledgeable are you in recognizing digital security risks and applying basic cybersecurity practices to protect information and systems?" },
    { id: "dig_3E", title: "3E Digital Literacy for Innovation", text: "How confident are you in using digital tools to find new information, learn new skills and implement innovative solutions in your work environment?" }
  ]
};
