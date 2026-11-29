/* =====================================================
   YOUR ITEMS. Copy one block to add an item. Any field you leave out is simply not shown.

   id          short name used in the item's link, e.g. id:"iphone" gives  ...#item-iphone
   name        what it is
   short       the big headline on the page (optional; otherwise the name up to the first comma)
   tagline     the one line under the headline, e.g. "256GB, Black, unlocked" (optional)
   badge       a small label such as "Black Friday price" (optional)
   images      list of photo URLs; the first is the cover. People can swipe through the rest.
   price       the price you'd pay (a string like "$52.99")
   beneficial  1 to 10: how much it would help your work. Used only for the "Most beneficial" sort (optional)
   want        1 to 10: how much you'd enjoy it. Used only for the "Most wanted" sort (optional)
   priority    "critical" (Most wanted) | "high" (Would love) | "standard" (Nice to have) | "discretionary" (Optional)
   split       true lets several people chip in (shows a progress bar and amounts)
   stores      [{ name, price, link }, ...] one row per store; the lowest price is marked
   version     the few details that decide WHICH one to buy: [["Storage","256GB"], ["Color","Black"]]
   condition   whether used or refurbished is okay
   fill        true crops photos in to fill the frame (use when the product looks small in a wide photo)
   zoom        extra zoom with fill, e.g. 1.2 (optional)
   versionTitle  heading above the version rows, instead of "Make sure it's this version" (optional)
   joke        true makes it a gag item: "Try to claim it" just says no, nothing is saved
   jokeNote    the line shown in the details panel for a joke item (optional)
   priceLabel  text shown instead of a price, e.g. "Priceless" (optional)
   notes       a short extra line (e.g. a sale-price note)
   why         why you want it            whyThis    why this exact model
   substitutes what would be fine instead unacceptable what would not be
   link        main product page (used when there is no stores list)
   ===================================================== */
