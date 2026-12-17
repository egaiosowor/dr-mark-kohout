// Site settings.
export const site = {
  "doctor": "Dr Mark Kohout",
  "title": "Specialist Plastic, Cosmetic & Reconstructive Surgeon",
  "credentials": "FRACS (Plast)",
  "ahpra": "MED0001133000",
  "phone": "1300 55 11 51",
  "email": "",
  "disclaimer": "All surgery carries risks. Individual results vary and depend on your anatomy and healing. Consultation with a qualified medical practitioner is required.",
  "locations": [
    {
      "name": "Sydney Clinic (Glebe)",
      "address": "Suite 2, 37 Bay St, Glebe NSW 2037",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Australia+Plastic+Surgery,+Suite+2,+37+Bay+St,+Glebe+NSW+2037"
    },
    {
      "name": "Orange Clinic",
      "address": "Bloomfield Specialist Centre, Level 5, 1521 Forest Rd, Orange NSW 2800",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bloomfield+Specialist+Centre,+Level+5,+1521+Forest+Rd,+Orange+NSW+2800"
    }
  ],
  "hours": "Monday–Friday, 8:30am–5:00pm",
  "openingHours": [
    {
      "days": "Monday – Friday",
      "time": "8:30 AM – 5:00 PM"
    },
    {
      "days": "Saturday – Sunday",
      "time": "Closed"
    }
  ],
  "social": {
    "facebook": "https://www.facebook.com/DrMarkKohoutPlasticSurgeon/",
    "instagram": "https://www.instagram.com/drmarkkohout/"
  },
  "nav": [
    {
      "label": "About",
      "href": "/about"
    },
    {
      "label": "Procedures",
      "href": "/procedures"
    },
    {
      "label": "Prices",
      "href": "/prices",
      "children": [
        { "label": "Breast Surgery", "href": "/prices/breast-surgery" },
        { "label": "Body Surgery", "href": "/prices/body-surgery" },
        { "label": "Face Surgery", "href": "/prices/face-surgery" },
        { "label": "Skin Surgery", "href": "/prices/skin-surgery" },
        { "label": "Genital Surgery", "href": "/prices/genital-surgery" }
      ]
    },
    {
      "label": "FAQs",
      "href": "/faq"
    },
    {
      "label": "Blog",
      "href": "/blog"
    },
    {
      "label": "Shop",
      "href": "/shop"
    }
  ]
} as const;
