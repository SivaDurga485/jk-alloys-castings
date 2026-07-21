export const company = {
  name: "J K Alloys Castings",
  shortName: "J K Alloys",
  tagline: "Precision Castings, Poured to Spec",
  subTagline:
    "Leading manufacturer and wholesaler of Aluminium, Stainless Steel and Gunmetal castings, built to run in the harshest duty cycles.",
  founded: 2011,
  founder: "Jakkam Krupakar",
  contactPerson: "Krupakar",
  contactRole: "Proprietor",
  businessType: "Manufacturer & Wholesaler (Proprietorship)",
  employeeRange: "26–50",
  natureOfBusiness: ["Manufacturer", "Wholesaler", "Retailer", "Factory / Manufacturing Unit"],
  location: {
    district: "Prakasam",
    state: "Andhra Pradesh",
    country: "India",
    display: "Prakasam, Andhra Pradesh, India",
  },
  phone: {
    raw: "917942713426",
    display: "+91 79427 13426",
  },
} as const;

export const phoneLinks = {
  tel: `tel:+${company.phone.raw}`,
  whatsapp: (message?: string) =>
    `https://wa.me/${company.phone.raw}${message ? `?text=${encodeURIComponent(message)}` : ""}`,
  mailtoFallback: (subject: string, body: string) =>
    `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};

export const stats = [
  { value: 2011, label: "Founded", suffix: "" },
  { value: 14, label: "Years casting", suffix: "+" },
  { value: 50, label: "Skilled workforce", suffix: "" },
  { value: 9, label: "Alloy product lines", suffix: "" },
] as const;
