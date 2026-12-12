const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// Dynamic CORS for deployment
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://localhost:3004'];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else if (process.env.NODE_ENV === 'production') {
      // In production, allow all if not explicitly configured
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());

// Menu templates for different cuisines
const menuTemplates = {
  Italian: {
    starters: [
      { name: "Bruschetta", description: "Grilled bread topped with fresh tomatoes, basil, garlic, and olive oil.", price: 8.50 },
      { name: "Caprese Salad", description: "Fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze.", price: 9.95 },
      { name: "Antipasto Platter", description: "Cured meats, cheeses, olives, and marinated vegetables.", price: 14.50 }
    ],
    mainCourse: [
      { name: "Spaghetti Carbonara", description: "Traditional pasta with eggs, cheese, pancetta, and black pepper.", price: 18.95 },
      { name: "Margherita Pizza", description: "Wood-fired pizza with San Marzano tomatoes, mozzarella, and basil.", price: 16.95 },
      { name: "Osso Buco", description: "Braised veal shanks in rich vegetable broth with gremolata.", price: 24.95 }
    ],
    desserts: [
      { name: "Tiramisu", description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone.", price: 7.50 },
      { name: "Panna Cotta", description: "Silky vanilla cream with fresh berry compote.", price: 6.95 }
    ],
    drinks: [
      { name: "Chianti", description: "Medium-bodied red wine from Tuscany.", price: 8.00 },
      { name: "Espresso", description: "Traditional Italian espresso, strong and aromatic.", price: 2.75 },
      { name: "Limoncello", description: "Traditional lemon liqueur from Amalfi Coast.", price: 5.00 }
    ]
  },
  Mexican: {
    starters: [
      { name: "Guacamole", description: "Fresh mashed avocados with lime, cilantro, and onions.", price: 7.50 },
      { name: "Chicken Quesadilla", description: "Grilled flour tortilla with seasoned chicken and cheese.", price: 9.95 },
      { name: "Nachos", description: "Tortilla chips with melted cheese, jalapeños, and salsa.", price: 8.95 }
    ],
    mainCourse: [
      { name: "Carne Asada", description: "Grilled marinated flank steak served with warm tortillas.", price: 19.95 },
      { name: "Chicken Enchiladas", description: "Rolled tortillas filled with chicken, smothered in red sauce.", price: 16.95 },
      { name: "Fish Tacos", description: "Fresh grilled fish with cabbage slaw and lime.", price: 17.95 }
    ],
    desserts: [
      { name: "Churros", description: "Cinnamon-sugar coated fried dough with chocolate dipping sauce.", price: 6.50 },
      { name: "Tres Leches Cake", description: "Moist sponge cake soaked in three milks with whipped cream.", price: 7.95 }
    ],
    drinks: [
      { name: "Margarita", description: "Classic tequila cocktail with lime and salt rim.", price: 9.50 },
      { name: "Horchata", description: "Traditional Mexican rice drink with cinnamon.", price: 4.50 },
      { name: "Michelada", description: "Beer cocktail with lime juice, hot sauce, and clamato.", price: 7.50 }
    ]
  },
  Japanese: {
    starters: [
      { name: "Edamame", description: "Steamed young soybeans sprinkled with sea salt.", price: 6.50 },
      { name: "Gyoza", description: "Pan-fried dumplings filled with pork and vegetables.", price: 9.95 },
      { name: "Miso Soup", description: "Traditional soup with tofu, seaweed, and fermented soybean paste.", price: 5.95 }
    ],
    mainCourse: [
      { name: "Sushi Platter", description: "Assorted nigiri and maki rolls with fresh fish.", price: 29.95 },
      { name: "Yakitori", description: "Grilled chicken skewers with tare sauce.", price: 18.95 },
      { name: "Ramen", description: "Steaming hot noodles in rich broth with toppings.", price: 14.95 }
    ],
    desserts: [
      { name: "Mochi Ice Cream", description: "Japanese ice cream wrapped in soft mochi dough.", price: 6.95 },
      { name: "Green Tea Ice Cream", description: "Traditional matcha-flavored ice cream.", price: 5.95 }
    ],
    drinks: [
      { name: "Green Tea", description: "Premium Japanese sencha tea, served hot or iced.", price: 4.00 },
      { name: "Sake", description: "Traditional Japanese rice wine.", price: 8.00 },
      { name: "Ramune", description: "Classic Japanese soda with marble closure.", price: 3.50 }
    ]
  },
  American: {
    starters: [
      { name: "Buffalo Wings", description: "Crispy chicken wings tossed in spicy buffalo sauce with blue cheese.", price: 12.95 },
      { name: "Caesar Salad", description: "Romaine lettuce with traditional Caesar dressing and parmesan.", price: 9.95 },
      { name: "Onion Rings", description: "Crispy beer-battered onion rings with dipping sauce.", price: 8.95 }
    ],
    mainCourse: [
      { name: "Grilled Salmon", description: "Atlantic salmon grilled to perfection with herb butter.", price: 22.95 },
      { name: "Burger Deluxe", description: "Juicy beef patty with cheese, bacon, lettuce, tomato, and aioli.", price: 16.95 },
      { name: "Steak Frites", description: "12oz ribeye steak with crispy fries and herb butter.", price: 26.95 }
    ],
    desserts: [
      { name: "New York Cheesecake", description: "Creamy classic cheesecake with graham cracker crust.", price: 7.50 },
      { name: "Apple Pie", description: "Warm apple pie with cinnamon ice cream.", price: 6.95 }
    ],
    drinks: [
      { name: "Craft Beer", description: "Rotating selection of local craft beers.", price: 7.00 },
      { name: "Classic Cocktail", description: "Choose your favorite classic cocktail.", price: 10.00 },
      { name: "Iced Tea", description: "Freshly brewed black or green tea with lemon.", price: 3.50 }
    ]
  },
  Mediterranean: {
    starters: [
      { name: "Hummus", description: "Classic chickpea dip with olive oil, paprika, and warm pita.", price: 7.95 },
      { name: "Falafel", description: "Crispy deep-fried chickpea patties with tahini sauce.", price: 8.95 },
      { name: "Greek Salad", description: "Cucumber, tomatoes, feta, olives, and oregano with olive oil.", price: 9.95 }
    ],
    mainCourse: [
      { name: "Moussaka", description: "Layers of potatoes, minced meat, and béchamel sauce.", price: 18.95 },
      { name: "Gyro", description: "Grilled meat wrapped in warm pita with tomatoes and tzatziki.", price: 14.95 },
      { name: "Lamb Rogan Josh", description: "Slow-cooked lamb in aromatic spiced tomato gravy.", price: 21.95 }
    ],
    desserts: [
      { name: "Baklava", description: "Phyllo pastry with nuts and honey syrup.", price: 6.95 },
      { name: "Galaktoboureko", description: "Sweet custard-filled phyllo with lemon syrup.", price: 7.95 }
    ],
    drinks: [
      { name: "Ouzo", description: "Traditional Greek anise-flavored spirit.", price: 7.00 },
      { name: "Agnolotti", description: "Tuscan red wine with berry notes.", price: 9.00 },
      { name: "Mint Tea", description: "Fresh mint infused herbal tea.", price: 4.00 }
    ]
  }
};

// GET /api/menu-templates - Get available menu templates
app.get('/api/menu-templates', (req, res) => {
  const cuisines = Object.keys(menuTemplates);
  res.json(cuisines);
});

// POST /api/generate-menu - Generate menu based on restaurant info
app.post('/api/generate-menu', (req, res) => {
  try {
    const { restaurantName, cuisine, categories } = req.body;

    if (!restaurantName || !cuisine) {
      return res.status(400).json({ error: 'Restaurant name and cuisine are required' });
    }

    const template = menuTemplates[cuisine];
    if (!template) {
      return res.status(400).json({ error: 'Invalid cuisine type' });
    }

    // Build menu based on selected categories
    const menu = {
      restaurantName,
      cuisine,
      sections: [],
      generatedAt: new Date().toISOString()
    };

    if (categories.includes('starters') || categories.includes('all')) {
      menu.sections.push({
        title: 'Starters & Appetizers',
        items: template.starters
      });
    }

    if (categories.includes('mainCourse') || categories.includes('all')) {
      menu.sections.push({
        title: 'Main Course',
        items: template.mainCourse
      });
    }

    if (categories.includes('desserts') || categories.includes('all')) {
      menu.sections.push({
        title: 'Desserts',
        items: template.desserts
      });
    }

    if (categories.includes('drinks') || categories.includes('all')) {
      menu.sections.push({
        title: 'Drinks',
        items: template.drinks
      });
    }

    res.json(menu);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate menu' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Menu Generator API is running successfully' });
});

app.listen(PORT, () => {
  console.log(`Menu Generator backend server running on port ${PORT}`);
});