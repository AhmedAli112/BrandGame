export const scenarios = [
  { id: 'local', title: 'Local Service Brand', problem: 'Low trust, price pressure, generic claims.', playable: true },
  { id: 'digital', title: 'Digital Consumer Platform', problem: 'Category sameness, low retention, unclear reason to choose.', playable: false },
  { id: 'b2b', title: 'B2B Tech Brand', problem: 'Low trust, explainability, sales narrative difficulty.', playable: false }
];

export const rootsPools = {
  persona: ['Hotel Manager', 'Homeowner', 'Restaurant Owner', 'Founder'],
  trigger: ['Guest Complaint', 'New Inspection', 'Repeated Problem', 'Price Comparison'],
  fear: ['Losing Reputation', 'Wasting Money', 'Unsafe Service', 'Looking Unprofessional'],
  progress: ['Make a Safer Decision', 'Feel in Control', 'Avoid Embarrassment', 'Save Time'],
  proof: ['Service Report', 'Written Guarantee', 'Customer Review', 'Clear Process']
};

export const strongRootCombos = [
  ['Hotel Manager', 'Guest Complaint', 'Losing Reputation', 'Make a Safer Decision', 'Service Report'],
  ['Restaurant Owner', 'New Inspection', 'Looking Unprofessional', 'Feel in Control', 'Clear Process'],
  ['Homeowner', 'Repeated Problem', 'Unsafe Service', 'Feel in Control', 'Written Guarantee']
];

export const promises = ['Safe', 'Fast', 'Professional', 'Premium', 'Trusted'];
export const evidences = ['Certification', 'Service Report', 'Written Guarantee', 'Clear Process', 'Trained Staff', 'Customer Review', 'Modern Logo', 'Nice Colors', 'Social Media Posts'];

export const strongProofRules: Record<string, string[]> = {
  Safe: ['Certification', 'Clear Process', 'Written Guarantee'],
  Professional: ['Service Report', 'Trained Staff', 'Clear Process'],
  Trusted: ['Customer Review', 'Written Guarantee', 'Service Report'],
  Fast: ['Clear Process', 'Customer Review', 'Service Report'],
  Premium: ['Trained Staff', 'Clear Process', 'Customer Review']
};
