/**
 * ---------------------------------------------------------------------
 * CLINIC CONFIG — single source of truth
 * ---------------------------------------------------------------------
 * Client configuration for Dr. Swatantra's Dental Care, Moradabad.
 * The clinic address, public clinic number and listed hours were found
 * in public clinic/business listings. Confirm them with the clinic before
 * the site goes live because directory information can change.
 *
 * Logo intentionally remains the existing /images/logo.png.
 * Replace /public/images/doctor.png with an approved photo of
 * Dr. Swatantra Agarwal before deployment; do not reuse the previous
 * clinic's doctor photograph.
 * ---------------------------------------------------------------------
 */

export const clinic = {
  branding: {
    logo: "/images/logo.png",
  },

  // Shown in the navbar logo, WhatsApp messages, and appointment card
  name: "Dr. Swatantra's Dental Care",

  // Short version used in the navbar logo (top line)
  shortName: "Dr. Swatantra",

  // Small subtitle under the short name in the navbar
  tagline: "Dental Care",

  // Badge text shown above the hero heading
  locationTagline: "Moradabad · Dental Implants & Prosthodontics",

  doctor: {
    name: "Dr. Swatantra Agarwal",
    qualification: "MDS – Prosthodontics (Crown & Bridge)",
    // Keep this path so the component continues to work; replace the image
    // at this path with the new doctor's approved photograph.
    photo: "/images/doctor.png",
    photoAlt: "Dr. Swatantra Agarwal",
  },

  contact: {
    // Clinic number published in business listings; confirm before launch.
    phoneDisplay: "+91 97617 17179",
    // Digits only, no +, no spaces — used to build tel:/wa.me links
    phoneDigits: "919761717179",
    // No clinic email address could be verified in the public listings.
    email: "",
  },

  address: {
    lines: [
      "Gate No. 1, Opp. Reserve Police Line",
      "Shanker Vihar Colony, Civil Lines",
      "Near Titus School, Moradabad",
      "Uttar Pradesh 244001",
    ],
    // Google Maps directions link for the Moradabad clinic listing
    mapsLink:
      "https://www.google.com/maps/dir/?api=1&destination=Dr+Swatantra%27s+Dental+Care%2C+Opposite+Police+Line+Gate+No.+1%2C+Near+Titus+School%2C+Civil+Lines%2C+Moradabad+244001%2C+Moradabad%2C+244001",
    // Google Maps embed link for the Moradabad clinic listing
    mapsEmbedSrc:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sDr+Swatantra's+Dental+Care,+Opposite+Police+Line+Gate+No.+1,+Near+Titus+School,+Civil+Lines,+Moradabad+244001,+Moradabad",
  },

  hours: {
    days: "Monday – Saturday",
    morning: "10:00 AM – 2:00 PM",
    evening: "5:00 PM – 8:00 PM",
    closedNote: "Sunday: Closed",
    // Used by the appointment form's time-slot dropdown (24hr, half-open ranges)
    sessions: [
      { startHour: 10, endHour: 14 }, // 10:00 AM – 2:00 PM
      { startHour: 17, endHour: 20 }, // 5:00 PM – 8:00 PM
    ],
  },

  // Public doctor profiles list 37–38 years of experience; 37+ is used
  // conservatively. Confirm the exact figure with the clinic before launch.
  stats: [
    { value: "37+", label: "Years of experience" },
    { value: "MDS", label: "Prosthodontics" },
  ],
} as const;

/* ---------------------------------------------------------------------
 * Small helpers built from the config above — no need to edit these.
 * ------------------------------------------------------------------- */

export const phoneLink = `tel:+${clinic.contact.phoneDigits}`;

export const mailtoLink = clinic.contact.email
  ? `mailto:${clinic.contact.email}`
  : "";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${clinic.contact.phoneDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
