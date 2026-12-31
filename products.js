/* ==========================================================
   3FLUXE PRODUCT LIST  —  edit prices, text and status HERE
   ----------------------------------------------------------
   Every page (homepage, catalogue, jewellery, product pages
   and the bag) reads from this one file.

   PRICE      a number with no € sign, e.g.  price: 35,
   STATUS     "available"    shows an "Order on WhatsApp" button
              "coming-soon"  shows "Coming soon"
              "ask"          shows "Ask about this piece" (WhatsApp)
   DETAILS    rows on the product page. Leave the second
              part empty "" and it shows "To be confirmed".
   PHOTOS     the first photo that exists becomes the main
              image. Put files in images/products/.
              label: true adds a small tag on the photo.
   readyToOrder: true  also shows it on the homepage.
   orderName  (optional) the name used in the WhatsApp order message,
              if it should read differently from the product name.

   ADD A PRODUCT: copy a whole { ... }, block, paste it
   below, give it a new id (lowercase-with-dashes) and edit.
   Keep the commas between blocks.
   ========================================================== */

var WHATSAPP_NUMBER = "353894222652";   // no + and no spaces

// Shown on every jewellery product page
var JEWELLERY_INCLUDES = "Includes one pendant necklace and one pair of gold-tone hook earrings.";

var JEWELLERY_INTRO = "Coconut shell, Ankara and a little gold. Each 3Fluxe set pairs a shaped coconut-shell pendant with matching drop earrings, finished with a print chosen for that design.";

