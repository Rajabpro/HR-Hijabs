/* =====================================================================
   HR HIJABS: EDIT YOUR SHOP HERE (you do not need to touch the other files)
   ---------------------------------------------------------------------
   1. Put your two WhatsApp numbers in SITE.whatsapp below.
   2. Edit, add or delete products in the PRODUCTS list.
   3. Save, then refresh the page.
   ===================================================================== */

const SITE = {
  name: "HR Hijabs",

  /* WhatsApp numbers: country code first, digits only (no +, spaces or dashes).
     Uganda example: 256771234567.  The Buy button on a HIJAB opens the "hijabs"
     number, and the Buy button on a VEIL opens the "veils" number. */
  whatsapp: {
    hijabs: "256732167575",   // <-- REPLACE with your hijabs WhatsApp number
    veils:  "256787979237"    // <-- REPLACE with your veils WhatsApp number
  },

  /* How the numbers are shown to visitors (contact section and footer) */
  phoneDisplay: {
    hijabs: "+256 732 167575",
    veils:  "+256 787 979237"
  },

  email: "hello@hrhijabs.com",
  address: "Your shop address, Kampala, Uganda",
  hours: "Mon to Sat, 9:00 am to 7:00 pm",
  social: { instagram: "#", facebook: "#", tiktok: "#" },

  currency: "UGX",

  /* The message the customer sends. {name} {colour} {price} {id} are filled in automatically. */
  messageTemplate:
    "Hello HR Hijabs, I would like to buy:\n{name}\nColour: {colour}\nPrice: {price}\nProduct code: {id}"
};

/* Categories shown on the home page. "type" decides which WhatsApp number is used:
   type "hijabs" -> hijabs number, type "veils" -> veils number. */
const CATEGORIES = [
  { id: "chiffon", name: "Chiffon Hijabs",  type: "hijabs", image: "images/h-chiffon.jpg" },
  { id: "jersey",  name: "Jersey Hijabs",   type: "hijabs", image: "images/h-layered.jpg" },
  { id: "satin",   name: "Satin & Silk",    type: "hijabs", image: "images/h-satin.jpg" },
  { id: "instant", name: "Instant Hijabs",  type: "hijabs", image: "images/h-instant.jpg" },
  { id: "niqab",   name: "Face Veils (Niqab)", type: "veils", image: "images/v-black-1.svg" }
];

/* =====================================================================
   PRODUCTS
   - id:        unique code (shown to the customer in the WhatsApp message)
   - category:  one of the category ids above
   - price:     number only (no commas). oldPrice: 0 means no discount
   - colours:   name + colour code (hex) for the little colour dots
   - images:    first picture is the main one, the others appear in the
                "View" pop-up gallery. Put your photos in the images folder.
   - sections:  where it appears on the home page:
                "new" = New Stock, "frequent" = Frequently Bought, "best" = Best Sellers
   ===================================================================== */
