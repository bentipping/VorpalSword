export const connectionTypeOptions = [
  { name: "Communicates Using", type: "suggested" },
  { name: "Communicates With", type: "suggested" },
  { name: "Linked to", type: "device" },
  { name: "Communicates With", type: "device" },
  { name: "Communicates Using", type: "device" },
  { name: "Correlated", type: "device" },
  { name: "Located At", type: "location" },
  { name: "Refers To", type: "reference" }
];

export const connectionClassificationsOptions = [
  { name: "Public", type: "classification" },
  { name: "Internal", type: "classification" },
  { name: "Confidential", type: "classification" },
  { name: "Restricted", type: "classification" }
];

export const connectionRestrictionsOptions = [
  "For Office Use Only",
  "Sensitive",
  "Private",
  "Internal Members Only"
];