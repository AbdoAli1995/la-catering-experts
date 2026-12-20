import { CateringCompany, TacoProvider } from '../types';

export const CATERING_COMPANIES: CateringCompany[] = [
  {
    id: 'bite-catering',
    name: 'Bite Catering Couture',
    categories: ['corporate', 'weddings', 'breakfast'],
    area: 'Culver City & Westside (3380 S Robertson Blvd)',
    tags: ['Weddings', 'Corporate', 'Custom Menus'],
    dishes: [
      { name: 'Mini lobster rolls', note: 'Tray-passed' },
      { name: 'Short rib sliders', note: 'Tray-passed' },
      { name: 'Tray-passed steak tartare cone', note: 'Featured on their catering menu page' },
      { name: 'Pasta station in a Parmigiano wheel', note: 'Action station' },
      { name: "Deviled quail's egg", note: "Passed hors d'oeuvre" },
      { name: 'Mini grilled cheese with tomato soup', note: "Their 'nostalgic favorites reimagined' example" },
      { name: 'Beef Wellingtons', note: 'Passed bites' },
      { name: 'Miso-glazed wild sockeye salmon cube', note: 'Passed bites' },
    ],
    url: 'https://www.bitecatering.net',
    priceLevel: '$$$',
    description:
      'Chef-driven catering based near Culver City offering plated wedding dinners, executive corporate luncheons, interactive chef stations, and custom menu design across Westside Los Angeles.'
  },
  {
    id: 'crateful-catering',
    name: 'Crateful Catering Los Angeles',
    categories: ['corporate'],
    area: 'West Hollywood & Beverly Hills',
    tags: ['Corporate', 'Brand Activations', 'Fine Dining'],
    dishes: [
      { name: 'Salmon tartare', note: 'King salmon, shallots and dill, lemon zest, sesame lavash' },
      { name: 'Seared filet pop over', note: 'Petite tender filet, horseradish cream, Yorkshire pudding' },
      { name: 'Mini crab cakes', note: 'Old Bay spiced crab, classic remoulade' },
      { name: 'Romano arancini', note: 'Saffron, tomato sugo, mozzarella' },
      { name: 'Little Italy meatballs', note: 'Slow-simmered pomodoro, shaved parmesan' },
      { name: 'Classic Cali slider', note: 'Grilled onions, special sauce, sharp cheddar' },
      { name: 'Wild tuna poke', note: 'Marinated tuna, edamame, yuzu ponzu, endive boat' },
      { name: 'Truffle burrata bruschetta', note: 'Seven-grain crostini, burrata, black truffle carpaccio' },
    ],
    url: 'https://www.cratefulcatering.com/',
    priceLevel: '$$$$',
    description:
      'Bespoke hospitality and culinary production in West Hollywood tailored for luxury brand launches, entertainment industry receptions, and multi-course executive dining.'
  },
  {
    id: 'love-catering',
    name: 'Love Catering',
    categories: ['corporate', 'film', 'breakfast'],
    serviceStyles: ['buffet'],
    area: 'Burbank & San Fernando Valley',
    tags: ['Corporate', 'Film & TV Sets', 'Studio Production'],
    dishes: [
      { name: 'Angus beef smash burgers', note: 'Named menu item' },
      { name: 'Crispy chicken sandos with bangbang sauce', note: 'Named menu item' },
      { name: 'Beef short rib bourguignon with pomme puree', note: 'Named menu item' },
      { name: 'Hamachi crudo with leche de tigre', note: 'Named menu item' },
      { name: 'House-cured salmon gravlax on taro root chip', note: 'Named menu item' },
      { name: 'Greek inspired kebabs', note: 'Named menu item' },
      { name: 'House-made chicken and vegan potato taquitos', note: 'Named menu item' },
      { name: 'Breakfast burritos with house-made salsa verde', note: 'Named menu item' },
    ],
    url: 'https://lovecateringinc.com/',
    priceLevel: '$$$',
    description:
      'Studio lot and on-location production catering out of Burbank providing hot crew meals, craft service setups, and farm-to-table corporate buffets across the San Fernando Valley.'
  },
  {
    id: 'bites-and-bashes',
    name: 'Bites & Bashes Catering',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['full-service'],
    area: 'Lomita, Torrance & South Bay',
    tags: ['Weddings', 'Private Events', 'Corporate'],
    dishes: [
      { name: 'Artisan grazing tables', note: 'Named as their signature style in the directory; full-service menu references grazing/station setups' },
      { name: 'Boozy churro station', note: 'Published supplemental station' },
      { name: 'Japanese curry station', note: 'Published supplemental station' },
      { name: 'Boozy snow cone station', note: 'Published premium station' },
      { name: 'Dessert bar', note: 'Published station' },
    ],
    url: 'https://bitesandbashes.com/',
    priceLevel: '$$$',
    description:
      'South Bay boutique caterer known for abundant artisan grazing tables, seated wedding receptions, and full-service bar and staffing coordination for coastal and private venues.'
  },
  {
    id: 'hungry-bear',
    name: 'Hungry Bear Catering',
    categories: ['weddings'],
    area: 'Silver Lake & East Hollywood (90029)',
    tags: ['Weddings', 'Custom Menus', 'Rehearsal Dinners'],
    dishes: [
      { name: 'Burrata crostini', note: 'Farmers market roasted vegetables, pickled currants, citrus vinaigrette' },
      { name: 'Fried chicken sliders', note: 'Moroccan-spiced chicken, apple slaw, lemon dill aioli' },
      { name: 'Beef sliders', note: 'Brioche, American cheese, caramelized mustard onions' },
      { name: 'Hamachi ceviche', note: 'Tray-passed' },
      { name: 'Asian tuna tartar', note: 'Ahi tuna, rooster sauce, masago, wontons' },
      { name: 'Elote tostada', note: 'Sweet corn, crema, cotija, chili' },
      { name: 'Honey rock shrimp tempura', note: 'Tray-passed' },
      { name: 'Tofu bo ssam wrap', note: 'Butter lettuce, crispy rice noodles' },
    ],
    url: 'http://www.hungrybearcatering.com/',
    priceLevel: '$$',
    description:
      'Scratch-kitchen catering operating from East Hollywood with comfort-forward seasonal menus, family-style wedding platters, and customizable dietary accommodations.'
  },
  {
    id: 'whoa-nelly',
    name: 'Whoa Nelly Catering',
    categories: ['weddings'],
    serviceStyles: ['full-service'],
    area: 'Burbank, Pasadena & San Gabriel Valley',
    tags: ['Weddings', 'Seasonal California', 'Full-Service'],
    url: 'https://www.whoanellycatering.com/',
    priceLevel: '$$$',
    description:
      'Seasonal California event caterer sourcing local farmers market produce for garden weddings, estate celebrations, and full-service dinner receptions throughout Pasadena and Greater LA.'
  },
  {
    id: 'fundamental-events',
    name: 'Fundamental Events',
    categories: ['corporate', 'film', 'breakfast'],
    area: 'Inglewood, LAX & Westside',
    tags: ['Corporate Events', 'Weddings', 'Cocktail Service'],
    dishes: [
      { name: 'Gooey chocolate chip cookies', note: 'Named signature dessert; oatmeal raisin and lemon cooler also listed' },
      { name: "S'mores tartlets", note: 'Salted caramel-chocolate ganache, torched meringue' },
      { name: 'Chocolate hazelnut tartlets', note: 'Mini dessert selection' },
      { name: 'Lemon blueberry tartlets', note: 'Mini dessert selection' },
    ],
    url: 'https://www.fundamental-events.com/',
    priceLevel: '$$$',
    description:
      'Modern culinary and beverage catering based in Inglewood delivering polished corporate receptions, passed hors d’oeuvres, and full bar management across LA County.'
  },
  {
    id: 'summit-event',
    name: 'Summit Event Catering',
    categories: ['corporate'],
    serviceStyles: ['buffet'],
    area: 'Santa Fe Springs & Southeast LA',
    tags: ['Corporate', 'Weddings', 'Venue Partnerships'],
    dishes: [
      { name: 'Summit signature boneless short ribs', note: 'With black garlic - labelled their signature entree' },
      { name: 'Hangar steak', note: 'Entree' },
      { name: 'Lamb lollipops', note: 'Maple glaze, spicy strawberry salsa' },
      { name: 'Bulgogi bao taco', note: 'Kimchi slaw, sesame seeds, steamed bao' },
      { name: 'Tandoori chicken skewers', note: 'Cucumber dip' },
      { name: 'Hickory smoked pulled BBQ pork sliders', note: 'Southern coleslaw, toasted brioche' },
      { name: 'Macadamia crusted mahi', note: 'Seafood entree' },
      { name: 'Truffle mac and cheese', note: 'Side' },
      { name: 'Mini meatloaf cupcakes with mashed potato frosting', note: 'Passed appetizer' },
    ],
    url: 'https://summiteventcatering.com/',
    priceLevel: '$$',
    description:
      'Large-scale event and convention caterer offering structured corporate buffet packages, banquet staffing, and coordination across approved Southern California venues.'
  },
  {
    id: 'tgis-catering',
    name: 'TGIS Catering Services',
    categories: ['weddings'],
    serviceStyles: ['full-service'],
    area: 'Long Beach & Harbor Area',
    tags: ['Weddings', 'Waterfront Venues', 'Galas'],
    url: 'https://www.tgiscatering.com/',
    priceLevel: '$$$',
    description:
      'Long Beach full-service caterer managing waterfront weddings, historic museum galas, and formal banquets with integrated rental and event staffing support.'
  },
  {
    id: 'taco-catering-company',
    name: 'The Taco Catering Company',
    categories: ['corporate', 'tacos'],
    area: 'LA County',
    tags: ['Tacos', 'Corporate', 'Mobile Carts'],
    url: 'https://tacocateringcompany.com/',
    isClaimable: true,
    priceLevel: '$',
    description:
      'Mobile taco cart service providing on-site grilling, handmade tortillas, traditional house salsas, and buffet-style sides for office lunches and private gatherings.'
  },
  {
    id: 'top-flight-tacos',
    name: 'Top Flight Tacos Catering',
    categories: ['tacos'],
    area: 'Mid-Wilshire & Westside (90019)',
    tags: ['Tacos', 'Live Grill', 'Private Events'],
    dishes: [
      { name: 'Asada tacos', note: 'Core protein' },
      { name: 'Pollo tacos', note: 'Core protein' },
      { name: 'Al pastor tacos', note: 'Core protein' },
      { name: 'Carnitas tacos', note: 'Core protein' },
      { name: 'Butter lime shrimp tacos', note: 'Their standout protein - not standard at competitors' },
      { name: 'Fresh green and red salsa with cilantro', note: 'House salsas' },
      { name: 'Chips and guacamole', note: 'Side order' },
    ],
    url: 'https://topflighttacos.com/',
    priceLevel: '$$',
    description:
      'Mid-Wilshire on-site taco cart caterer featuring marinated carne asada, grilled chicken, fresh guacamole, and house-made aguas frescas for backyard parties and corporate mixers.'
  },
  {
    id: 'ko-tacos',
    name: 'KO Tacos Catering',
    categories: ['corporate', 'tacos'],
    area: 'Downtown LA (DTLA) & South Park (90015)',
    tags: ['Tacos', 'Corporate', 'Office Lunches'],
    url: 'https://www.kotacoscatering.com/',
    isClaimable: true,
    priceLevel: '$',
    description:
      'Downtown LA taco catering built for fast-paced office lunches, creative studio mixers, and casual group events with straightforward per-person taco bar packages.'
  },
  {
    id: 'ranchos-onsite',
    name: 'Ranchos Onsite Tacos',
    categories: ['corporate', 'tacos'],
    area: 'Downtown LA & Pico-Union (90015)',
    tags: ['Live Taco Stations', 'Corporate', 'Events'],
    url: 'https://www.ranchosonsitetacos.com/',
    isClaimable: true,
    priceLevel: '$',
    description:
      'Live-grill Mexican taco stations serving mesquite-seasoned carne asada, al pastor, and pollo asado alongside warm tortillas and full condiment bars.'
  },
  {
    id: 'the-taco-cart',
    name: 'The Taco Cart Catering',
    categories: ['corporate', 'tacos'],
    serviceStyles: ['full-service'],
    area: 'Los Angeles, Westside & San Fernando Valley',
    tags: ['Taco Carts', 'Taco Service', 'Corporate'],
    dishes: [
      { name: 'Traditional package', note: "Site labels it 'OUR MOST POPULAR': adds veggies, cheese quesadillas, guacamole, pico de gallo, aguas frescas" },
      { name: 'House sauces: Cremosita, Picosita, Suavesita', note: "Site calls its signature sauces 'the secret'" },
      { name: 'Wings', note: 'Tossed in house sauces; pop-up events' },
      { name: 'Shrimp tacos', note: 'Crunchy butterfly shrimp or coconut shrimp' },
      { name: 'Steak tacos', note: 'Core protein' },
    ],
    url: 'https://thetacocartcatering.com/',
    priceLevel: '$$',
    description:
      'Full-service mobile taco cart catering offering customizable multi-protein packages, vegetarian fillings, rice and beans, and uniformed on-site taqueros.'
  },
  {
    id: 'fernandos-catering',
    name: "Fernando's Catering",
    categories: ['tacos', 'weddings'],
    area: 'East Los Angeles & Boyle Heights',
    tags: ['Tacos', 'Weddings', 'Mexican Banquets'],
    url: 'https://www.fernandoscatering.com/',
    priceLevel: '$$',
    description:
      'East Los Angeles family-owned caterer delivering traditional Mexican wedding banquets, live taco bars, enchilada trays, and full event staffing.'
  },
  {
    id: 'taco-bout-amazing',
    name: 'Taco Bout Amazing',
    categories: ['tacos'],
    area: 'Jefferson Park & West Adams (90018)',
    tags: ['Tacos', 'Family Parties', 'Backyard Events'],
    url: 'https://www.tacoboutamazing.com/',
    isClaimable: true,
    priceLevel: '$',
    description:
      'Neighborhood taco cart caterer serving West Adams and Central LA with generous grilled meat portions, fresh cilantro-onion toppings, and family party setups.'
  },
  {
    id: 'unicos-tacos',
    name: 'Unicos Tacos Catering',
    categories: ['tacos'],
    serviceStyles: ['drop-off'],
    area: 'South LA & Greater LA',
    tags: ['Tacos', 'Community Events', 'Drop-Off'],
    url: 'https://unicostacoscatering.com/',
    isClaimable: true,
    priceLevel: '$',
    description:
      'Budget-friendly taco bar and tray catering designed for family reunions, youth sports banquets, and community celebrations across South LA and LA County.'
  },
  {
    id: 'eastside-tacos',
    name: 'Eastside Tacos',
    categories: ['corporate', 'tacos'],
    area: 'Arts District, Echo Park & East LA',
    tags: ['Tacos', 'Corporate', 'Vegan & Gluten-Free'],
    dishes: [
      { name: 'Asada tacos', note: 'Marinated beef, one of 12+ listed fillings' },
      { name: 'Al pastor', note: 'Marinated pork' },
      { name: 'Tinga de pollo', note: 'Shredded chicken' },
      { name: 'Chicharron', note: 'Pork skin' },
      { name: 'Cabeza and lengua', note: 'Beef head and beef tongue' },
      { name: 'Cecina', note: 'Cured beef' },
      { name: 'Camaron and pescado', note: 'Shrimp and fish tacos' },
      { name: 'Quesadillas, sopes, mulitas', note: 'Non-taco menu items' },
    ],
    url: 'http://eastsidetacos.com/',
    priceLevel: '$$',
    description:
      'Modern Eastside street-taco caterer offering gluten-free corn tortillas, plant-based fillings, and classic meats tailored for tech offices and production crews.'
  },
  {
    id: 'luxe-bites',
    name: 'Luxe Bites',
    categories: ['corporate', 'breakfast'],
    area: 'Hollywood, Beverly Hills & Westside',
    tags: ['Grazing Tables', 'Brand Events'],
    dishes: [
      { name: 'Grazing tables', note: 'Their core catering product, wedding and brunch versions' },
      { name: 'Charcuterie boards, carts, cones and cups', note: 'Multiple published formats' },
      { name: 'Dessert table and candy bar', note: 'Published station' },
      { name: 'Dessert cart', note: 'Published station' },
      { name: 'Acai bowl bar', note: 'Wellness and summer event bar' },
      { name: 'Smoothie bar', note: 'Wellness drink station' },
      { name: 'Churro cart', note: 'Published station' },
      { name: "S'mores bar and hot cocoa bar", note: 'Seasonal dessert stations' },
    ],
    url: 'https://luxebites.com/',
    priceLevel: '$$$',
    description:
      'Artisan charcuterie boards, styled cheese and fruit grazing tables, and individual brunch or dessert boxes crafted for Hollywood screenings and corporate gifting.'
  },
  {
    id: 'marbled-la',
    name: 'Marbled LA',
    categories: ['corporate', 'film'],
    serviceStyles: ['drop-off', 'buffet'],
    area: 'Glendale, Burbank & North Hollywood',
    tags: ['Corporate', 'Production Sets', 'Drop-Off'],
    dishes: [
      { name: 'Buffalo chicken wings', note: 'Listed on their game-day catering page' },
      { name: 'Chicken tenders with dipping sauce', note: 'Game-day catering page' },
      { name: 'BBQ chicken', note: 'Game-day catering page' },
      { name: 'Taco station', note: 'Game-day catering page' },
      { name: 'Sliders', note: 'Game-day catering page' },
      { name: 'Cheese board', note: 'Game-day catering page' },
      { name: 'Tortilla chips with guacamole and sour cream', note: 'Game-day catering page' },
      { name: 'Potato salad', note: 'Game-day catering page' },
    ],
    url: 'https://marbled.la/',
    priceLevel: '$$$',
    description:
      'Glendale-based culinary team specializing in sustainable drop-off buffets, individually boxed studio crew meals, and executive lunch spreads across North LA.'
  },
  {
    id: 'contemporary-catering',
    name: 'Contemporary Catering',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['full-service'],
    area: 'Beverly Hills, Santa Monica & Westside',
    tags: ['Weddings', 'Corporate', 'Farm-to-Table'],
    url: 'https://www.contemporarycatering.com',
    priceLevel: '$$$$',
    description:
      'Established Westside full-service caterer executing custom organic wedding menus, nonprofit galas, and high-touch corporate hospitality from Malibu to Downtown LA.'
  },
  {
    id: 'border-grill-catering',
    name: 'Border Grill Catering',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['full-service'],
    area: 'Downtown LA (DTLA) & Santa Monica',
    tags: ['Corporate', 'Weddings', 'Modern Mexican'],
    dishes: [
      { name: 'Green corn tamales', note: 'On their catering menu (listed as GREEN CORN TAMALES)' },
      { name: 'Cochinita pibil', note: 'Yucatan pork, listed as a taco-bar protein' },
      { name: 'Peruvian ceviche tostaditas', note: 'Passed appetizer' },
      { name: 'Plantain empanadas', note: 'Vegetarian passed appetizer' },
      { name: 'Quinoa fritters', note: 'Aji amarillo aioli, cotija' },
      { name: 'Yucatan pork sliders', note: 'Passed bite' },
      { name: 'Pollo Ciudad', note: 'Entree on the catering menu' },
      { name: 'Dulce de leche churro tots', note: 'Dessert' },
      { name: 'Paella a la Valenciana', note: 'Family-style option' },
    ],
    url: 'https://www.bordergrill.com/',
    priceLevel: '$$$',
    description:
      'Modern Mexican and Latin catering from Chefs Mary Sue Milliken and Susan Feniger offering vibrant taco bars, ceviche stations, and full-service wedding menus.'
  },
  {
    id: 'made-by-meg-catering',
    name: 'Made by Meg Catering',
    categories: ['weddings', 'corporate'],
    serviceStyles: ['full-service'],
    area: 'South Bay, Beverly Hills, Santa Monica & Long Beach',
    tags: ['Weddings', 'Corporate', 'Bar Services'],
    dishes: [
      { name: 'Spicy tuna on crispy rice', note: 'Named as one of their best-selling tray-passed appetizers' },
      { name: 'Ahi tuna poke tacos', note: 'Guacamole and eel sauce drizzle - named best seller' },
      { name: 'Mini LA dog', note: 'Named best seller' },
      { name: 'Custom wedding cakes', note: 'They confirm they make wedding cakes' },
    ],
    url: 'https://mbmcatering.com/',
    description:
      'Full-service Los Angeles event caterer providing wedding menus, corporate event catering, bar services, and event coordination across LA County and coastal communities.'
  },
  {
    id: 'la-spice-catering',
    name: 'LA Spice Catering',
    categories: ['corporate', 'weddings'],
    area: 'Culver City & Westside Los Angeles',
    tags: ['Corporate', 'Weddings', 'Private Parties'],
    url: 'https://www.laspicecatering.com/',
    description:
      'Los Angeles caterer offering corporate catering, wedding menus, private party catering, bar services, and event planning across the Westside and Greater LA.'
  },
  {
    id: 'the-chef-book-la',
    name: 'The Chef Book LA',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['drop-off', 'full-service'],
    area: 'Los Angeles & Greater LA',
    tags: ['Corporate', 'Weddings'],
    url: 'https://www.thechefbookla.com/',
    description:
      'Chef-led Los Angeles catering team offering full-service and drop-off catering, private chef dining, live chef stations, and charcuterie for corporate and private events.'
  },
  {
    id: 'calis-teriyaki',
    name: "Cali's Teriyaki",
    categories: ['corporate'],
    serviceStyles: ['drop-off', 'buffet', 'boxed-lunch'],
    area: 'Santa Monica & Westside Los Angeles',
    tags: ['Corporate', 'Office Lunches', 'Drop-Off'],
    dishes: [
      { name: 'Build-your-own teriyaki bowl', note: "Site calls it 'our signature offering'" },
      { name: 'Individual teriyaki bowls', note: 'Boxed-lunch style' },
      { name: 'Buffet-style teriyaki spread', note: 'Published catering format' },
      { name: 'Salad catering', note: 'Lighter office option' },
      { name: 'Catered sandwich trays', note: 'Published side option' },
    ],
    url: 'https://calisteriyaki.com/santa-monica-catering/',
    description:
      'Santa Monica corporate and office catering provider offering individual bowls, buffet trays, and drop-off catering for workplace lunches, meetings, and team events.'
  },
  {
    id: 'chefin-los-angeles',
    name: 'CHEFIN',
    categories: ['corporate'],
    serviceStyles: ['buffet'],
    area: 'Los Angeles & Surrounding Areas',
    tags: ['Corporate', 'Private Chef'],
    dishes: [
      { name: 'Beef tenderloin with mirin glaze and scallion oil', note: 'Example 3-course menu' },
      { name: 'Fresh oysters naturale with champagne mignonette', note: 'Example menu' },
      { name: 'Lamb with tzatziki, mint and rosemary gel', note: 'Example menu' },
      { name: 'Basque cheesecake with passion fruit', note: 'Example dessert' },
      { name: 'Lemon lavender cake with lemon mousse', note: 'Example dessert' },
    ],
    price: { amount: 100, unit: 'per person', qualifier: 'from', note: 'delivered buffet, minimum 20 guests' },
    url: 'https://chefin.com/catering/corporate-catering/corporate-catering-los-angeles/',
    description:
      'Private chef-led catering platform operating in Los Angeles with corporate meal packages, canapes, buffets, and on-site styled grazing tables.'
  },
  {
    id: 'taco-cart-la',
    name: 'Taco Cart',
    categories: ['tacos', 'corporate'],
    area: 'Westchester, LAX & Greater Los Angeles',
    tags: ['Tacos', 'Corporate', 'Vegan Options'],
    dishes: [
      { name: 'Al pastor from the spit', note: "Site promotes 'Al Pastor Spit Weekend'" },
      { name: 'Vegan taco options', note: 'Site says they added vegan favorites' },
    ],
    url: 'https://tacocartla.com/',
    description:
      'Los Angeles taco catering service operating from Westchester with on-site taqueros, al pastor, and dedicated vegan options for events and group orders.'
  },
  {
    id: 'latelier-catering',
    name: "LA'telier",
    categories: ['weddings', 'corporate'],
    area: 'Melrose Avenue, Central LA & Greater Los Angeles',
    tags: ['Weddings', 'Corporate', 'Galas'],
    url: 'https://lateliercreates.com/wedding',
    description:
      'Chef-driven Los Angeles caterer on Melrose Avenue crafting custom wedding menus, corporate events, and galas with plated dinners, passed canapes, and chef-attended stations.'
  },
  {
    id: 'may-catering-la',
    name: 'May Catering',
    categories: ['weddings', 'corporate', 'film', 'breakfast'],
    area: 'Pasadena, Burbank, Culver City & San Gabriel Valley',
    tags: ['Weddings', 'Corporate', 'Film & TV'],
    dishes: [
      { name: 'Herb-crusted beef tenderloin', note: 'Wedding sample menu, red wine jus' },
      { name: 'Chicken breast with thyme and pomegranate beurre blanc', note: 'Published menu item' },
      { name: 'Bacon-wrapped pork tenderloin', note: 'Served with garlic-herb roasted red potatoes' },
      { name: 'Herb-roasted rotisserie chicken', note: 'Published menu item' },
      { name: 'Charred cauliflower steak', note: 'Vegan main' },
      { name: 'Avocado toast bar', note: 'Brunch bar' },
      { name: 'Buttermilk pancake board', note: 'Brunch menu' },
      { name: 'Breakfast burritos', note: 'Cage-free eggs, herbs, seasonal vegetables' },
    ],
    url: 'https://www.may-catering.com/weddings/',
    description:
      'Chef-led catering across Los Angeles and the San Gabriel Valley offering custom wedding menus, corporate events, and film and TV set catering with craft services.'
  },
  {
    id: 'kmr-gourmet-catering',
    name: 'KMR Gourmet Catering',
    categories: ['corporate', 'film', 'weddings', 'breakfast'],
    serviceStyles: ['full-service', 'buffet', 'boxed-lunch'],
    area: 'Westwood, Downtown LA, Beverly Hills & Long Beach',
    tags: ['Corporate', 'Film & Production', 'Weddings'],
    dishes: [
      { name: 'Beef au jus', note: 'Hot buffet entree' },
      { name: 'Tri-tip', note: 'Hot buffet entree' },
      { name: 'Roasted chicken', note: 'Hot buffet entree' },
      { name: 'Breakfast burritos', note: 'Breakfast menu' },
      { name: 'Gourmet sandwich and wrap boxes', note: 'Boxed lunch line' },
      { name: 'Composed salads and grain bowls', note: 'Lunch line' },
      { name: 'Taco and BBQ stations', note: 'Global-cuisine stations' },
      { name: 'Cheese, fruit and antipasto displays', note: 'Appetizer and grazing line' },
    ],
    price: { amount: 18.99, unit: 'per person', qualifier: 'starting at', note: 'packages' },
    url: 'https://www.kmrgourmet.com/corporate-catering',
    description:
      'Full-service Los Angeles caterer serving corporate lunches, conferences, weddings, and 24/7 film and TV production crew meals across LA County and Orange County.'
  },
  {
    id: 'seventeen-catering',
    name: '17 Catering',
    categories: ['corporate', 'film', 'weddings', 'breakfast'],
    serviceStyles: ['buffet', 'boxed-lunch'],
    area: 'Glendale, Downtown LA, Santa Monica & Burbank',
    tags: ['Corporate', 'Film & TV'],
    dishes: [
      { name: 'Continental breakfast and coffee stations', note: 'Named on their corporate page' },
      { name: 'Hot buffet-style lunches', note: 'Named on their corporate page' },
      { name: 'Boxed lunches', note: 'Listed corporate format' },
    ],
    url: 'https://17catering.com/corporate-events/',
    description:
      'Glendale-based Los Angeles caterer delivering corporate buffets, boxed lunches, grazing tables, studio and production catering, and private celebrations.'
  },
  {
    id: 'wolfgang-puck-catering-la',
    name: 'Wolfgang Puck Catering',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['full-service'],
    area: 'Los Angeles & Greater LA',
    tags: ['Corporate', 'Weddings', 'Event Catering'],
    dishes: [
      { name: 'Pot roast grilled cheese', note: 'Passed bite' },
      { name: 'Duck rillette crostini', note: 'Passed bite' },
      { name: 'Wild mushroom and truffle profiteroles', note: 'Passed bite' },
      { name: 'Kurobuta pork and apple tartlet', note: 'Passed bite' },
      { name: "Braised short rib 'masala'", note: 'Entree' },
      { name: 'Filet mignon', note: 'Entree' },
      { name: 'Ocean trout', note: 'Entree' },
      { name: 'Caramelized celery root en croute', note: 'Vegetarian entree' },
      { name: 'Pear and cranberry macarons', note: 'Dessert' },
    ],
    url: 'https://wolfgangpuckcatering.com/los-angeles/',
    description:
      'Event and corporate catering in Los Angeles offering curated menus, full-service hospitality, and reception catering across the region.'
  },
  {
    id: 'yes-chef-marco',
    name: 'Yes, Chef Marco',
    categories: ['corporate', 'weddings'],
    area: 'Los Angeles, Beverly Hills & Malibu',
    tags: ['Corporate', 'Weddings', 'Brand Events'],
    dishes: [
      { name: 'Cacio e pepe arancini', note: 'With marinara and Pecorino Romano' },
      { name: 'Whipped ricotta crostini', note: 'Roasted grapes, thyme, honey' },
      { name: 'Sushi omakase', note: 'Chef-attended experience' },
      { name: 'Interactive pasta station', note: 'Chef-attended station' },
      { name: 'Wood-fired pizza', note: 'Live-fire experience' },
      { name: 'Live gelato and dessert station', note: 'Chef-attended experience' },
    ],
    url: 'https://www.yeschefmarco.com/corporate-brand-events',
    description:
      'Los Angeles culinary team providing corporate events, brand activations, and private celebration catering across Los Angeles.'
  },
  {
    id: 'carmelized-productions',
    name: 'Carmelized Productions',
    categories: ['corporate', 'weddings', 'film'],
    area: 'Los Angeles & Greater LA',
    tags: ['Corporate', 'Weddings', 'Production'],
    dishes: [
      { name: 'Marinara braised meatballs', note: 'Listed on their menus page' },
      { name: 'Hamachi', note: 'Sample menu item' },
      { name: 'Hamachi taco', note: 'Sample menu item' },
      { name: 'Lobster roll', note: 'Sample menu item' },
      { name: 'Fried chicken sandwich', note: 'Sample menu item' },
      { name: 'Oysters on the half shell', note: 'Sample menu item' },
      { name: 'Beef tenderloin', note: 'Gala sample menu' },
      { name: 'Sticky toffee pudding', note: 'Sample menu item' },
    ],
    url: 'https://www.carmelizedproductions.com/events',
    description:
      'Los Angeles event and production catering team delivering corporate gatherings, wedding receptions, and event menus across the city.'
  },
  {
    id: 'world-famous-taco-man',
    name: 'World Famous Taco Man',
    categories: ['tacos', 'corporate'],
    serviceStyles: ['buffet'],
    area: 'Los Angeles & Greater LA',
    tags: ['Tacos', 'Corporate', 'Live Grill'],
    dishes: [
      { name: 'Tamales', note: 'Own menu category on the site' },
      { name: 'Birria', note: 'Mentioned on the site' },
    ],
    price: { amount: 11, unit: 'per person', qualifier: 'from' },
    url: 'https://www.tacoman.com/',
    description:
      'Los Angeles taco catering service providing live taco setups and buffet options for private events, parties, and group gatherings.'
  },
  {
    id: 'mamas-tacos-la',
    name: "Mama's Tacos",
    categories: ['tacos'],
    area: 'Harbor City (1234 Lomita Blvd) & Los Angeles',
    tags: ['Tacos', 'Taco Cart', 'Private Events'],
    dishes: [
      { name: 'Caribbean carne asada', note: 'Specialty taco filling in the cart package' },
      { name: 'Jamaican chicken', note: 'Specialty taco filling' },
      { name: 'Grilled stir-fried tofu tacos', note: 'Vegetarian filling' },
      { name: 'Beef or bean and cheese taquitos', note: 'Included package item' },
      { name: 'Mango salsa', note: 'Included package item' },
      { name: 'Churros', note: 'Add-on dessert' },
      { name: 'Queso fundido', note: 'Add-on' },
      { name: 'Tamales and empanadas', note: 'Add-ons' },
    ],
    price: { amount: 10.75, unit: 'per person', qualifier: 'from', note: 'taco cart menus, at 70+ guests' },
    url: 'https://mamastacosla.com/taco-cart-catering',
    description:
      'Harbor City and Los Angeles taco cart catering serving grilled taco spreads and sides for events across the South Bay and LA. The taco cart service requires a chef and assistant chef per 75 guests.'
  },
  {
    id: 'eating-tacos-catering',
    name: 'Eating Tacos Catering',
    categories: ['tacos', 'corporate'],
    area: 'Los Angeles & Greater LA',
    tags: ['Tacos', 'Corporate', 'Taco Bars'],
    dishes: [
      { name: 'Birria tacos', note: 'Their own birria package category' },
      { name: 'Tacos al pastor', note: 'Listed in taco selections' },
      { name: 'Carne asada tacos', note: 'Listed in taco selections' },
      { name: 'Barbacoa tacos', note: 'Listed in taco selections' },
      { name: 'Fish tacos', note: 'Listed in taco selections' },
      { name: 'Taquitos / tacos dorados', note: 'Rolled tacos' },
      { name: 'Chips and guacamole', note: "Site calls them 'another crowd favorite'" },
    ],
    url: 'https://www.eatingtacoscatering.com/catering',
    description:
      'Los Angeles taco catering offering taco bar and event catering options for celebrations, office events, and gatherings.'
  },
  {
    id: 'wild-love-vegan',
    name: 'Wild Love Vegan',
    categories: ['corporate', 'weddings'],
    serviceStyles: ['drop-off'],
    area: 'Los Angeles & Southern California',
    tags: ['Vegan', 'Plant-Based', 'Events'],
    dishes: [
      { name: 'Banh mi sliders', note: 'Named on their vegan catering page' },
      { name: 'Roasted Brussels sprouts and sweet potato', note: 'Holiday drop-off menu' },
      { name: 'Three-cheese and pear tarts', note: 'Holiday appetizer' },
      { name: 'Mashed potatoes and cauliflower with mushroom gravy', note: 'Holiday side' },
      { name: 'Pumpkin pie', note: 'Holiday dessert' },
      { name: 'Pecan pie cheesecake', note: 'Holiday dessert' },
    ],
    price: { amount: 130, unit: 'per person', qualifier: 'from', note: '5-course vegan holiday dinner' },
    url: 'https://www.wildlovevegan.com/vegan-catering',
    description:
      'Vegan catering service in Los Angeles and Southern California preparing plant-based menus for events, meetings, and celebrations.'
  },
  {
    id: 'chaumont-vegan',
    name: 'Chaumont Vegan',
    categories: ['corporate', 'breakfast'],
    area: 'Beverly Hills (145 S. Beverly Dr), Santa Monica & Westside',
    tags: ['Vegan', 'Pastry & Bakery', 'Office Events'],
    dishes: [
      { name: 'Vegan pepper jack pepperoni pocket', note: 'Sold by 6 pieces' },
      { name: 'Vegan pain suisse', note: 'Baked the morning of the order, 6 pieces' },
      { name: 'Vegan ham and cheese croissant', note: '6 pieces' },
      { name: 'Vegan croissant', note: '6 pieces' },
    ],
    url: 'https://chaumontvegan.com/catering',
    description:
      'Plant-based patisserie and event catering with locations in Beverly Hills and Santa Monica serving Westside and Central Los Angeles.'
  },
  {
    id: '310-catering',
    name: '310 Catering',
    categories: ['corporate', 'film'],
    area: 'South Bay, Palos Verdes, Westside & South LA',
    tags: ['Vegan', 'Special Diets', 'Corporate'],
    dishes: [
      { name: 'Miniature beef Wellington', note: 'Elegant menu appetizer, wild mushroom duxelles' },
      { name: 'Herb-crusted lamb chops', note: 'Elegant menu, rosemary glaze' },
      { name: 'Crispy pork belly', note: 'Elegant menu, maple-bourbon reduction' },
      { name: 'Duck confit spring rolls', note: 'Elegant menu, sweet chili-orange glaze' },
      { name: 'Prosciutto and fig crostini', note: 'Elegant menu, whipped mascarpone' },
      { name: 'Arancini (risotto balls)', note: 'Casual menu appetizer' },
      { name: 'Antipasto skewers', note: 'Casual menu: salami, mozzarella, olive, cherry tomato' },
      { name: 'Beef and chicken empanadas', note: 'Casual menu appetizers' },
    ],
    url: 'https://catering310.com/special-diets-catering/',
    description:
      'Los Angeles catering provider serving South Bay, Westside, and South LA with dedicated menus for vegan and special dietary guests.'
  },
  {
    id: 'touch-of-paradise',
    name: 'Touch of Paradise Catering',
    categories: ['corporate', 'film', 'tacos', 'weddings', 'breakfast'],
    serviceStyles: ['buffet', 'boxed-lunch'],
    area: 'North Hollywood & Los Angeles County (13346 Saticoy St, Unit K-13)',
    tags: ['Film & TV Sets', 'Taco Bar', 'Box Lunch', 'BBQ', 'Corporate', 'Weddings'],
    dishes: [
      { name: 'Chicken and carne asada street tacos', note: 'Taco bar menu on their film production catering page' },
      { name: 'Beans and Spanish rice', note: 'Taco bar menu' },
      { name: 'Hot roast beef sandwiches', note: 'Hot buffet lunch option' },
      { name: 'Breakfast French toast with sliced bananas and strawberries', note: 'Breakfast menu' },
      { name: 'Country potatoes with onion and bell peppers', note: 'Breakfast menu' },
      { name: 'Mini breakfast burritos', note: 'Grab-and-go breakfast menu' },
      { name: 'Vegan and vegetarian wraps', note: 'Offered in place of the meat option on lunch menus' },
      { name: 'Assorted bakery muffins and bagels with cream cheese', note: 'Morning grab-and-go menu' },
    ],
    price: {
      amount: 14.5,
      unit: 'per person',
      qualifier: 'from',
      note: 'breakfast and taco bar menus',
    },
    url: 'https://touch-of-paradise.com/',
    description:
      'Film crew, corporate and event catering from North Hollywood, publishing per-person breakfast, buffet lunch and taco bar menus for productions and offices across Los Angeles County and Orange County.'
  }
];

