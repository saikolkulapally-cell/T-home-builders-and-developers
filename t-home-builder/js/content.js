/*
  T- Home Builders and Developers — single content source
  --------------------------------------------------------
  Edit the facts and copy in this file. Do not edit layout markup for routine updates.
  Missing facts are written in square brackets, for example [SITE URL].
  Read README.md for the full placeholder checklist and image/form setup.
*/
window.SITE_CONTENT = {
  site: {
    name: "T- Home Builders and Developers",
    brandLines: ["T- Home", "Builders and Developers"],
    location: "Badangpet, Hyderabad",
    language: "en-IN",
    url: "[SITE URL]",
    metaTitle: "2 and 3 BHK flats for sale in Badangpet, Hyderabad | T- Home Builders and Developers",
    metaDescription:
      "2 and 3 BHK flats for sale in Badangpet, Hyderabad 500058. Built-up areas from 1,020 to 1,925 sq ft, five floors, east and west facing, listed at ₹54 lakh. Contact owner Ajay.",
    ogImage: "assets/images/og-preview.jpg",
    ogImageAlt: "T- Home Builders and Developers building in Badangpet, Hyderabad, with the listed price and flat sizes.",
    disclaimer:
      "Information on this page was supplied by the owner and can change. Confirm price, area, parking and maintenance directly with Ajay before paying any amount."
  },

  ui: {
    skipToContent: "Skip to content",
    menu: "Menu",
    closeMenu: "Close",
    primaryCta: "Message the owner on WhatsApp",
    call: "Call",
    nav: [
      { label: "Overview", href: "#home" },
      { label: "Rooms", href: "#rooms" },
      { label: "Photos", href: "#photos" },
      { label: "Details", href: "#details" },
      { label: "Location", href: "#location" },
      { label: "Contact", href: "#contact" }
    ],
    galleryCtaHeading: "Want to see the flat in person?",
    galleryCtaText: "Ask Ajay which 2 BHK or 3 BHK unit is available and when you can visit.",
    afterDetailsCtaText: "Ask about the final price, availability and a visit time before you pay any token amount.",
    lightbox: {
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
      label: "Photo viewer"
    },
    form: {
      nameLabel: "Your name",
      namePlaceholder: "Full name",
      phoneLabel: "Phone number",
      phonePlaceholder: "10-digit mobile number",
      emailLabel: "Email (optional)",
      emailPlaceholder: "you@example.com",
      visitLabel: "Preferred visit date and time",
      messageLabel: "Message",
      messagePlaceholder: "Ask about the 2 BHK or 3 BHK flat, availability or a visit.",
      honeypotLabel: "Leave this field empty",
      submit: "Send inquiry",
      submitWhatsapp: "Send inquiry on WhatsApp",
      requiredNote: "Fields marked with an asterisk are required.",
      privacy:
        "Your details are used only to answer this inquiry. This site sets no analytics cookies.",
      success: "Thank you. Your inquiry was sent to Ajay.",
      successFallback:
        "Your email app should open with the inquiry. If it does not, call or message Ajay directly.",
      error: "The inquiry could not be sent. Call or message Ajay directly instead.",
      notConfigured:
        "Thanks. To send this inquiry, call or message Ajay on WhatsApp.",
      sending: "Sending your inquiry...",
      whatsappOpening:
        "Opening WhatsApp with your details. Press send in WhatsApp to deliver your inquiry to Ajay.",
      whatsappFallback:
        "If WhatsApp did not open, use the link below. Ajay receives your inquiry only after you press send in WhatsApp.",
      errors: {
        name: "Enter your name.",
        phone: "Enter a phone number with at least 10 digits.",
        email: "Enter a valid email address or leave this field empty.",
        visit: "Choose a preferred visit date and time.",
        message: "Add a message with at least 10 characters.",
        summary: "Please check the highlighted fields."
      }
    }
  },

  owner: {
    name: "Ajay",
    phoneDisplay: "9000 217 837",
    phoneHref: "tel:+919000217837",
    whatsapp: "919000217837",
    // Optional: add Ajay's email only if you switch the form to email delivery.
    email: "",
    negotiationDisplay: "For negotiation, call 9000 217 837",
    negotiationHref: "tel:+919000217837",
    whatsappMessage:
      "Hello Ajay, I am interested in the 2 and 3 BHK flats at T- Home Builders and Developers in Badangpet. Please share the price for the flat type I want and a time to visit."
  },

  hero: {
    headline: "A corner home that gets the morning light.",
    support:
      "2 and 3 BHK flats in Badangpet, Hyderabad, with parking, lift, generator and 24/7 security.",
    // Confirmed starting price. Keep every price reference on the page in sync.
    price: "Starting at ₹54 lakh",
    bookLabel: "Book a site visit",
    seeLabel: "See the flats",
    alt: "Aerial view of the apartment building at sunrise",
    caption: "Artist's impression"
  },

  photos: {
    title: "Photos",
    intro:
      "Exterior photos were supplied by the owner. Interior images marked as virtually staged are for illustration, so visit the flat to see the actual finish.",
    items: [
      {
        src: "assets/images/exterior-street-640.webp",
        srcset:
          "assets/images/exterior-street-448.webp 448w, assets/images/exterior-street-640.webp 640w, assets/images/exterior-street-896.webp 896w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 896,
        height: 1200,
        alt:
          "T- Home Builders and Developers apartment building in Badangpet, Hyderabad, seen from the street. The five-storey facade has balconies and a car is parked in front.",
        caption: "Street view of the five-floor building.",
        kind: "Owner-supplied exterior photo",
        placeholder: false
      },
      {
        src: "assets/images/exterior-front-800.webp",
        srcset:
          "assets/images/exterior-front-480.webp 480w, assets/images/exterior-front-800.webp 800w, assets/images/exterior-front-1200.webp 1200w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 1200,
        height: 1600,
        alt:
          "T- Home Builders and Developers building in Badangpet from a low angle, with a yellow flats-for-sale banner at the entrance.",
        caption: "The entrance side of the building and the sales banner.",
        kind: "Owner-supplied exterior photo",
        placeholder: false
      },
      {
        src: "assets/images/room-living-1000.webp",
        srcset:
          "assets/images/room-living-640.webp 640w, assets/images/room-living-1000.webp 1000w, assets/images/room-living-1600.webp 1600w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 1600,
        height: 893,
        alt:
          "Living room with a cream sofa, green armchair, jute rug and a glass door opening to the balcony.",
        caption: "Living room.",
        kind: "Virtually staged image",
        // placeholder: true only keeps the landscape tile layout; these are no longer placeholder images.
        placeholder: true
      },
      {
        src: "assets/images/room-kitchen-1000.webp",
        srcset:
          "assets/images/room-kitchen-640.webp 640w, assets/images/room-kitchen-1000.webp 1000w, assets/images/room-kitchen-1337.webp 1337w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 1337,
        height: 746,
        alt:
          "L-shaped kitchen with sage green cabinets, black granite counter, open shelves and a steel refrigerator.",
        caption: "Kitchen.",
        kind: "Virtually staged image",
        placeholder: true
      },
      {
        src: "assets/images/room-bedroom-1000.webp",
        srcset:
          "assets/images/room-bedroom-640.webp 640w, assets/images/room-bedroom-1000.webp 1000w, assets/images/room-bedroom-1600.webp 1600w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 1600,
        height: 893,
        alt:
          "Bedroom with a double bed, sage and terracotta bedding, a wooden wardrobe and a sunny window.",
        caption: "Bedroom.",
        kind: "Virtually staged image",
        placeholder: true
      },
      {
        src: "assets/images/room-balcony-1000.webp",
        srcset:
          "assets/images/room-balcony-640.webp 640w, assets/images/room-balcony-1000.webp 1000w, assets/images/room-balcony-1376.webp 1376w",
        sizes: "(min-width: 1200px) 38vw, (min-width: 768px) 46vw, 100vw",
        width: 1376,
        height: 768,
        alt:
          "Balcony with a steel and glass railing looking out over the neighbourhood at sunset.",
        caption: "Balcony.",
        kind: "Photo",
        placeholder: true
      }
    ]
  },

  details: {
    title: "Flat details",
    intro:
      "These are the facts supplied for the building. Ask Ajay to confirm the exact unit and final price before paying any amount.",
    caption: "Flat and building details",
    sideLabel: "Owner",
    sideCopy:
      "For legal information, the final price and a visit, call Ajay directly.",
    rows: [
      { label: "Property", value: "2 and 3 BHK flats in a five-floor building" },
      { label: "Asking price", value: "₹54 lakh" },
      { label: "Built-up area", value: "1,020 to 1,925 sq ft" },
      { label: "Building floors", value: "5 floors" },
      { label: "Facing", value: "East and west" },
      { label: "Age", value: "About 2 years" },
      { label: "Furnishing", value: "Good" },
      { label: "Parking", value: "Available" },
      { label: "Lift", value: "Available" },
      { label: "Generator", value: "Available" },
      { label: "Maintenance", value: "Free" },
      {
        label: "Negotiation",
        value: "For negotiation, call 9000 217 837",
        href: "tel:+919000217837"
      },
      { label: "Building", value: "T- Home Builders and Developers, Badangpet, Hyderabad" },
      { label: "Address", value: "Badangpet, Hyderabad, Telangana 500058" },
      {
        label: "Legal and documents",
        value: "Call Ajay on 9000 217 837",
        href: "tel:+919000217837"
      },
      {
        label: "Home loan",
        value: "Contact 9000 217 837",
        href: "tel:+919000217837"
      }
    ],
    afterCta: true
  },

  about: {
    title: "About the flat",
    paragraphs: [
      "T- Home Builders and Developers is a five-floor building in Badangpet, Hyderabad. It has 2 BHK and 3 BHK flats with built-up areas from 1,020 to 1,925 sq ft.",
      "The listed flats face east or west. The building is about two years old and is offered with good furnishing. Parking is available.",
      "The building has its own parking, a lift, a generator and 24/7 security. Ask Ajay about water supply and any other details before your visit."
    ],
    photo: {
      src: "assets/images/exterior-front-800.webp",
      srcset:
        "assets/images/exterior-front-480.webp 480w, assets/images/exterior-front-800.webp 800w, assets/images/exterior-front-1200.webp 1200w",
      sizes: "(min-width: 1024px) 36vw, 100vw",
      width: 1200,
      height: 1600,
      alt:
        "T- Home Builders and Developers building in Badangpet from the entrance side, with a yellow flats-for-sale banner visible at the bottom.",
      caption: "The building entrance and sales banner, photographed by the owner."
    }
  },

  building: {
    title: "Building and surroundings",
    intro:
      "The building has its own parking, a lift, a generator and 24/7 security. Ask Ajay about any other facilities or services before your visit.",
    amenitiesTitle: "In the building",
    amenities: ["Own parking", "24/7 security", "Lift", "Generator"],
    amenitiesNote: "Amenities are as supplied by the owner. Confirm them during your visit.",
    nearbyTitle: "Nearby places",
    nearbyIntro:
      "Distances are approximate and were supplied by the owner. Confirm them on the map before travelling.",
    nearbyGroups: [
      {
        label: "Schools",
        items: [{ name: "Mount Carmel Global School", distance: "2.5 – 3.5 km" }]
      },
      {
        label: "Healthcare",
        items: [
          {
            name: "Chavan Hospitals, Balapur",
            distance: "~1.0 – 1.5 km"
          }
        ]
      },
      {
        label: "Transport",
        items: [
          {
            name: "Bus stop near MVSR Engineering College",
            distance: "~500–700 m"
          }
        ]
      },
      {
        label: "Shopping",
        items: [{ name: "G-Mart Super Market", distance: "~0.5 – 1.0 km" }]
      }
    ]
  },

  location: {
    title: "Location",
    addressTitle: "Address",
    addressLines: [
      "T- Home Builders and Developers",
      "Badangpet",
      "Hyderabad, Telangana 500058",
      "India"
    ],
    addressNote:
      "The PIN code is supplied. The street address is not, so use the owner's map pin before travelling.",
    mapLinkLabel: "Open the owner's Google Maps pin",
    mapLink: "https://maps.app.goo.gl/s6rpyNomc132pvK17",
    mapEmbed:
      "https://www.google.com/maps?q=Badangpet%2C+Hyderabad%2C+Telangana+500058%2C+India&output=embed",
    mapTitle: "Map centred on Badangpet, Hyderabad",
    mapNote:
      "The embedded map is centred on Badangpet, not the exact building. Open the owner's pin for the exact location."
  },

  contact: {
    title: "Contact Ajay",
    intro:
      "Call or message the owner directly. Use the form to ask about the flat or suggest a visit time.",
    directTitle: "Direct contact",
    ownerLabel: "Owner",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    negotiationLabel: "Negotiation",
    formTitle: "Send an inquiry",
    // Optional: add a Formspree endpoint to receive inquiries by email.
    formEndpoint: ""
  },

  footer: {
    quickLinksTitle: "Quick links",
    contactTitle: "Owner contact",
    disclaimerTitle: "Please check before payment",
    paymentNote:
      "Confirm the final price, flat type, parking and maintenance in writing with the owner.",
    updated: "Listing details are supplied and maintained by the owner."
  }
};
