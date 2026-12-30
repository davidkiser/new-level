/* EVERYTHING YOU'LL WANT TO CHANGE LIVES IN THIS FILE.
   Save it, push it, and the site updates itself. */
window.NEW_LEVEL = {

  // Set demo to false and put in the band's real email address.
  // The contact form then opens the visitor's email app with the message filled in.
  demo: true,
  email: "booking@newlevel.example",

  // One entry per show. date is YYYY-MM-DD, times are 24-hour.
  // Past shows drop off the list by themselves. tickets is optional: a full https:// link.
  shows: [
    { date: "2027-01-16", doors: "19:00", start: "20:00", venue: "Voltage Hall",         city: "Charlotte, NC",   price: "$15", ages: "18+",      note: "First show of the year. Two full sets." },
    { date: "2027-01-29", doors: "19:30", start: "21:00", venue: "The Rusty Anvil",      city: "Gastonia, NC",    price: "$10", ages: "21+",      note: "Late start, loud finish." },
    { date: "2027-02-13", doors: "18:30", start: "20:00", venue: "Sawmill Stage",        city: "Rock Hill, SC",   price: "$12", ages: "All ages", note: "All-ages night. Bring the kids and their earplugs." },
    { date: "2027-02-26", doors: "19:00", start: "20:30", venue: "Ironyard Taproom",     city: "Concord, NC",     price: "Free", ages: "21+",     note: "No cover." },
    { date: "2027-03-12", doors: "19:00", start: "20:00", venue: "Black Mill Ballroom",  city: "Asheville, NC",   price: "$18", ages: "18+",      note: "Night one of a two-night weekend." },
    { date: "2027-03-13", doors: "19:00", start: "20:00", venue: "Foundry 9",            city: "Greensboro, NC",  price: "$15", ages: "18+",      note: "Night two of a two-night weekend." },
    { date: "2027-04-10", doors: "15:00", start: "17:30", venue: "Queen City Riff Fest", city: "Charlotte, NC",   price: "$25", ages: "All ages", note: "Outdoor festival set." },
    { date: "2027-04-24", doors: "19:30", start: "21:00", venue: "The Breaker Room",     city: "Columbia, SC",    price: "$12", ages: "21+",      note: "" },
    { date: "2027-05-08", doors: "19:00", start: "20:00", venue: "Voltage Hall",         city: "Charlotte, NC",   price: "$15", ages: "18+",      note: "Back home. Vulgar Display of Power, front to back." }
  ],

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