export const TACO_PROVIDERS: TacoProvider[] = [
  {
    id: 'fuego-tacos-catering',
    name: 'Fuego Tacos Catering',
    category: ['mobile', 'event'],
    area: 'Central LA, Hollywood & Silver Lake',
    description:
      'LA-based live taco cart caterer pairing traditional slow-cooked carnitas and carne asada with dedicated vegan hibiscus and mushroom taco options.',
    url: 'https://www.fuegotacocatering.com/',
    specialty: 'Vegan mushroom & hibiscus tacos + classic carnitas',
    tags: ['carne-asada-carnitas', 'vegan'],
    dishes: [
      { name: 'Carnitas tacos', note: 'Slow-cooked pork, listed on dinner menu' },
      { name: 'Birria tacos', note: 'Listed on dinner menu' },
      { name: 'Shrimp tacos', note: 'Listed on dinner menu' },
      { name: 'Mini quesadillas', note: '12 per order on the basic package' },
      { name: 'Guacamole and pico de gallo bowls', note: 'Included in basic package' },
      { name: 'Rice and beans', note: 'Included in basic package' },
      { name: 'Vegan tacos', note: 'Directory lists vegan mushroom and hibiscus; site lists a vegan option in the package' },
    ],
    minGuests: 25,
    startingPrice: '$22/person'
  },
  {
    id: 'taco-genius',
    name: 'Taco Genius',
    category: ['mobile', 'event'],
    serviceStyles: ['full-service'],
    area: 'Greater Los Angeles & South Bay',
    description:
      'On-site taco-man grilling and full-service event catering featuring customizable taco and quesadilla packages for backyard celebrations and office lunches.',
    url: 'https://tacogenius.com/',
    specialty: 'Live Taco-Man grill experience & quesadilla bar',
    tags: ['carne-asada-carnitas'],
    dishes: [
      { name: 'Carne asada tacos', note: 'USDA choice, grilled on site' },
      { name: 'Pollo tacos', note: 'USDA certified chicken' },
      { name: 'Al pastor tacos', note: 'USDA certified pork' },
      { name: 'Spanish fiesta rice', note: 'Included side' },
      { name: 'Beans', note: 'Included side' },
      { name: 'Quesadilla bar', note: 'Directory lists quesadillas as a package feature' },
    ],
    minGuests: 35,
    startingPrice: '$19/person'
  },
  {
    id: 'leos-tacos-truck',
    name: "Leo's Tacos Truck",
    category: ['truck', 'event'],
    area: 'Mid-City, Hollywood & Greater LA',
    description:
      'Iconic Los Angeles taco truck and private event catering famous for spit-roasted al pastor carved to order; published guest minimums apply for private bookings.',
    url: 'https://www.leostacostruck.com/catering',
    specialty: 'Famous trompo al pastor sliced with grilled pineapple',
    tags: ['al-pastor'],
    dishes: [
      { name: 'Al pastor tacos', note: "Spit-roasted trompo, carved to order - the truck's defining item" },
      { name: 'Sopes', note: 'Listed on their menu page' },
      { name: 'Huaraches', note: 'Listed on their menu page' },
    ],
    minGuests: 50,
    startingPrice: '$25/person'
  },
  {
    id: 'tacos-mexla',
    name: 'Tacos MexLA',
    category: ['mobile', 'event', 'dropoff'],
    serviceStyles: ['drop-off', 'buffet'],
    area: 'Downtown LA, East LA & San Gabriel Valley',
    description:
      'On-site taco cart catering, staffed buffet service, and drop-off delivery featuring slow-braised birria, suadero, and grilled nopales.',
    url: 'https://tacosmexla.com/',
    specialty: 'Suadero, Birria with consome, and grilled nopales',
    tags: ['birria', 'vegan'],
    minGuests: 30,
    startingPrice: '$21/person'
  },
  {
    id: 'acasa-food-truck',
    name: 'Acasa Food Truck',
    category: ['truck', 'event'],
    serviceStyles: ['full-service'],
    area: 'Encino, Sherman Oaks & San Fernando Valley',
    description:
      'Full-service Mexican taco truck catering out of Encino for weddings, milestone birthdays, studio shoots, and corporate events across the San Fernando Valley.',
    url: 'https://acasatruck.com/',
    specialty: 'Full taco truck setup with gourmet burritos and mulitas',
    tags: ['carne-asada-carnitas', 'gourmet-fusion'],
    minGuests: 40,
    startingPrice: '$24/person'
  },
  {
    id: 'tacos-tamix',
    name: 'Tacos Tamix',
    category: ['truck', 'event'],
    area: 'Downtown LA, Westlake & Greater LA',
    description:
      'Los Angeles taco truck catering team specializing in rotisserie trompo al pastor, carne asada, and traditional street-style garnishes for private events.',
    url: 'https://www.tacostamix.com/catering',
    specialty: 'Rotisserie trompo pastor and authentic street sides',
    tags: ['al-pastor', 'carne-asada-carnitas'],
    dishes: [
      { name: 'Al pastor tacos', note: 'Core item; trompo-style taqueria' },
      { name: 'Tacos de tripa and lengua', note: 'Offal options listed with their own pricing' },
      { name: 'Alambres', note: 'Griddled meat and pepper plate, with a two-meat version' },
      { name: 'Mulitas and gringas', note: 'Listed menu items' },
      { name: 'Huaraches', note: 'Listed menu item' },
      { name: 'Torta de tasajo', note: 'Cured beef torta' },
      { name: 'Champurrado', note: 'Drink' },
    ],
    price: { amount: 2.50, unit: 'per taco', qualifier: 'from' },
    minGuests: 45,
    startingPrice: '$22/person'
  },
  {
    id: 'taco-maco-catering',
    name: 'Taco Maco Catering',
    category: ['mobile', 'event'],
    area: 'San Fernando Valley, Burbank & Glendale',
    description:
      'On-site grilled taco cart catering across Burbank, Glendale, and the Valley highlighting freshly pressed heirloom corn tortillas and house salsas.',
    url: 'https://www.tacomacocatering.com/',
    specialty: 'Freshly pressed heirloom corn tortillas on-site',
    tags: ['carne-asada-carnitas'],
    minGuests: 30,
    startingPrice: '$23/person'
  },
  {
    id: 'the-original-taco-man',
    name: 'The Original Taco-Man',
    category: ['mobile', 'event'],
    area: 'Los Angeles County & Gateway Cities',
    description:
      'Established mobile taco bar catering serving family fiestas, school events, and company luncheons across Los Angeles County for over two decades.',
    url: 'https://taco-man.com/',
    specialty: 'Over 20 years serving LA backyard fiestas & corporate luncheons',
    tags: ['carne-asada-carnitas'],
    dishes: [
      { name: "Taco-Man's famous red and green salsas", note: "Named on the site as 'famous'; included with every order" },
      { name: 'On-site grilled tacos', note: 'Flour, corn or wheat tortillas; lettuce, onion, cilantro, cheese, lime' },
      { name: 'Churros', note: 'Dessert menu' },
      { name: 'Flan', note: 'Dessert menu' },
      { name: 'Cheesecake', note: 'Dessert menu' },
      { name: 'Brownie and cookie platters', note: 'Dessert menu' },
    ],
    minGuests: 40,
    startingPrice: '$18/person'
  },
  {
    id: 'pink-taquiza',
    name: 'Pink Taquiza',
    category: ['mobile', 'event'],
    area: 'West Hollywood, Beverly Hills & Central LA',
    description:
      'Signature pink mobile taco cart catering designed for weddings, bridal showers, and brand activations with handcrafted salsas and fresh-grilled fillings.',
    url: 'http://www.pinktaquiza.com/',
    specialty: 'Aesthetic pink cart presentation with artisanal salsas',
    tags: ['gourmet-fusion'],
    dishes: [
      { name: 'Carne asada tacos', note: 'Standard package protein' },
      { name: 'Pollo asado tacos', note: 'Grilled chicken, standard package' },
      { name: 'Al pastor tacos', note: 'Standard package protein' },
      { name: 'Doble-wrapped corn tortillas', note: 'Included with all packages' },
      { name: 'Jalapeno salsa and roasted tomato salsa with chile de arbol', note: 'Included accompaniments' },
      { name: 'Rice and beans', note: 'Included with all packages' },
    ],
    minGuests: 30,
    startingPrice: '$25/person'
  },
  {
    id: 'adens-taco-catering',
    name: "Aden's Taco Catering",
    category: ['mobile', 'event', 'dropoff'],
    serviceStyles: ['drop-off'],
    area: 'Los Angeles County & South Bay',
    description:
      'Customizable on-site taco bar and drop-off packages offering multi-protein selections, classic sides, and optional churro dessert stations.',
    url: 'https://www.adenstacocatering.com/',
    specialty: 'Custom 3-meat and 4-meat packages with churro station',
    tags: ['carne-asada-carnitas'],
    dishes: [
      { name: 'Asada (steak) tacos', note: 'Listed meat option' },
      { name: 'Pollo (chicken) tacos', note: 'Listed meat option' },
      { name: 'Al pastor / Hawaiian pork', note: 'Listed meat option' },
      { name: 'Chorizo', note: 'Listed meat option' },
      { name: 'Chicken or steak fajitas', note: 'Add-on' },
      { name: 'Grilled veggies', note: 'Listed meat-free option' },
      { name: 'Rice and beans', note: 'Included free with all taco packages' },
    ],
    minGuests: 30,
    startingPrice: '$20/person'
  },
  {
    id: 'soho-taco',
    name: 'SOHO TACO',
    category: ['mobile', 'event'],
    area: 'Greater LA, South Bay & Coastal Venues',
    description:
      'Gourmet mobile taco bar catering featuring hand-pressed tortillas, prime grilled meats, seafood options, and vibrant scratch-made salsas for upscale events.',
    url: 'http://www.sohotaco.com/',
    specialty: 'Handmade corn tortillas & gourmet salsas',
    tags: ['gourmet-fusion', 'seafood-baja'],
    dishes: [
      { name: 'Taco cart tacos', note: 'Core product; specific fillings not published in readable text' },
      { name: 'Tamales', note: 'Separate SOHO TAMAL line' },
    ],
    minGuests: 30,
    startingPrice: '$21/person'
  },
  {
    id: 'tacos-zapata',
    name: 'Tacos Zapata',
    category: ['mobile', 'event'],
    area: 'Pasadena, Highland Park & East LA',
    description:
      'Mobile live-grill taco cart catering serving Pasadena and Northeast LA with traditional marinated meats, fresh toppings, and full setup and cleanup.',
    url: 'https://tacoszapata.com/',
    specialty: 'Live grill taco cart & traditional meat marinades',
    tags: ['carne-asada-carnitas', 'al-pastor'],
    dishes: [
      { name: 'Asada (grilled tender steak)', note: 'Meat entree' },
      { name: 'Grilled marinated chicken', note: 'Meat entree' },
      { name: 'Shredded chicken with veggies', note: 'Meat entree' },
      { name: 'Chicken rolled taquitos', note: 'Meat entree' },
      { name: 'Portobello mushroom fajitas', note: 'Vegetarian entree' },
      { name: 'Potato veggie tacos', note: 'Vegetarian entree' },
      { name: 'Mango and pineapple salsas', note: 'House salsas' },
      { name: 'Salsa de aguacate', note: 'Avocado salsa' },
    ],
    minGuests: 25,
    startingPrice: '$20/person'
  },
];

/**
 * The taco providers, as directory records.
 *
 * The taco page keeps the richer TacoProvider shape because it shows dishes and
 * guest minimums, but every one of them is a caterer in Los Angeles and belongs
 * in the directory too. Deriving the records here rather than keeping a second
 * hand-written list is what stops the two pages drifting apart: a provider added
 * to TACO_PROVIDERS appears in the directory at the same slug its links use.
 */
const toCompany = (provider: TacoProvider): CateringCompany => ({
  id: provider.id,
  name: provider.name,
  categories: ['tacos'],
  area: provider.area,
  tags: provider.tags ?? [],
  url: provider.url,
  description: provider.description,
  dishes: provider.dishes,
  price: provider.price,
  tacoSpecialist: true,
  serviceStyles: provider.serviceStyles,
});

/** Every caterer on the site: the directory companies plus the taco specialists. */
export const ALL_COMPANIES: CateringCompany[] = [
  ...CATERING_COMPANIES,
  ...TACO_PROVIDERS.map(toCompany),
];