var PRODUCTS = [

  /* ---------------- HAIR ---------------- */
  {
    id: "nengi-midnight-spiral-bob",
    name: "Nengi Midnight Spiral Bob Wig",
    pageTitle: "3Fluxe Nengi Midnight Spiral Bob Wig | Colour 01 Black",
    category: "Hair",
    price: 45,
    status: "available",
    readyToOrder: true,
    summary: "A short synthetic wig with defined spiral curls and a side part.",
    description: "A short, side-parted bob with defined black spiral curls, made with 100% synthetic hair.",
    details: [
      ["Colour", "01 · Black"],
      ["Hair", "100% synthetic"]
    ],
    photos: [
      { src: "images/products/nengi-midnight-spiral-bob.jpg", caption: "Nengi Midnight Spiral wig with its box" }
    ]
  },
  {
    id: "oluchi-colour-01-20in",
    name: "Oluchi Colour 01 | 20 Inches",
    orderName: "Oluchi Colour 01 (20 inches)",   // name used in the WhatsApp order message
    pageTitle: "3Fluxe Oluchi Colour 01 | 20 Inches",
    category: "Hair",
    price: 25,
    status: "available",
    readyToOrder: true,
    summary: "Made with 100% synthetic hair using two bundles for a fuller look.",
    description: "Made with 100% synthetic hair using two bundles for a fuller look.",
    details: [
      ["Length", "20 inches (50.8 cm)"],
      ["Hair", "100% synthetic"]
    ],
    photos: [
      { src: "images/products/oluchi-colour-01-20in.jpg", caption: "Oluchi Colour 01 packaging and machine-sewn weft" }
    ]
  },

  /* ---------------- READY-TO-WEAR ---------------- */
  {
    id: "gold-buba-shirt",
    name: "Gold Buba Shirt",
    brand: "3Fluxe",
    category: "Ready-to-wear",
    status: "available",
    readyToOrder: true,
    summary: "A relaxed-fit indigo denim buba shirt with wide Ankara-trimmed sleeves, gold piping, a lace-up neckline and two front patch pockets.",
    description: "A relaxed-fit indigo denim buba shirt with wide Ankara-trimmed sleeves, gold piping, a lace-up neckline and two front patch pockets.",
    // UK / Ireland size, EU, US, single price, bulk price per shirt
    sizes: [
      { uk: "8",  eu: "36", us: "4",  price: 50, bulk: 40 },
      { uk: "10", eu: "38", us: "6",  price: 52, bulk: 42 },
      { uk: "12", eu: "40", us: "8",  price: 54, bulk: 44 },
      { uk: "14", eu: "42", us: "10", price: 56, bulk: 46 },
      { uk: "16", eu: "44", us: "12", price: 58, bulk: 48 },
      { uk: "18", eu: "46", us: "14", price: 60, bulk: 50 },
      { uk: "20", eu: "48", us: "16", price: 62, bulk: 52 },
      { uk: "22", eu: "50", us: "18", price: 64, bulk: 54 }
    ],
    bulk: {
      minimum: 25,
      text: "Ordering for a shop, group or event? Bulk prices start at €40 per shirt with a minimum order of 25 pieces. You can mix sizes within the same order. Your total depends on the sizes selected. Shipping is charged separately on all orders."
    },
    details: [
      ["Garment measurements", ""]
    ],
    photos: [
      { src: "images/products/gold-buba-shirt.jpg", caption: "Gold Buba Shirt" },
      { src: "images/products/gold-buba-shirt-styling.jpg", caption: "Styling preview", label: true }
    ]
  },

  /* ---------------- COCONUT SHELL & ANKARA JEWELLERY ----------------
     Main photo: add a finished-product photo named like
     images/products/jewellery/velvet-rose.jpg and it becomes the
     main image. Until then the gift box photo is shown.        */
  {
    id: "nengis-sunpetal",
    name: "Nengi’s Sunpetal",
    category: "Accessories",
    collection: "jewellery",
    price: 45,
    status: "available",
    description: "An oval coconut-shell pendant with orange and gold Ankara petals on deep blue, paired with matching teardrop earrings and a gold-tone chain.",
    details: [["Weight", "Approx. 18 g (full set)"], ["Dimensions", "Pendant approx. 5 × 3.5 cm · teardrop earrings approx. 4 cm drop · chain approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/nengis-sunpetal.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/nengis-sunpetal-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "soft-earth",
    name: "Soft Earth",
    category: "Accessories",
    collection: "jewellery",
    price: 35,
    status: "available",
    description: "A pebble-shaped pendant and matching drop earrings in soft cream, grey and rust, finished with a chocolate-brown cotton cord.",
    details: [["Weight", "Approx. 20 g (full set)"], ["Dimensions", "Pendant approx. 5.5 × 4.5 cm · drop earrings approx. 3.5 cm · cotton cord approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/soft-earth.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/soft-earth-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "velvet-rose",
    name: "Velvet Rose",
    category: "Accessories",
    collection: "jewellery",
    price: 40,
    status: "available",
    description: "A round coconut-shell pendant framing a deep red Ankara rose, with half-moon drop earrings and a gold-tone chain.",
    details: [["Weight", "Approx. 20 g (full set)"], ["Dimensions", "Round pendant approx. 5 cm across · half-moon earrings approx. 3 cm drop · chain approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/velvet-rose.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/velvet-rose-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "midnight-garden",
    name: "Midnight Garden",
    category: "Accessories",
    collection: "jewellery",
    price: 35,
    status: "available",
    description: "A heart-shaped pendant with tiny red and yellow flowers against black, paired with matching heart drops and a matte black cotton cord.",
    details: [["Weight", "Approx. 18 g (full set)"], ["Dimensions", "Heart pendant approx. 5 × 5 cm · heart earrings approx. 3 cm drop · cotton cord approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/midnight-garden.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/midnight-garden-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "ember-rhythm",
    name: "Ember Rhythm",
    category: "Accessories",
    collection: "jewellery",
    price: 35,
    status: "available",
    description: "An orange, black and cream geometric print set into a long coconut-shell pendant, with matching bar drops and a matte black cotton cord.",
    details: [["Weight", "Approx. 16 g (full set)"], ["Dimensions", "Pendant approx. 6 × 2 cm · bar earrings approx. 4 cm drop · cotton cord approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/ember-rhythm.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/ember-rhythm-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "lagoon-flame",
    name: "Lagoon Flame",
    category: "Accessories",
    collection: "jewellery",
    price: 40,
    status: "available",
    description: "A fan-shaped pendant with streaks of teal and orange, paired with matching fan drops and a chocolate-brown cotton cord.",
    details: [["Weight", "Approx. 18 g (full set)"], ["Dimensions", "Fan pendant approx. 6 × 4 cm · fan earrings approx. 3 cm drop · cotton cord approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/lagoon-flame.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/lagoon-flame-packaging.jpg", caption: "Gift box and set" }
    ]
  },
  {
    id: "little-green-meadow",
    name: "Little Green Meadow",
    category: "Accessories",
    collection: "jewellery",
    price: 35,
    status: "available",
    description: "A leaf-shaped coconut-shell pendant and matching drop earrings in a cream and green floral print, finished with a matching fabric tie.",
    details: [["Weight", "Approx. 16 g (full set)"], ["Dimensions", "Leaf pendant approx. 6 × 3 cm · leaf earrings approx. 4 cm drop · fabric tie approx. 45 cm"]],
    photos: [
      { src: "images/products/jewellery/little-green-meadow.jpg", caption: "Finished set" },
      { src: "images/products/jewellery/little-green-meadow-packaging.jpg", caption: "Gift box and set" }
    ]
  },

  /* ---------------- THE ANKARA NECKLACE COLLECTION ----------------
     code: the product code shown on the card and in the WhatsApp message */
  {
    id: "crimson-rosette",
    name: "Crimson Rosette",
    code: "3F-N01",
    category: "Accessories",
    collection: "necklaces",
    price: 29,
    status: "available",
    description: "Red rose spirals on black Ankara. A bold necklace that brings colour to a simple dress.",
    details: [["Product code", "3F-N01"], ["Weight", ""], ["Delivery", ""]],
    photos: [
      { src: "images/products/necklaces/crimson-rosette.jpg", caption: "Crimson Rosette necklace: red rose spirals on black Ankara" }
    ]
  },
  {
    id: "golden-crossweave",
    name: "Golden Crossweave",
    code: "3F-N02",
    category: "Accessories",
    collection: "necklaces",
    price: 29,
    status: "available",
    description: "Gold and cream strokes cross over black Ankara, echoing our 3Fluxe colours.",
    details: [["Product code", "3F-N02"], ["Weight", ""], ["Delivery", ""]],
    photos: [
      { src: "images/products/necklaces/golden-crossweave.jpg", caption: "Golden Crossweave necklace: gold and cream crossweave on black Ankara" }
    ]
  },
  {
    id: "canopy-gold",
    name: "Canopy Gold",
    code: "3F-N03",
    category: "Accessories",
    collection: "necklaces",
    price: 29,
    status: "available",
    description: "Green leaves and cream botanical details on golden-yellow Ankara, inspired by sunlight through leaves.",
    details: [["Product code", "3F-N03"], ["Weight", ""], ["Delivery", ""]],
    photos: [
      { src: "images/products/necklaces/canopy-gold.jpg", caption: "Canopy Gold necklace: green leaves on golden-yellow Ankara" }
    ]
  },
  {
    id: "scarlet-labyrinth",
    name: "Scarlet Labyrinth",
    code: "3F-N04",
    category: "Accessories",
    collection: "necklaces",
    price: 29,
    status: "available",
    description: "Angular red, cream and black lines wrap around each bead in a striking maze-like print.",
    details: [["Product code", "3F-N04"], ["Weight", ""], ["Delivery", ""]],
    photos: [
      { src: "images/products/necklaces/scarlet-labyrinth.jpg", caption: "Scarlet Labyrinth necklace: red, cream and black maze print" }
    ]
  },
  {
    id: "midnight-marigold",
    name: "Midnight Marigold",
    code: "3F-N05",
    category: "Accessories",
    collection: "necklaces",
    price: 29,
    status: "available",
    description: "Small orange, red and yellow flowers brighten the dark fabric, like little blooms against an evening sky.",
    details: [["Product code", "3F-N05"], ["Weight", ""], ["Delivery", ""]],
    photos: [
      { src: "images/products/necklaces/midnight-marigold.jpg", caption: "Midnight Marigold necklace: orange, red and yellow flowers on dark Ankara" }
    ]
  }

];

/* ==========================================================
   CUSTOMER REVIEWS  —  shown in "What our customers say"
   Only add reviews from real customers who agreed to be named.
   product:  what they bought (shown as the card title)
   link:     optional product id from the list above, to link the title
   ========================================================== */
var REVIEWS = [
  { product: "Custom Order",           link: "",                      name: "Mr & Mrs Kelvin", text: "I had a colour in mind but couldn’t explain exactly what I wanted. Blessing talked me through the options, and we picked a print I was really excited to wear." },
  { product: "Soft Earth Set",         link: "soft-earth",            name: "Sophia",          text: "I usually take my earrings off halfway through the day, but I wore these until I got home. They felt really light." },
  { product: "Oluchi Synthetic Wig",   link: "oluchi-colour-01-20in", name: "Ada",             text: "The first thing I noticed was how soft it felt. The length was just right for me, and I was happy with how it looked straight out of the pack." },
  { product: "Braided Wig",            link: "",                      name: "Mabel",           text: "The braids looked neat, especially around the front. I bought it for a trip and ended up wearing it more than I planned." },
  { product: "Nengi’s Sunpetal Set",   link: "nengis-sunpetal",       name: "Cynthia",         text: "I bought this as a gift for my sister and she put the earrings on straight away. The colours are even prettier in person." }
];
