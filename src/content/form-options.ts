// Figma shows one value per dropdown; the rest reuse lists that appear elsewhere in the design
// (Find a wakeel practice-area filters, the cities the site names). Replace when the real lists exist.
const AREAS = ["Corporate & Commercial", "Banking & Financial Writs", "Constitutional & High Court Writs", "Criminal Defense & Bail", "IP & Trademarks (IPO Pakistan)"];

export const BRIEF_CATEGORIES = ["Property Title & Land Disputes", "Civil Litigation & Land", ...AREAS];
export const CONSOLE_PRACTICE_AREAS = ["Civil Litigation & Land Disputes", ...AREAS];
export const CONSOLE_BENCHES = [
  "Karachi (Sindh High Court & Sessions)",
  "Lahore (Lahore High Court & Sessions)",
  "Islamabad (Islamabad High Court & Sessions)",
  "Rawalpindi (LHC Rawalpindi Bench & Sessions)",
  "Peshawar (Peshawar High Court & Sessions)",
];
export const FIND_CITIES = ["All Pakistan (Karachi, Lahore, ICT, Peshawar)", "Karachi", "Lahore", "Islamabad (ICT)", "Rawalpindi", "Peshawar"];
// Not in the design: derived from the fields each advocate card shows (rating, fee, experience).
export const ADVOCATE_SORTS = ["Most Relevant", "Highest Rated", "Fee: Low to High", "Most Experienced"];
