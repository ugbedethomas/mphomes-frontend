export const site = {
  name: "MP Homes LTD",
  tagline: "Property Ownership, With Greater Confidence.",
  website: "www.mphomes.ng",
  primaryPhoneDisplay: "08068256189",
  whatsappNumber: "2348068256189",
  whatsappDisplay: "+234 806 825 6189",
  officeAddress:
    "House 1 C-close, 6th Avenue Gwarinpa by Charley Boy's House, FCT Abuja.",
  city: "Abuja",
  country: "Nigeria",
} as const;

export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};