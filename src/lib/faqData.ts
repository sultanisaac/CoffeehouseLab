export interface FAQItem {
  id: string;
  category: "roasts" | "dietary" | "ordering" | "sanctuary";
  q: string;
  a: string;
}

export const FAQ_DATA: FAQItem[] = [
  // ── Coffee & Roasts ──
  {
    id: "roast-spectrum",
    category: "roasts",
    q: "How do I choose between Blonde, Medium, and Dark roasts?",
    a: "Our roast spectrum is calibrated for distinct flavor profiles: Blonde Roast highlights floral aromatics, crisp citrus brightness, and tea-like delicate body. Medium Roast delivers balanced sweetness with notes of caramel, ripe stone fruit, and milk chocolate. Dark Roast offers full-bodied richness, dark cocoa, toasted cedar, and a lingering warm finish without smoky bitterness.",
  },
  {
    id: "grind-size",
    category: "roasts",
    q: "What grind size should I request for my home brewing equipment?",
    a: "We grind to order based on your brewing method: Coarse for Cold Brew and French Press; Medium-Coarse for Chemex; Medium for V60 pour over and drip machines; Medium-Fine for AeroPress and Moka Pot; and Ultra-Fine for home espresso machines. Whole bean is always recommended for maximum aroma retention.",
  },
  {
    id: "roast-freshness",
    category: "roasts",
    q: "How fresh are the whole beans sold at the sanctuary?",
    a: "Every bag of coffee at Coffeehouse Lab features a handwritten roast date. We recommend resting freshly roasted beans for 5 to 7 days post-roast to allow CO2 degassing, and consuming within 30 to 45 days for optimal sensory clarity.",
  },
  {
    id: "single-origin-vs-blend",
    category: "roasts",
    q: "What is the difference between single origin and house blends?",
    a: "Single origin coffees are harvested from a single micro lot or cooperative (such as Aceh Gayo, Toraja Sapan, or Bali Kintamani), highlighting the unique terroir, soil, and microclimate of that region. Our house blends combine complementary single origins designed for balanced daily espresso extractions with milk.",
  },
  {
    id: "sca-cupping-score",
    category: "roasts",
    q: "What does an 84+ SCA cupping score mean?",
    a: "The Specialty Coffee Association (SCA) evaluates coffee based on fragrance, aroma, flavor, acidity, body, balance, and sweetness on a 100-point scale. Only coffees scoring 80 points or above qualify as specialty grade. At Coffeehouse Lab, we maintain a strict minimum threshold of 84 points for all single origin offerings.",
  },

  // ── Dietary & Milk Options ──
  {
    id: "milk-alternatives",
    category: "dietary",
    q: "What plant based and non-dairy milk options do you offer?",
    a: "We feature premium Barista Oat Milk and Almond Milk, steamed to create silky microfoam perfect for latte art and pour overs. Both alternatives are available across all espresso beverages at a modest substitution fee.",
  },
  {
    id: "house-syrups",
    category: "dietary",
    q: "Are your syrups and botanical infusions made in-house?",
    a: "Yes. All specialty syrups (including Madagascar Vanilla Pod, Roasted Hazelnut Praline, Salted Coconut Caramel, and Cascara Infusions) are prepared in small batches by our culinary team without artificial colors, synthetic flavorings, or high-fructose corn syrup.",
  },
  {
    id: "pastry-dietary",
    category: "dietary",
    q: "Do you offer vegan friendly or gluten conscious pastry pairings?",
    a: "Our artisanal bakery case features rotating vegan friendly treats, including dark chocolate banana bread and oat flour almond crisps. While we take utmost care, our bakery kitchen handles wheat flour, dairy, and tree nuts.",
  },
  {
    id: "halal-ingredients",
    category: "dietary",
    q: "Are all Coffeehouse Lab beans and ingredients halal?",
    a: "Yes. 100% of our coffee beans, dairy, plant milks, and culinary ingredients are halal certified and sourced with uncompromised ingredient integrity.",
  },

  // ── Whole Beans & Ordering ──
  {
    id: "bean-packaging",
    category: "ordering",
    q: "How are your coffee beans packaged for freshness?",
    a: "Our whole bean bags utilize recyclable matte pouches fitted with one-way degassing valves and resealable airtight zippers to protect delicate aromatics from light, oxygen, and moisture.",
  },
  {
    id: "home-bean-storage",
    category: "ordering",
    q: "How should I store my coffee beans at home?",
    a: "Keep your whole beans in an airtight container or in our sealed valve bag at room temperature away from direct sunlight, heat, and moisture. We advise against refrigerating or freezing opened coffee bags, as condensation damages delicate aromatics.",
  },
  {
    id: "corporate-wholesale",
    category: "ordering",
    q: "Do you supply wholesale roasted beans or corporate coffee bars?",
    a: "Yes. We partner with offices, independent boutique cafes, and event organizers for automated weekly whole bean subscriptions, commercial espresso machine placement, and barista training. Please reach out through our Contact page or WhatsApp Concierge.",
  },
  {
    id: "bulk-catering-orders",
    category: "ordering",
    q: "Can I place bulk orders for private meetings or events?",
    a: "We provide bottled cold brew sets (1 liter and 250ml glass bottles), coffee carafe dispensers, and artisanal bakery boxes for office meetings and private gatherings. Please submit bulk requests at least 48 hours in advance.",
  },

  // ── Sanctuary & Amenities ──
  {
    id: "operating-hours",
    category: "sanctuary",
    q: "What are the operating hours of your Cikini sanctuary?",
    a: "Our flagship roastery and sanctuary at Jl. Cikini Raya No. 45, Menteng, Central Jakarta, is open daily from 07:00 AM to 11:00 PM WIB, including national holidays and weekends.",
  },
  {
    id: "remote-work-wifi",
    category: "sanctuary",
    q: "Is the sanctuary equipped for remote work and meetings?",
    a: "Yes. Our sanctuary features high-speed enterprise fiber Wi-Fi, ergonomic oak tables, ample international power outlets at each workstation, and a calm botanical acoustic environment designed for deep focus.",
  },
  {
    id: "outdoor-pet-friendly",
    category: "sanctuary",
    q: "Is there outdoor seating and is it pet friendly?",
    a: "We have a serene covered garden terrace with tropical botanical landscaping. Well-mannered pets on leashes are warmly welcome in our outdoor sanctuary garden area.",
  },
  {
    id: "cupping-sessions-events",
    category: "sanctuary",
    q: "Do you host public sensory cupping sessions or private classes?",
    a: "Yes. We host bi-weekly weekend public cupping flights and sensory tasting workshops guided by our head roaster and certified baristas. Follow our social channels (@coffeehouselab) or ask your barista in-store to reserve a seat.",
  },
];