window.WISHLIST_ITEMS = [
  { id: "iphone", beneficial: 10, want: 10, name: "iPhone 18 Pro, 256GB (Black, Unlocked)", short: "iPhone 18 Pro", tagline: "256GB, Black, unlocked",
    images: ["https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-3inch-black?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1787003534949",
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-3inch-black_AV2?wid=5120&hei=2880&fmt=webp&qlt=90&.v=ODB3TEdtbk8ybkd3clM3dWVML3VCYTBPcjFUQzN2eEEzbTlaeVZmVmk4UDFzS1BRRzA4NTJUci9vckVTY21rMzFpZXI3TzRVNFlCMkNIUFdtczRsaFE3b3pFWnhZZ2g0M0pRR0pEdHVSRUhOWndGa21oeDRMUFpMS1Q1YVdyV3ZVZ29LbmZmVHFFT3J2WVBRVVhBa0VR&traceId=1"],
    fill: true,
    price: "$1,199.00", priority: "critical",
    split: true,
    stores: [
      { name: "Apple", price: "$1,199.00", link: "https://www.apple.com/shop/buy-iphone/iphone-18-pro/6.3-inch-display-256gb-black-unlocked" },
      { name: "Amazon", price: "$1,439.00", link: "https://www.amazon.com/dp/B0HJHVB95Z" }
    ],
    version: [["Model", "iPhone 18 Pro (6.3-inch)"], ["Storage", "256GB"], ["Color", "Black"], ["Carrier", "Unlocked"]],
    why: "Essential for my business to grow. I would use it for communication with family, but it would also allow me to create my own Facebook Marketplace account so I can communicate with potential buyers directly, take better photos for faster sales, and more.",
    whyThis: "I chose this color because I like it the best, the Pro model because it has a better camera, which is important for selling computers, and Unlocked because it provides more freedom for the same price.",
    substitutes: "Any iPhone Pro model, starting with the iPhone 15 Pro, would work. Refurbished in good or better condition is fine.",
    unacceptable: "Non-Apple phones, broken iPhones, and Plus or Pro Max models.",
    notes: "", link: "https://www.apple.com/shop/buy-iphone/iphone-18-pro/6.3-inch-display-256gb-black-unlocked" },

  { id: "macbook", beneficial: 8, want: 9, name: "MacBook Pro 14-inch (M6, Space Black)", short: "MacBook Pro 14-inch", tagline: "M6, 24GB, 1TB, Space Black", badge: "Amazon deal",
    images: ["https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-macbook-pro-specs-select-202610-14inch-spaceblack?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1791280428475",
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-macbook-pro-finish-select-202610-14inch-spaceblack?wid=5120&hei=3280&fmt=webp&qlt=90&.v=aXlkdGF0T0RUUVdDckNLaUc0OEE0MEhGUTRkVVZndC9KWVVLOUdiOXdHbFRUUTNjeHpBQ2xlWU1qZ2FZVVlxYzRmRTZ3YnV6NGtLcENrcTFmd0VGckVvbDF6d2tlR0VmV2RIWCtmOCtid1czZXVXV1c0YmpUU3ozTnlwWXlrUjhac0N0R1I1WjVLaWpwaDBWekNtTmxn&traceId=1",
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-macbook-pro-finish-select-202610-14inch-spaceblack_AV3?wid=5120&hei=3280&fmt=webp&qlt=90&.v=aXlkdGF0T0RUUVdDckNLaUc0OEE0MEhGUTRkVVZndC9KWVVLOUdiOXdHbFRUUTNjeHpBQ2xlWU1qZ2FZVVlxY29xbGU4dEZRUmMxczltR3FlRDU1d1FPSHBTMDVNTCtFMWdCbVRyd3l2VzlOU1YvbEhQdCtlZmMrckc2K3RtQzRhUGRzYld3U091Q1VrT0lleDcvOXJR&traceId=1"],
    fill: true,
    price: "$1,949.00", priority: "high",
    split: true,
    stores: [
      { name: "Apple", price: "$2,199.00", link: "https://www.apple.com/shop/buy-mac/macbook-pro/14-inch-space-black-standard-display-apple-m6-chip-12-core-cpu-12-core-gpu-24gb-memory-1tb-storage" },
      { name: "Amazon", price: "$1,949.00", link: "https://a.co/d/00ozvkEw" }
    ],
    version: [["Size", "14-inch"], ["Chip", "Apple M6 (12-core CPU, 12-core GPU)"], ["Memory", "24GB"], ["Storage", "1TB"], ["Color", "Space Black"]],
    why: "Mine is old, slow, and loud, and has poor battery life. It is at least 7 years old and feels that way too. I would use a new one for personal use, school, possibly games, and business stuff. It is true that I can do all of those things now, but not without some difficulty.",
    whyThis: "I chose this color because I like it the best, 24GB RAM because it is only +$200 over 16GB (which is great in this economy), and 14-inch because I prefer the portability of smaller laptops.",
    substitutes: "Any 13- or 14-inch MacBook Pro with an M1 or newer, in good or better condition.",
    unacceptable: "Any MacBook with an Intel chip, with less than 16GB of RAM, or with significant damage. Also any non-Apple laptop.",
    notes: "Amazon price is $1,949.00, 11% off the $2,199.00 list price.", link: "https://www.apple.com/shop/buy-mac/macbook-pro/14-inch-space-black-standard-display-apple-m6-chip-12-core-cpu-12-core-gpu-24gb-memory-1tb-storage" },

  { id: "screwdriver", beneficial: 4, want: 4, name: "Fanttik E2 Ultra Electric Screwdriver (Grey)", short: "Fanttik E2 Ultra", tagline: "Electric screwdriver", badge: "Cyber Monday deal",
    images: ["https://m.media-amazon.com/images/I/71aImxzOWZL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71qKzpWP1pL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71m7BLLFryL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71f0SJzjJkL._AC_SL1500_.jpg"],
    price: "$49.99", priority: "standard",
    stores: [{ name: "Amazon", price: "$49.99", link: "https://www.amazon.com/dp/B0DSVKLNQR" }],
    version: [["Model", "E2 Ultra"], ["Color", "Grey"]],
    why: "Increases efficiency and speed of PC builds, thereby increasing my profit per hour.",
    whyThis: "I chose this model because it is a known-reliable unit, has plenty of bits, and has a good battery life.",
    substitutes: "Any reliable electric screwdriver with a variety of bits and adjustable torque, with a maximum of about 0.67 N·m or lower.",
    unacceptable: "Any model that is wired, is slow, does not have adjustable torque, or does not come with various bits, especially Phillips heads.",
    notes: "Cyber Monday deal: $49.99, 38% off the list price of $79.99.", link: "https://www.amazon.com/dp/B0DSVKLNQR" },

  { id: "air-duster", beneficial: 7, want: 8, name: "Fanttik B10 Pro Max Electric Air Duster with Powerbank (Grey)", short: "Fanttik B10 Pro Max", tagline: "Electric air duster", badge: "Cyber Monday deal",
    images: ["https://m.media-amazon.com/images/I/61DtOwQAXlL._AC_SX466_.jpg",
      "https://m.media-amazon.com/images/I/71A34F7mRPL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/61Sd2GmLbFL._AC_SL1500_.jpg"],
    price: "$44.99", priority: "standard",
    stores: [{ name: "Amazon", price: "$44.99", link: "https://a.co/d/042eOTYC" }],
    version: [["Model", "B10 Pro Max"], ["Color", "Grey"]],
    why: "Easier and ultimately cheaper than canned air for cleaning PC parts.",
    whyThis: "I chose this model because it is a known-reliable unit, with multiple attachments and accessories useful for my purposes.",
    substitutes: "Any reliable battery-powered air duster, preferably with similar accessories.",
    unacceptable: "Any wired, weak, or used model.",
    notes: "Cyber Monday deal: $44.99, 44% off the list price of $79.99.", link: "https://a.co/d/042eOTYC" },

  { id: "test-ssd", beneficial: 6, want: 7, name: "500GB SATA SSD (known-good test drive)", short: "500GB SATA SSD", tagline: "For troubleshooting and testing",
    images: ["https://i.ebayimg.com/images/g/C3MAAeSwFD1rCqs-/s-l1600.jpg",
      "https://i.ebayimg.com/images/g/IjsAAeSwXRNq9mJT/s-l400.jpg",
      "https://i.ebayimg.com/images/g/HsUAAOSwLBJju852/s-l1600.jpg"],
    price: "$42.99", priority: "standard",
    stores: [
      { name: "eBay: Samsung 860 EVO 500GB, used", price: "$42.99", link: "https://www.ebay.com/itm/920194012229" },
      { name: "eBay: Samsung 860 EVO 500GB, used", price: "$59.99", link: "https://www.ebay.com/itm/327453389763" },
      { name: "eBay: Netac 512GB, new", price: "$73.00", link: "https://www.ebay.com/itm/313575258433" }
    ],
    version: [["Type", "2.5-inch SATA SSD"], ["Size", "500 to 512GB"]],
    why: "A spare drive that I know works lets me use it for troubleshooting. It also saves time when testing PCs before selling, because I can have everything preinstalled on it.",
    whyThis: "I chose these because they are SATA drives that work in nearly every desktop I flip, in a size big enough for a full Windows install, some games, and software.",
    substitutes: "Any 2.5-inch SATA SSD of 240GB or larger that is in good health.",
    unacceptable: "Drives with poor health, or very small drives.",
    notes: "Three listings, so pick whichever is available.", link: "https://www.ebay.com/itm/920194012229" },

  { id: "psu-tester", beneficial: 1, want: 1, name: "8-in-1 ATX Power Supply Tester (LCD)", short: "PSU tester", tagline: "ATX power supply tester with LCD",
    images: ["https://m.media-amazon.com/images/I/7177m9v4lkL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/711XnMBCaiL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/81x4dTERoIL._AC_SL1500_.jpg"],
    price: "$15.99", priority: "standard",
    stores: [{ name: "Amazon", price: "$15.99", link: "https://a.co/d/0bPKiOpE" }],
    version: [["Connectors", "20/24-pin ATX, SATA, IDE, floppy, PCI-e 6/4-pin, EPS 8-pin"], ["Display", "1.8-inch LCD with voltages"]],
    why: "It checks whether a power supply works in seconds, so I can tell a bad PSU from a bad computer without building anything.",
    whyThis: "I chose this one because it has an LCD that shows the actual voltages and an alarm for out-of-range values, and it handles all the common connectors.",
    substitutes: "Any ATX PSU tester that shows voltages on a screen.",
    unacceptable: "Testers with only indicator lights or no voltage readout.",
    notes: "", link: "https://a.co/d/0bPKiOpE" },

  { id: "spare-psu", beneficial: 3, want: 2, name: "Apevia Prestige 600W 80 Plus Gold Power Supply (ATX-PR600W)", short: "Apevia 600W PSU", tagline: "600W, 80 Plus Gold",
    images: ["https://m.media-amazon.com/images/I/61zlrRfNtFL._AC_SL1224_.jpg",
      "https://m.media-amazon.com/images/I/61dUM29HfNL._AC_SL1388_.jpg",
      "https://m.media-amazon.com/images/I/518ecmMzOwL._AC_SL1068_.jpg"],
    price: "$51.99", priority: "standard",
    stores: [{ name: "Amazon", price: "$51.99", link: "https://a.co/d/0ifaXZ7w" }],
    version: [["Model", "ATX-PR600W"], ["Power", "600W, 80 Plus Gold"], ["Connectors", "1 x 24-pin, 1 x 8-pin CPU, 4 x PCI-e 6+2, 4 x SATA"]],
    why: "A known-good spare lets me swap it into a machine that will not turn on and find out right away whether the old power supply is the problem.",
    whyThis: "I chose this one because it is a reliable budget unit, it is 80 Plus Gold, and 600W is enough for most of the computers I flip.",
    substitutes: "Any reliable 500W or greater ATX power supply from a known brand, 80 Plus Bronze or better.",
    unacceptable: "Used power supplies, or ones under 500W.",
    notes: "", link: "https://a.co/d/0ifaXZ7w" },

  { id: "usb-drives", beneficial: 9, want: 5, name: "Lexar JumpDrive A30E 64GB USB 3.2 Flash Drive, 3-Pack", short: "Lexar 64GB drives", tagline: "3-pack, USB 3.2", badge: "Cyber Monday deal",
    images: ["https://m.media-amazon.com/images/I/61nhW-Moj8L._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/61GYdNNhsSL._AC_SL1500_.jpg"],
    price: "$28.89", priority: "standard",
    stores: [{ name: "Amazon", price: "$28.89", link: "https://a.co/d/0iPGNyLy" }],
    version: [["Capacity", "64GB each"], ["Pack", "3 drives"], ["Interface", "USB 3.2 (Type-A)"]],
    why: "I use these for Windows installers, test tools, and more. Having several lets me test different machines without erasing one over and over. Plus, my current ones seem to be failing.",
    whyThis: "I chose this pack because it is a great price per drive, plenty of them, and 64GB is more than enough for installers.",
    substitutes: "Any 32 to 64GB USB 3.0 or newer drives from a known brand, in a pack of two or more.",
    unacceptable: "USB 2.0 drives or no-name brands.",
    notes: "Cyber Monday deal: $28.89, 15% off the list price of $33.99.", link: "https://a.co/d/0iPGNyLy" },

  { id: "drive-adapter", beneficial: 5, want: 6, name: "AOKO NVMe and SATA to USB-C Drive Adapter (M.2 and 2.5-inch)", short: "AOKO drive adapter", tagline: "NVMe, M.2 SATA and 2.5-inch SATA to USB", badge: "Cyber Monday deal",
    images: ["https://m.media-amazon.com/images/I/61h8RffX0GL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/61aY7iJOQbL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71o6AB8nVRL._AC_SL1500_.jpg"],
    price: "$23.19", priority: "standard",
    stores: [{ name: "Amazon", price: "$23.19", link: "https://a.co/d/0fss1UfA" }],
    version: [["Supports", "M.2 NVMe, M.2 SATA, 2.5-inch SATA SSD and HDD"], ["Speed", "Up to 10Gbps (NVMe), 6Gbps (SATA)"], ["Includes", "USB-C cable, Y power cable, USB-A adapter"]],
    why: "I can use this to install Windows on SSDs before installing them in computers, and I need this so I can use the 500GB SATA SSD also on my list.",
    whyThis: "I chose this one because it handles both NVMe and SATA drives, and it is a good price.",
    substitutes: "Any USB adapter or dock that supports both NVMe and 2.5-inch SATA drives at USB 3.0 speeds or faster.",
    unacceptable: "Adapters that support only one drive type, or only USB 2.0 speeds.",
    notes: "Cyber Monday deal: $23.19, 20% off the typical $28.99.", link: "https://a.co/d/0fss1UfA" },

  { id: "thermal-pads", beneficial: 2, want: 3, name: "Aairhut 13 W/mK Thermal Pads, 4-Pack Assorted Thicknesses (100 x 100 mm)", short: "Aairhut thermal pads", tagline: "13 W/mK, 0.5 to 2mm assortment", badge: "Cyber Monday deal",
    images: ["https://m.media-amazon.com/images/I/61mxayD8A+L._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71MnAtpP4fL._AC_SL1500_.jpg",
      "https://m.media-amazon.com/images/I/71tVs1PIjPL._AC_SL1500_.jpg"],
    price: "$15.19", priority: "standard",
    stores: [{ name: "Amazon", price: "$15.19", link: "https://a.co/d/0cQwjJ2A" }],
    version: [["Rating", "13 W/mK"], ["Pack", "4 pads, 100 x 100 mm"], ["Thicknesses", "0.5mm, 1mm, 1.5mm, 2mm"]],
    why: "Graphics cards can often benefit from new thermal pads when I refurbish them, and the right thickness varies by model, so an assortment covers most jobs.",
    whyThis: "I chose this set because it includes four common thicknesses at a good rating.",
    substitutes: "Any thermal pad assortment with a similar range of thicknesses and a rating of about 10 W/mK or higher.",
    unacceptable: "Conductive pads, or low-rated ones.",
    notes: "Cyber Monday deal: $15.19, 20% off the list price of $18.99.", link: "https://a.co/d/0cQwjJ2A" },

  { id: "tech-way", name: "325 Tech Way Industrial Park, Grants Pass, OR (Units C and D)", short: "325 Tech Way", tagline: "Industrial space for lease, Grants Pass, OR", badge: "Aspirational",
    images: ["https://images1.loopnet.com/i2/IPj7i_A4xNAkFVOrPt9iAL3CDDHUsDThuwJ_LZaVUz4/112/image.jpg",
      "https://images1.loopnet.com/i2/0lIKkk5rIjQBiAMf8mslMxBrhO22p-uUuEzx6NpkO5w/117/image.jpg"],
    priority: "discretionary", joke: true, versionTitle: "Available spaces", priceLabel: "$9.60 /SF/yr",
    stores: [],
    version: [["Unit C", "5,000 SF, about $4,000/month"], ["Unit D", "4,000 SF, about $3,200/month"], ["Use", "Industrial, full build-out"], ["Term", "Negotiable"], ["Available", "Jan 1, 2027"]],
    why: "I don't actually want this, although extra space would be nice, as my room feels pretty small.",
    whyThis: "Again, I don't actually want this, but I picked it because it is in town and on \"Tech Way,\" which adds to the humor.",
    unacceptable: "Actually getting me this.",
    notes: "Not actually desired. Purely aspirational.", link: "https://www.loopnet.com/Listing/325-Tech-Way-Grants-Pass-OR/43295894/" }
];
