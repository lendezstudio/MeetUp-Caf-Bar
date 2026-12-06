/* MeetUp Café & Bar menu.
   Source: MeetUp's own menu PDF (bit.ly/MenuMeetUp). Prices in PHP, VAT inclusive, plus a 10% service charge.
   Flags: s = house specialty, v = vegetarian, h = spicy.
   Bar drinks come from MeetUp's Facebook posts; the PDF lists no prices for them. */
window.MU_MENU = [
  { id: 'breakfast', title: 'Breakfast', group: 'cafe', note: 'Served 8:30 – 11:00 AM only. Filipino breakfasts come with garlic-basil rice, spiced vinegar and caramelised plantain.',
    sections: [
      { title: 'Filipino Breakfast', items: [
        ['Marinated Beef (Tapa) & Eggs', 360, 'Thin-sliced beef, marinated and pan-fried until caramelised and tender.', 's'],
        ['Longganisa & Eggs', 335, 'Sweet, garlicky Filipino-style pork sausages.'],
        ['Tocino & Eggs', 335, 'Sweet-savoury cured pork, thinly sliced.'],
        ['Lamayo & Eggs', 260, 'Rabbitfish marinated in spiced vinegar, pan-fried golden.'],
        ['Tortang Talong', 235, 'Grilled eggplant omelette with pico de gallo.', 'v'] ] },
      { title: 'American Breakfast', items: [
        ['Pesto Omelette', 270, 'Fluffy eggs and house-made pesto, served with toast.', 's'],
        ['Waffle & Bacon', 335, 'The sweet-and-salty classic.'],
        ['Classic French Toast', 245, 'Thick custard-soaked bread, powdered sugar, warm syrup.', 'v'],
        ['Corned Beef Hash', 335, 'Slow-cooked corned beef, crispy potatoes, two eggs, fresh toast.'] ] } ] },

  { id: 'coffee', title: 'Coffee & Drinks', group: 'cafe', note: 'Handcrafted espresso, hot or iced. Add a shot of espresso to any ice-blended drink for ₱20, or a flavoured syrup to any tea for ₱20.',
    sections: [
      { title: 'Handcrafted Espresso', items: [
        ['Café Americano', 130], ['Café Latte', 170], ['Cappuccino', 160],
        ['Spanish Latte', 195, null, 's'], ['Café Mocha', 170], ['Salted Caramel', 190],
        ['Caramel Macchiato', 180], ['Hazelnut', 190], ['Dark Choco', 180, 'No coffee.'],
        ['Campfire (Vanilla)', 210, 'No coffee.', 's'] ] },
      { title: 'Ice Blended', items: [
        ['Mocha Crumble', 180], ['Pistachio Matcha', 190], ['Campfire (Vanilla)', 190, null, 's'],
        ['Double Chocolate Chips', 180], ['Very Berry', 180, 'Strawberry, cranberry and blueberry.'] ] },
      { title: 'Smoothies', note: 'Made from real fruit.', items: [
        ['Mango', 180], ['Banana', 160], ['Mango Banana', 170],
        ["Taggy's Fave", 250, 'Mixed berries, banana and yoghurt.', 's'] ] },
      { title: 'Tea', items: [ ['Green Tea', 80], ['Earl Grey', 80], ['Chamomile', 80] ] },
      { title: 'Others', items: [
        ['Iced Tea (glass)', 60], ['Iced Tea (pitcher)', 120], ['Local Soda', 75, 'Coke, Sprite, Royal.'],
        ['Fruit Juice in Can', 75, 'Pineapple or orange.'], ['Sola Iced Tea', 90], ['Perrier', 130] ] } ] },

  { id: 'appetizers', title: 'Appetizers', group: 'kitchen', sections: [ { items: [
    ['Beef Nachos', 395, 'A mountain of chips, melted cheddar and zesty pico de gallo.', 's'],
    ['Pork Belly Sisig', 475, 'Tangy, savoury pork on a sizzling plate, topped with egg.', 's'],
    ['Cheesy Bacon Fries', 335, 'Golden fries, house sauce, crispy bacon bits.'],
    ['Fish & Chips', 425, 'Light beer batter, crisp outside and soft inside.', 's'],
    ['Baked Mussels', 370, 'Seasoned and baked until savoury and briny.', 's'],
    ['Lechon Kawali', 625, 'Crispy deep-fried pork belly with dipping sauce.'],
    ['Lengua Rolls', 375, 'Slow-cooked beef tongue in a crisp golden shell.'],
    ['Onion Rings', 320, 'Fresh onions in a flavourful batter, zesty dip.', 's'],
    ['Crispy Calamari', 375, 'Herbed and crisp, with pomodoro and tartar sauce.', 's'],
    ['Sizzling Squid Ala Pobre', 555, 'Grilled squid in garlic butter on a sizzling plate.', 'h'],
    ['Fish Salpicao', 425, 'Fish cubes sautéed in garlic and olive oil, served sizzling.'],
    ['Buffalo Wings', 425, 'Cayenne and hot sauce, for heat lovers.', 'h'],
    ['Gambas', 375, 'Shrimp in garlic, olive oil and chilli.', 'h'] ] } ] },

  { id: 'flatbread', title: 'Flat Bread', group: 'kitchen', sections: [ { items: [
    ['Three Cheese', 530, 'Pesto and aromatic basil.', 'sv'],
    ['Truffle Mushroom', 575, 'Earthy mushrooms with the luxury of truffle.', 'v'],
    ['Meat Lovers', 540, 'A hearty pile of savoury meats.'] ] } ] },

  { id: 'salad-soup-pasta', title: 'Salad, Soup & Pasta', group: 'kitchen', sections: [
    { title: 'Salad', items: [
      ['Classic Caesar Salad', 430, 'Romaine, croutons, chicken and parmesan.', 's'],
      ['Garden Salad', 370, 'Fresh greens in a sweet-tangy dressing.', 'v'] ] },
    { title: 'Soup', items: [
      ['Mushroom Medley', 275, 'Shiitake, straw and button mushrooms in a bread bowl.', 'v'],
      ['Ocean Chowder', 285, 'Creamy and full of seafood.', 's'] ] },
    { title: 'Pasta', items: [
      ['Grilled Chicken Alfredo', 545, 'Grilled chicken, velvety alfredo, garlic bread.', 's'],
      ['Al Pesto', 395, 'House-made pesto, served with garlic bread.', 'v'],
      ['Classic Carbonara', 425, 'Egg, parmesan and crispy bacon.'],
      ['Mediterranean Seafood Pasta', 435, 'Shrimp, calamari and mussels in rich tomato sauce.', 's'],
      ['Shrimp Aglio Olio', 395, 'Garlic, olive oil and a sprinkle of chilli flakes.'] ] } ] },

  { id: 'sandwiches', title: 'Sandwiches & Burgers', group: 'kitchen', sections: [
    { items: [
      ['Classic Cheese Burger', 425, 'Juicy beef patty on a toasted bun, with crispy fries.'],
      ['Bacon & Mushroom Melt', 475, 'Smoky bacon, earthy mushrooms and rich cheese, with fries.', 's'],
      ['Spicy Chicken Fillet', 385, 'Spiced crispy chicken, cheddar and lettuce, with fries.', 'sh'],
      ['Monte Cristo', 475, 'Ham, chicken and cheese between slices of French toast.', 's'],
      ['Tuna Melt Panini', 345, 'Tuna, celery, onion and melted cheddar.'],
      ['Ham & Cheese Panini', 365, 'The comforting classic.'] ] },
    { title: 'Sides', items: [
      ['French Fries', 165], ['Bacon Strips', 84], ['Berries', 65], ['Cup of Rice', 55], ['Platter of Rice', 125] ] } ] },

  { id: 'rice-meals', title: 'Rice Meals', group: 'kitchen', sections: [ { items: [
    ['Signature Lechon Belly', 645, 'Slow-cooked then fried pork belly, crisp outside and juicy inside.', 's'],
    ['Stuffed Squid', 535, 'Tender squid with a savoury stuffing, grilled.', 's'],
    ['Peri Peri Chicken', 465, 'Grilled or roasted, with peri-peri sauce.', 'h'],
    ['Grilled Fish Steak', 465, 'Fresh Palawan fish, cucumber and salsa.'],
    ['Savoury Fried Chicken', 465, 'Crispy and seasoned, with fresh greens.'] ] } ] },

  { id: 'mains', title: 'Mains to Share', group: 'kitchen', sections: [ { items: [
    ['Signature Lechon Belly', '645 / 1,165', 'For 2–3 / for the family. Served with bagoong rice.', 's'],
    ['Signature Back Ribs', '635 / 1,150', 'For 2–3 / for the family. Slow-cooked with a dry rub, fall-off-the-bone.', 's'],
    ['Kare-kare', 825, 'Pork knuckle or ox tail in rich peanut sauce, with bagoong.', 's'],
    ['Sizzling Pork Ribs Sinigang', 715, 'Sinigang sourness meets crisp pork ribs on a sizzling plate.'],
    ['Classic Beef Bulalo', 585, 'Rich bone-marrow broth, tender beef, hearty vegetables.', 's'],
    ['Three Cheese Bangus', 465, 'Milkfish under parmesan, mozzarella and cheddar.'] ] } ] },

  { id: 'bar', title: 'The Bar', group: 'bar', note: 'Drinks from MeetUp\'s own posts. The printed menu lists no bar prices, so ask your server for tonight\'s list, happy-hour deals and the seasonal bottomless and bucket promos.',
    sections: [
      { title: 'Cocktails', items: [
        ['Palawan Sling', null, 'The house signature. Only at MeetUp.', 's'],
        ['Classic Margarita', null, 'Salt rim, fresh lime.'],
        ['Frozen Margarita', null, 'Blended and ice-cold.'],
        ['Mojito', null, 'Mint, lime and soda.'],
        ['Coffee Buzz Martini', null, 'Espresso and spirits, after-dinner style.'] ] },
      { title: 'Beer, Wine & Spirits', items: [
        ['Beer', null, 'Local favourites by the bottle, with bucket deals on promo nights.'],
        ['Wine', null, 'Red and white by the glass or bottle.'],
        ['Spirits', null, 'Ask for tonight\'s selection.'] ] },
      { title: 'Bar Bites', note: 'From the kitchen, built for sharing.', items: [
        ['Cheesy Bacon Fries', 335], ['Buffalo Wings', 425, null, 'h'], ['Crispy Calamari', 375, null, 's'],
        ['Gambas', 375, null, 'h'], ['Onion Rings', 320, null, 's'], ['Beef Nachos', 395, null, 's'],
        ['Pork Belly Sisig', 475, null, 's'], ['Lechon Kawali', 625] ] } ] }
];