const PRODUCTS = [
  {
    id: "HRH-001", name: "Chiffon Hijab", category: "chiffon",
    price: 40000, oldPrice: 50000,
    colours: [{name:"Mocha",hex:"#5DAABC"},{name:"Sand",hex:"#5DAABC"},{name:"Sage",hex:"#365661"},{name:"Black",hex:"#151515"}],
    description: "A soft, light chiffon hijab that drapes beautifully and stays in place. Easy to style for work, school or everyday wear.",
    details: ["Soft, breathable chiffon fabric", "Size about 180 x 70 cm", "Hand wash cold, iron on low heat"],
    images: ["images/h-chiffon.jpg", "images/s-linen.jpg", "images/h-sage.jpg"],
    sections: ["new", "best"]
  },
  {
    id: "HRH-002", name: "Georgette Chiffon Hijab", category: "chiffon",
    price: 70000, oldPrice: 80000,
    colours: [{name:"Sage",hex:"#B48F7F"},{name:"Dusty Rose",hex:"#9A7D6E"},{name:"Cream",hex:"#1B2435"}],
    description: "A premium georgette chiffon with a gentle flow and a subtle matte finish. A lovely choice for special occasions.",
    details: ["Premium georgette chiffon", "Size about 185 x 75 cm", "Neatly finished edges"],
    images: ["images/h-sage.jpg", "images/s-pleated.jpg", "images/h-chiffon.jpg"],
    sections: ["new", "frequent"]
  },
  {
    id: "HRH-003", name: "Layered Jersey Hijab", category: "jersey",
    price: 50000, oldPrice: 0,
    colours: [{name:"Taupe",hex:"#A4A09C"},{name:"Stone",hex:"#D3D3CF"},{name:"Chocolate",hex:"#06060B"},{name:"Black",hex:"#7D7C78"}],
    description: "Stretchy, comfortable jersey that does not slip. Wrap it in layers for a neat, modest look that lasts all day.",
    details: ["Stretch jersey, no ironing needed", "Size about 170 x 70 cm", "Machine washable"],
    images: ["images/h-layered.jpg", "images/s-kimono.jpg", "images/h-satin.jpg"],
    sections: ["new", "best"]
  },
  {
    id: "HRH-004", name: "Satin Silk Hijab", category: "satin",
    price: 70000, oldPrice: 90000,
    colours: [{name:"Caramel",hex:"#67666C"},{name:"Champagne",hex:"#949093"},{name:"Plum",hex:"#57555B"}],
    description: "A smooth satin-silk hijab with a soft shine. Elegant for weddings, Eid and evening events.",
    details: ["Smooth satin silk feel", "Size about 180 x 70 cm", "Dry clean or gentle hand wash"],
    images: ["images/h-satin.jpg", "images/h-layered.jpg", "images/s-linen.jpg"],
    sections: ["best"]
  },
  {
    id: "HRH-005", name: "Instant Mauve Hijab", category: "instant",
    price: 70000, oldPrice: 0,
    colours: [{name:"Mauve",hex:"#4B494F"},{name:"Olive",hex:"#444147"},{name:"Navy",hex:"#444147"}],
    description: "Slip-on instant hijab that is ready in seconds. No pins needed, perfect for busy mornings.",
    details: ["Pull-on design, no pins", "One size fits most", "Soft stretch fabric"],
    images: ["images/h-instant.jpg", "images/h-black.jpg", "images/s-kimono.jpg"],
    sections: ["new"]
  },
  {
    id: "HRH-006", name: "Black Instant Hijab", category: "instant",
    price: 50000, oldPrice: 60000,
    colours: [{name:"Black",hex:"#343D4C"},{name:"Charcoal",hex:"#06070C"}],
    description: "A classic black instant hijab that is quick to wear and always in style. Our most reordered everyday piece.",
    details: ["Pull-on design, no pins", "One size fits most", "Breathable, non-transparent fabric"],
    images: ["images/h-black.jpg", "images/h-instant.jpg", "images/s-pleated.jpg"],
    sections: ["frequent"]
  },
  {
    id: "HRV-001", name: "Classic Black Niqab", category: "niqab",
    price: 15000, oldPrice: 20000,
    colours: [{name:"Black",hex:"#E0BFAE"}],
    description: "A simple one-layer black face veil with a soft, breathable fabric and comfortable tie-back straps.",
    details: ["Light, breathable fabric", "Adjustable tie-back", "One size"],
    images: ["images/v-black-1.svg", "images/v-black-2.svg", "images/v-black-3.svg"],
    sections: ["frequent", "best"]
  },
  {
    id: "HRV-002", name: "Two-Layer Niqab", category: "niqab",
    price: 15000, oldPrice: 0,
    colours: [{name:"Red",hex:"#D63B48"},{name:"Red",hex:"#EC4352"}],
    description: "A two-layer face veil that can be worn open or closed over the eyes. Opaque and comfortable.",
    details: ["Two layers, flip-up front", "Soft, non-slip band", "One size"],
    images: ["images/v-twolayer-1.svg", "images/v-twolayer-2.svg", "images/v-twolayer-3.svg"],
    sections: ["new"]
  },
  {
    id: "HRV-003", name: "Half Niqab (Saudi Style)", category: "niqab",
    price: 15000, oldPrice: 0,
    colours: [{name:"Red",hex:"#E24961"}],
    description: "A half-length face veil that sits neatly under the eyes. Lightweight and easy to wear all day.",
    details: ["Lightweight fabric", "Elastic and tie closure", "One size"],
    images: ["images/v-half-1.svg", "images/v-half-2.svg", "images/v-half-3.svg"],
    sections: ["frequent"]
  },
  {
    id: "HRV-004", name: "Eid Embroidered Niqab", category: "niqab",
    price: 15000, oldPrice: 0,
    colours: [{name:"Black & Gold",hex:"#5F6172"},{name:"Black & Silver",hex:"#5D6479"}],
    description: "A beautifully embroidered face veil for Eid, weddings and celebrations. Elegant detail without extra weight.",
    details: ["Embroidered edge detail", "Soft lining", "One size"],
    images: ["images/v-eid-1.svg", "images/v-eid-2.svg", "images/v-eid-3.svg"],
    sections: ["new"]
  }
];
