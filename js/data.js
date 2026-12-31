/* EVERYTHING YOU'LL WANT TO CHANGE LIVES IN THIS FILE.
   Save it, push it, and the site updates itself. */
window.NEW_LEVEL = {

  // Mail to this address is forwarded to the band's Gmail by Cloudflare Email Routing.
  // The contact form opens the visitor's email app with a message to it filled in.
  email: "bookings@newlevelnc.com",

  // While demo is true, the merch is marked as samples and merch orders aren't sent.
  demo: true,

  // Shows come from the band's Google Calendar, "New Level Shows". js/shows.js is filled in
  // from it every hour, so add or change shows on the calendar, not here.
  shows: [],

  // For each photo, put two files in /img: name.jpg (1600px wide) and name-sm.jpg (800px wide).
  photos: [
    { file: "crowd-hangar", w: 800, h: 360, alt: "The crowd at Hangar 1819 throwing horns, seen from the stage" },
    { file: "guitarist", w: 800, h: 1229, alt: "Guitarist headbanging in silhouette under a green spotlight" },
    { file: "bassist", w: 800, h: 1135, alt: "Bassist singing at the mic in blue and green light" },
    { file: "crowd", w: 800, h: 371, alt: "Packed club crowd throwing horns at the camera" },
    { file: "backlit", w: 800, h: 1129, alt: "Band member in a backwards cap on stage, lit from behind in yellow-green" },
    { file: "poster-christmas", w: 800, h: 1039, alt: "Poster: New Level, Far Beyond Christmas, at Hangar 1819 in Greensboro, December 5, 2026" },
    { file: "poster-reggies-skull", w: 800, h: 1433, alt: "Poster: New Level with Divide the Coast at Reggie's, Friday December 11, with a skull and North Carolina flag" },
    { file: "artwork", w: 800, h: 1176, alt: "New Level artwork: a drill bit bursting through a flaming skull" },
    { file: "poster-reggies-snake", w: 800, h: 1431, alt: "Poster: New Level with Divide the Coast at Reggie's, December 11, with a snake wrapped around a whiskey bottle" },
    { file: "label", w: 800, h: 1093, alt: "Green New Level artwork in the style of a whiskey label" },
    { file: "logo-green", w: 800, h: 386, alt: "Green logo: New Level, tribute to Pantera since 2002, Stronger Than All" },
    { file: "dime-plate", w: 800, h: 1076, alt: "North Carolina Panthers license plate reading DIME" }
  ],

  // One entry per product. The picture is img/merch-<file>.jpg, 800 x 1000 pixels.
  // The order button opens the contact form with the item filled in. To sell through an
  // online store instead, add its address to the product: buy: "https://..."
  merch: [
    { file: "tee",         name: "Logo T-shirt",       price: "$25", sizes: ["S", "M", "L", "XL", "2XL"], alt: "Black T-shirt with the New Level flaming skull artwork" },
    { file: "tour-tee",    name: "Tour T-shirt",       price: "$30", sizes: ["S", "M", "L", "XL", "2XL"], alt: "Back of a black T-shirt with the New Level logo above a list of tour dates" },
    { file: "long-sleeve", name: "Long-sleeve shirt",  price: "$35", sizes: ["S", "M", "L", "XL", "2XL"], alt: "Black long-sleeve shirt with the New Level logo" },
    { file: "hoodie",      name: "Hoodie",             price: "$55", sizes: ["S", "M", "L", "XL", "2XL"], alt: "Gray hoodie seen from behind with the New Level logo across the back" },
    { file: "crewneck",    name: "Crewneck sweatshirt", price: "$45", sizes: ["S", "M", "L", "XL", "2XL"], alt: "White crewneck sweatshirt with the New Level logo" },
    { file: "cap",         name: "Trucker cap",        price: "$25", sizes: ["One size"],                 alt: "White trucker cap with the New Level logo" }
  ]
};
