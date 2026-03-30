import { motion } from "motion/react";
import { 
  ChefHat, 
  Clock, 
  MapPin, 
  Phone, 
  Utensils, 
  ArrowRight, 
  CheckCircle2, 
  Award,
  Truck,
  Navigation,
  ExternalLink
} from "lucide-react";

const menuHighlights = [
  {
    category: "Everyday Specials",
    items: [
      { name: "Samosa", description: "Crispy pastry filled with spiced potatoes and peas.", price: "$2.99" },
      { name: "Samosa Channa", description: "Samosa served with spiced chickpeas.", price: "$12.99" },
      { name: "Samosa Chat", description: "Crushed samosa with chickpeas, yogurt, and chutneys.", price: "$12.99", tag: "Popular" },
      { name: "Channa Bhature", description: "Spiced chickpeas served with fluffy fried bread.", price: "$12.99" },
      { name: "Bombay Bhelpuri", description: "Puffed rice, vegetables and a tangy tamarind sauce.", price: "$12.99" },
      { name: "Dahi Balla", description: "Lentil dumplings in sweet yogurt and chutneys.", price: "$12.99" },
      { name: "Chat Papdi", description: "Crispy wafers with potatoes, chickpeas, yogurt and chutneys.", price: "$12.99" },
      { name: "Allo Tikki", description: "Potato patties served with chickpeas and chutneys.", price: "$12.99" },
      { name: "Pani Puri", description: "Crispy hollow balls filled with spiced water and potatoes.", price: "$12.99" }
    ]
  },
  {
    category: "Special Thalis",
    items: [
      { name: "Special Thali 1 (Aloo Paratha)", description: "2 aloo Paratha served with Raita, Pickle and Butter.", price: "$13.99" },
      { name: "Special Thali 1 (Paneer Paratha)", description: "2 Paneer Paratha served with Raita, Pickle and Butter.", price: "$14.50" },
      { name: "Special Thali 1 (Masala Kulcha)", description: "2 Masala Kulcha served with Raita, Pickle and Butter.", price: "$14.50" },
      { name: "Veg Thali", description: "Choice of 2 Veg curries, Rice, 1 Naan.", price: "$19.50" },
      { name: "Non-Veg Thali", description: "Choice of Butter Chicken/Lamb Curry/Chicken Curry/Lamb Madras/Goat Curry/Goat Masala, Rice, 1 Naan.", price: "$20.50" },
      { name: "Special Keema Naan Thali", description: "Plain flour bread stuffed with spicy mince, served with Saag Missi Roti or Amritsari Kulcha.", price: "$15.99" }
    ]
  },
  {
    category: "Entree",
    items: [
      { name: "Vegetable Samosa (1 Piece)", description: "Crispy pastry filled with spiced potatoes and peas.", price: "$2.99" },
      { name: "Mixed Vegetable Pakora (4 pieces)", description: "Assorted vegetable fritters in chickpea batter.", price: "$9.99" },
      { name: "Chana Bhathuray (2 pieces)", description: "Spiced chickpeas served with fluffy fried bread (Eat-in).", price: "$12.99" },
      { name: "Kathi Rolls", description: "Delicious rolls with a variety of fillings.", price: "$10.90" },
      { name: "Tandoori Chicken", description: "Chicken marinated in yogurt and spices, roasted in tandoor.", price: "Half $15.50 / Full $22.00" },
      { name: "Chicken Tikka (4 pieces)", description: "Boneless chicken marinated and grilled.", price: "$9.99" },
      { name: "Seekh Kebab (2 pieces)", description: "Minced meat skewers with aromatic spices.", price: "$11.50" },
      { name: "Tandoori Mix (8 pieces)", description: "A selection of our best tandoori items.", price: "$20.99" }
    ]
  },
  {
    category: "Chicken Cuisine",
    items: [
      { name: "Chicken Curry", description: "Traditional home-style chicken curry.", price: "$14.99" },
      { name: "Chicken Madras", description: "Chicken cooked with coconut and curry leaves.", price: "$14.99" },
      { name: "Chicken Vindaloo", description: "Chicken cooked in a hot and tangy vindaloo sauce.", price: "$14.99" },
      { name: "Butter Chicken", description: "Tender chicken in a rich, creamy tomato gravy.", price: "$15.50", tag: "Must-Try" },
      { name: "Chicken Tikka Masala", description: "Grilled chicken in a spiced onion and tomato sauce.", price: "$15.50" },
      { name: "Chicken Korma", description: "Chicken cooked in a mild, creamy cashew nut sauce.", price: "$15.50" },
      { name: "Chicken Kashmiri", description: "Chicken cooked with dry fruits, nuts and creamy sauce.", price: "$14.99" },
      { name: "Chicken Tawa", description: "Chicken cooked on a flat griddle with spices.", price: "$15.50" },
      { name: "Kadai Chicken", description: "Chicken cooked with bell peppers and onions in a wok.", price: "$15.50" },
      { name: "Chicken Jhalpherazie", description: "Chicken cooked with bell peppers and onions.", price: "$15.50" }
    ]
  },
  {
    category: "Lamb Cuisine",
    items: [
      { name: "Lamb Curry", description: "Tender lamb pieces cooked with onions, tomatoes, herbs and spices.", price: "$14.99" },
      { name: "Lamb Rogan Josh", description: "Classic Kashmiri lamb curry with aromatic spices.", price: "$14.99" },
      { name: "Lamb Korma", description: "Lamb cooked in a mild, creamy cashew nut sauce.", price: "$14.99" },
      { name: "Lamb Tawa", description: "Lamb cooked on a flat griddle with spices.", price: "$15.50" },
      { name: "Lamb Madras", description: "Lamb cooked with coconut and curry leaves.", price: "$14.99" },
      { name: "Lamb Saag", description: "Lamb cooked with fresh spinach puree.", price: "$15.50" },
      { name: "Lamb Vindaloo", description: "Lamb cooked in a hot and tangy vindaloo sauce.", price: "$14.99" },
      { name: "Bhunna Gosht", description: "Lamb cooked with fried onion, tomatoes, coriander and dry gravy.", price: "$15.99" }
    ]
  },
  {
    category: "Goat Cuisine",
    items: [
      { name: "Goat Curry", description: "Tender goat meat cooked in traditional spices.", price: "$15.50", tag: "Chef's Special" },
      { name: "Goat Masala", description: "Goat cooked with thick onion and tomato gravy.", price: "$15.50" },
      { name: "Goat Vindaloo", description: "Goat cooked in a hot and tangy vindaloo sauce.", price: "$15.99" },
      { name: "Goat Spinach", description: "Goat cooked with fresh spinach and spices.", price: "$15.99" }
    ]
  },
  {
    category: "Vegetable Cuisine",
    items: [
      { name: "Aloo Palak", description: "Potatoes cooked with spinach.", price: "$13.99" },
      { name: "Malai Kofta", description: "Vegetable dumplings in a creamy nut sauce.", price: "$13.99" },
      { name: "Navratan Korma", description: "Assorted vegetables in a creamy nut sauce.", price: "$13.99" },
      { name: "Dal Makhani", description: "Slow-cooked black lentils with cream and butter.", price: "$13.99" },
      { name: "Shabnam Curry", description: "Mushroom, green peas and cheese cooked with tomato, cream and spices.", price: "$14.50" },
      { name: "Aloo Gobbi", description: "Potatoes and cauliflower cooked with ginger and spices.", price: "$14.50" },
      { name: "Aloo Mattar", description: "Potatoes and green peas cooked with spices.", price: "$14.50" },
      { name: "Mattar Paneer", description: "Peas and cottage cheese cooked in a mild creamy gravy.", price: "$14.50" },
      { name: "Palak Paneer", description: "Cottage cheese in a fresh spinach gravy.", price: "$15.50" },
      { name: "Paneer Makhani", description: "Cottage cheese in a rich tomato and cream sauce.", price: "$14.99" },
      { name: "Paneer Bhartha", description: "Cottage cheese cooked in a rich creamy sauce.", price: "$14.99" },
      { name: "Mix Vegetable Curry", description: "Assorted vegetables cooked in a spiced gravy.", price: "$14.99" },
      { name: "Vegetable Vindaloo", description: "Vegetables cooked in a hot and tangy vindaloo sauce.", price: "$14.99" },
      { name: "Shahi Paneer", description: "Cottage cheese cooked with almonds and cashew nuts in creamy butter sauce.", price: "$14.99" },
      { name: "Paneer Jhalpherazie", description: "Cottage cheese cooked with bell peppers and onions.", price: "$14.99" },
      { name: "Kadai Paneer", description: "Cottage cheese cooked with bell peppers and onions in a wok.", price: "$14.50" },
      { name: "Eggplant Curry", description: "Eggplants cooked in onion and tomato gravy with garlic, ginger and potatoes.", price: "$14.50" },
      { name: "Potato Capsicum", description: "Potatoes and bell peppers cooked with spices.", price: "$13.99" },
      { name: "Channa Masala", description: "Chickpeas cooked in a tangy onion and tomato gravy.", price: "$13.50" },
      { name: "Baigan Bhartha", description: "Eggplant cooked with green peas, onion and tomatoes.", price: "$14.50" },
      { name: "Kadhi Pakora", description: "Vegetable fritters in a yogurt and chickpea flour sauce.", price: "$13.50" },
      { name: "Paneer Tawa", description: "Cottage cheese cooked on a flat griddle with spices.", price: "$15.50" },
      { name: "Yellow Dhal Tadka", description: "Yellow lentils tempered with cumin seeds and red chillies.", price: "$12.99" },
      { name: "Paneer Butter Masala", description: "Cottage cheese in a rich tomato and cream sauce.", price: "$15.50" },
      { name: "Saag", description: "Fresh mustard leaves cooked in Indian style tadka.", price: "$15.50" }
    ]
  },
  {
    category: "Rice and Biryani",
    items: [
      { name: "Saffron Rice", description: "Basmati rice flavored with saffron.", price: "$5.50" },
      { name: "Jeera Rice", description: "Rice cooked with cumin seeds.", price: "$6.50" },
      { name: "Mattar Pulao", description: "Rice cooked with green peas and mild spices.", price: "$8.99" },
      { name: "Kashmiri Pulao", description: "Rice delicately cooked with various nuts.", price: "$8.99" },
      { name: "Vegetable Pulao", description: "Rice cooked with mixed vegetables.", price: "$8.99" },
      { name: "Vegetable Biryani", description: "Basmati rice cooked with seasonal vegetables.", price: "$12.99" },
      { name: "Paneer Pulao", description: "Basmati rice cooked with cottage cheese.", price: "$10.99" },
      { name: "Chicken Biryani", description: "Fragrant rice cooked with spiced chicken and herbs.", price: "$14.99" },
      { name: "Lamb Biryani", description: "Aromatic basmati rice with tender lamb and spices.", price: "$14.99" },
      { name: "Goat Biryani", description: "Aromatic basmati rice with tender goat and spices.", price: "$15.50" }
    ]
  },
  {
    category: "Chennai Express",
    items: [
      { name: "Samber and Vada (2 pieces)", description: "Lentil donuts served with vegetable stew.", price: "$10.99" },
      { name: "Samber and Idli (2 pieces)", description: "Steamed rice cakes served with sambar.", price: "$10.99" },
      { name: "Masala Dosa", description: "Rice crepe filled with spiced potato mash.", price: "$12.99" },
      { name: "Paneer Masala Dosa", description: "Dosa filled with spiced cottage cheese.", price: "$12.50" },
      { name: "Plain Dosa", description: "Crispy rice crepe served with sambar and chutney.", price: "$13.99" },
      { name: "Paneer Spring Roll Dosa", description: "Dosa stuffed with mashed cottage cheese, onion, chilli, capsicum, cabbage and carrot.", price: "$13.99" },
      { name: "Family Dosa", description: "Big size plain dosa served with idlisamber, vadasamber, and chutney.", price: "$21.99" }
    ]
  },
  {
    category: "Indian and Chinese Cuisine",
    items: [
      { name: "Veg Fried Rice", description: "Rice cooked with mix vegetables, capsicum, tomato, onion, soy sauce, tomato sauce and vinegar.", price: "$13.50" },
      { name: "Chicken Fried Rice", description: "Rice cooked with chicken, capsicum, tomato, onion, soy sauce, tomato sauce and vinegar.", price: "$13.99" },
      { name: "Chilli Paneer", description: "Cottage cheese tossed with chillies and soy sauce.", price: "$14.99" },
      { name: "Chilli Chicken", description: "Spicy chicken with bell peppers and onions.", price: "$14.50" },
      { name: "Mix Vegetable Munchurian", description: "Vegetable balls in a tangy, spicy sauce.", price: "$14.99" },
      { name: "Gobhi Munchurian", description: "Cauliflower deep fried with flour, garlic, ginger, onion, tomato, vinegar and spices.", price: "$13.99" },
      { name: "Chicken Munchurian", description: "Chicken deep fried with flour, garlic, ginger, onion, tomato, vinegar and spices.", price: "$14.99" },
      { name: "Vegetable Noodles", description: "Stir-fried noodles with seasonal vegetables.", price: "$15.50" },
      { name: "Chicken Noodles", description: "Stir-fried noodles with chicken and vegetables.", price: "$15.50" }
    ]
  },
  {
    category: "Seafood Specialties",
    items: [
      { name: "Prawn Curry", description: "Prawns cooked in a rich, spiced gravy.", price: "$18.50" },
      { name: "Prawn Masala", description: "Prawns sautéed with onions and bell peppers.", price: "$18.99" },
      { name: "Prawn Vindaloo", description: "Prawns cooked in a hot and tangy vindaloo sauce.", price: "$18.99" }
    ]
  },
  {
    category: "Tandoori Breads",
    items: [
      { name: "Garlic Roti", description: "Plain flour bread cooked with fresh roasted garlic.", price: "$3.50" },
      { name: "Naan", description: "Plain flour bread cooked in tandoor oven with butter.", price: "$2.99" },
      { name: "Tandoori Roti", description: "Whole meal bread baked in tandoor.", price: "$3.00" },
      { name: "Garlic Naan", description: "Plain flour bread stuffed with garlic, cooked in tandoor.", price: "$3.50" },
      { name: "Butter Naan", description: "Plain flour bread with butter cooked in tandoor, topped with butter.", price: "$4.50" },
      { name: "Plain Paratha", description: "Whole meal bread layered with butter.", price: "$4.50" },
      { name: "Lacha Paratha", description: "Layered whole meal bread.", price: "$4.50" },
      { name: "Aloo Paratha", description: "Whole meal bread stuffed with spicy potatoes.", price: "$5.00" },
      { name: "Keema Naan", description: "Plain flour bread stuffed with spicy mince.", price: "$5.50" },
      { name: "Paneer Naan", description: "Plain flour bread stuffed with cottage cheese.", price: "$5.50" },
      { name: "Masala Kulcha", description: "Cottage cheese & spicy potatoes stuffed in naan.", price: "$5.50" },
      { name: "Kashmiri Naan", description: "Bread stuffed with dried fruits, nuts and sultanas.", price: "$4.50" },
      { name: "Cheese Naan", description: "Bread stuffed with mozzarella cheese, kasurimethi, fresh coriander leaves & spices.", price: "$5.50" },
      { name: "Missi Roti", description: "Chickpea flour bread stuffed with spices.", price: "$3.50" }
    ]
  },
  {
    category: "Accompaniments",
    items: [
      { name: "Pickles", description: "Assorted Indian pickles.", price: "$2.50" },
      { name: "Papadums", description: "Crispy lentil wafers.", price: "$2.99" },
      { name: "Raita (Mixed)", description: "Yogurt with cucumber, tomatoes and spices.", price: "$4.99" },
      { name: "Salad", description: "Fresh garden salad.", price: "$5.99" }
    ]
  },
  {
    category: "Sweets",
    items: [
      { name: "Pistachio Kulfi", description: "Traditional Indian pistachio ice cream.", price: "$4.99" },
      { name: "Mango Kulfi", description: "Traditional Indian mango ice cream.", price: "$4.99" },
      { name: "Gulab Jamun", description: "Sweet milk dumplings in sugar syrup.", price: "$5.50" },
      { name: "Mixed Sweets", description: "Assorted Indian sweets.", price: "$32.00 / KG" }
    ]
  },
  {
    category: "Drinks",
    items: [
      { name: "Mango Lassi", description: "Sweet yogurt drink with mango pulp.", price: "$5.50" },
      { name: "Plain Lassi (Sweet)", description: "Traditional sweet yogurt drink.", price: "$5.50" },
      { name: "Masala Tea", description: "Traditional Indian spiced milk tea.", price: "$4.50" },
      { name: "Salty Lassi", description: "Traditional salty yogurt drink.", price: "$5.50" }
    ]
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-brand-cream selection:bg-brand-orange selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <img 
                src="https://ais-pre-yrhg6mypdv6ls2l3subwox-402465593506.asia-southeast1.run.app/logo.png" 
                alt="Taste of Jaipur Logo" 
                className="w-12 h-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-2xl font-serif font-bold text-brand-red tracking-tight">Taste of Jaipur</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#menu" className="text-brand-red font-medium hover:text-brand-orange transition-colors">Menu</a>
              <a href="#about" className="text-brand-red font-medium hover:text-brand-orange transition-colors">Opening Hours</a>
              <a href="#location" className="text-brand-red font-medium hover:text-brand-orange transition-colors">Location</a>
              <a 
                href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary !py-2 !px-6 text-sm"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000" 
            alt="Indian Spices" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/0 via-brand-cream/50 to-brand-cream"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange font-bold text-sm mb-6">
                <Award className="w-4 h-4" />
                <span>Voted #1 Authentic Indian Restaurant</span>
              </div>
              <h1 className="text-5xl lg:text-8xl font-serif font-bold text-brand-red leading-tight mb-6">
                Taste of <span className="text-brand-orange italic">Jaipur</span>
              </h1>
              <p className="text-xl md:text-2xl text-brand-red/80 mb-10 leading-relaxed max-w-2xl mx-auto">
                Taste of Jaipur. Simple and Nice. Authentic recipes, hand-picked spices, and a premium dining experience that brings the heritage of India to your table.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
                <button className="btn-primary text-xl px-10 py-4 group" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Menu <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=52+E.+Foster+Street,+Dandenong+3175"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xl px-10 py-4 inline-flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" /> Get Directions
                </a>
                <a 
                  href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-secondary text-xl px-10 py-4 inline-flex items-center justify-center"
                >
                  Order Now
                </a>
              </div>
              <p className="text-brand-red/60 text-base font-medium">
                Must order from the Uber Eats app or call <a href="tel:97936101" className="text-brand-orange font-bold hover:underline">9793 6101</a> (Business Number) or <a href="tel:0452275100" className="text-brand-orange font-bold hover:underline">0452 275 100</a> (Personal Number)
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. OPENING HOURS SECTION */}
      <section id="about" className="py-24 bg-brand-red text-brand-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <path d="M0 0 L100 0 L100 100 L0 100 Z M50 50 L70 30 L90 50 L70 70 Z" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-brand-gold font-bold uppercase tracking-widest mb-4 block">Visit Us</span>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-12 leading-tight">
              Taste of Jaipur. Simple and Nice. Our <span className="text-brand-orange">Opening</span> Hours
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-3xl bg-brand-cream/5 border border-brand-gold/20 backdrop-blur-sm">
                <h3 className="text-brand-gold font-bold uppercase tracking-widest mb-4">Monday</h3>
                <p className="text-3xl lg:text-4xl font-serif font-bold">10:00 AM - 3:00 PM</p>
              </div>
              <div className="p-8 rounded-3xl bg-brand-cream/5 border border-brand-gold/20 backdrop-blur-sm">
                <h3 className="text-brand-gold font-bold uppercase tracking-widest mb-4">Tuesday - Sunday</h3>
                <p className="text-3xl lg:text-4xl font-serif font-bold">11:00 AM - 10:00 PM</p>
              </div>
            </div>

            <p className="text-lg opacity-80 mb-10 leading-relaxed max-w-2xl mx-auto">
              Taste of Jaipur. Simple and Nice. Join us for an authentic Indian dining experience in the heart of Dandenong. Whether it's a quick lunch or a premium dinner feast, we are here to serve you the best flavors of Jaipur.
            </p>
            
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <a href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Order Online
                </a>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=52+E.+Foster+Street,+Dandenong+3175"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !bg-white/10 !text-white border-white/20 hover:!bg-white/20"
                >
                  Get Directions
                </a>
              </div>
              <p className="text-sm font-medium opacity-70">
                Must order from the Uber Eats app or call <a href="tel:97936101" className="text-brand-orange font-bold hover:underline">9793 6101</a> (Business Number) or <a href="tel:0452275100" className="text-brand-orange font-bold hover:underline">0452 275 100</a> (Personal Number)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 LOCATION / MAP SECTION */}
      <section id="location" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-widest mb-2 block">Find Us</span>
              <h2 className="text-4xl font-serif font-bold text-brand-red mb-6">Visit Taste of Jaipur</h2>
              <p className="text-brand-red/60 mb-8 leading-relaxed">
                Located in the heart of Dandenong, we are easily accessible for dine-in and takeaway. Come experience the authentic flavors of Jaipur in our warm and welcoming atmosphere.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-brand-orange" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-red">Our Address</h4>
                    <p className="text-brand-red/60">52 E. Foster Street, Dandenong VIC 3175</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-brand-orange" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-red">Call Us</h4>
                    <p className="text-brand-red/60">Business Number: 9793 6101</p>
                    <p className="text-brand-red/60 text-sm">Personal Number: 0452 275 100</p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=52+E.+Foster+Street,+Dandenong+3175"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                Open in Google Maps <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            
            <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-brand-gold/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3145.474474328584!2d145.2155633!3d-37.989354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad6116492375837%3A0x67866380c86866f!2s52%20E%20Foster%20St%2C%20Dandenong%20VIC%203175%2C%20Australia!5e0!3m2!1sen!2sus!4v1711278578000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Taste of Jaipur Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      <section id="menu" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-widest mb-2 block">Our Signature Dishes</span>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-red mb-6">A Feast for the Senses</h2>
            <p className="text-brand-red/60 max-w-2xl mx-auto mb-6">Taste of Jaipur. Simple and Nice. Explore our curated selection of authentic Indian favorites, crafted with precision and passion.</p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-orange/10 text-brand-orange text-sm md:text-base font-bold border border-brand-orange/20 shadow-sm">
              <Phone className="w-5 h-5" />
              <span>Must order from the Uber Eats app or call <a href="tel:97936101" className="underline decoration-2 underline-offset-4 hover:text-brand-red transition-colors">9793 6101</a> (Business Number) / <a href="tel:0452275100" className="underline decoration-2 underline-offset-4 hover:text-brand-red transition-colors">0452 275 100</a> (Personal Number)</span>
            </div>
          </div>
          
          <div className="mb-16 p-8 rounded-3xl bg-brand-orange/5 border border-brand-orange/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <span className="text-brand-orange font-bold uppercase tracking-widest mb-2 block">Limited Time Offer</span>
                <h3 className="text-3xl font-serif font-bold text-brand-red mb-4">Lunch Special Deals</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-brand-red mb-2">Deal 1: Butter Chicken Special</h4>
                    <p className="text-brand-red/70 max-w-xl">
                      1 Butter Chicken + 1 Naan or Rice + 1 Soft Drink
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-red mb-2">Deal 2: Curry of Your Choice</h4>
                    <p className="text-brand-red/70 max-w-xl">
                      1 Curry (Any from menu) + 1 Naan or Rice + 1 Soft Drink
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 mt-6 text-sm font-bold text-brand-red/80">
                  <span className="px-3 py-1 bg-white rounded-full border border-brand-gold/20">11:00 AM - 3:00 PM</span>
                  <span className="px-3 py-1 bg-brand-orange text-white rounded-full border border-brand-orange/20">Special Price: $15.99</span>
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-5xl font-serif font-bold text-brand-orange mb-1">$15.99</div>
                <div className="text-xs text-brand-red/50 uppercase tracking-widest font-bold">Complete Meal Deal</div>
              </div>
            </div>
          </div>

          <div className="space-y-16">
            {menuHighlights.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-2xl font-serif font-bold text-brand-red mb-8 flex items-center gap-4">
                  {category.category}
                  <div className="flex-1 h-px bg-brand-gold/20"></div>
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {category.items.map((item, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      className="p-6 rounded-2xl bg-white border border-brand-gold/10 card-shadow flex justify-between gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-xl font-bold text-brand-red">{item.name}</h4>
                          {item.tag && (
                            <span className="text-[10px] font-bold uppercase tracking-tighter bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-brand-red/60 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="text-xl font-serif font-bold text-brand-orange">{item.price}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="btn-primary mb-6">View Full Menu</button>
            <p className="text-brand-red/60 text-sm font-medium">
              Must order from the Uber Eats app or call <a href="tel:97936101" className="text-brand-orange font-bold hover:underline">9793 6101</a> (Business Number) or <a href="tel:0452275100" className="text-brand-orange font-bold hover:underline">0452 275 100</a> (Personal Number)
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-24 bg-brand-cream/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-brand-red mb-8">Taste of Jaipur. Simple and Nice. What Makes Us the <span className="text-brand-orange italic">Best Indian Restaurant</span>?</h2>
              <div className="space-y-6">
                {[
                  { title: "Authentic Jaipur Spices", desc: "We import our own spice blends directly from Rajasthan for that unmistakable home-cooked taste." },
                  { title: "Traditional Clay Tandoor", desc: "Our breads and meats are cooked in a traditional clay oven, giving them a unique smoky flavor." },
                  { title: "Chef-Led Excellence", desc: "Our head chef has over 20 years of experience in premium Indian dining." },
                  { title: "Sustainably Sourced", desc: "We use fresh, locally sourced produce combined with premium Indian staples." },
                  { title: "Fast & Hot Delivery", desc: "Our specialized packaging ensures your food arrives fresh, hot, and full of flavor." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-orange text-white flex items-center justify-center mt-1">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-red mb-1">{item.title}</h4>
                      <p className="text-sm text-brand-red/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1596797038530-2c39da050da7?auto=format&fit=crop&q=80&w=800" 
                alt="Indian Platter" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-gold/10 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ORDER / BOOKING CTA SECTION */}
      <section id="booking" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-gradient rounded-[3rem] p-12 lg:p-20 text-white text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <img 
                src="https://www.transparenttextures.com/patterns/cubes.png" 
                alt="pattern" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-6xl font-serif font-bold mb-6">Hungry for Perfection?</h2>
              <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">
                Taste of Jaipur. Simple and Nice. Don't wait for the cravings to pass. Order your delicious meal now for a premium dining experience or get the best authentic Indian food straight to your door.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="px-10 py-5 rounded-full bg-white text-brand-red font-bold text-xl shadow-xl hover:scale-105 transition-transform" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Full Menu
                </button>
                <a 
                  href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-10 py-5 rounded-full border-2 border-white text-white font-bold text-xl hover:bg-white hover:text-brand-red transition-all inline-flex items-center justify-center"
                >
                  Order Now
                </a>
              </div>
              <p className="mt-8 text-sm font-medium opacity-70 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" /> Average delivery time: 35-45 mins
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-red mb-8">Ready for an Unforgettable Meal?</h2>
            <p className="text-xl text-brand-red/60 mb-12">
              Whether it's a family dinner or a quick takeaway, Taste of Jaipur promises the most authentic Indian food you'll find. Join the thousands who have made us their favorite spot.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary text-xl px-12 py-5 inline-flex items-center justify-center"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. FOOTER CONTENT */}
      <footer className="bg-brand-red text-brand-cream pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src="https://ais-pre-yrhg6mypdv6ls2l3subwox-402465593506.asia-southeast1.run.app/logo.png" 
                  alt="Taste of Jaipur Logo" 
                  className="w-16 h-16 object-contain"
                  referrerPolicy="no-referrer"
                />
                <span className="text-2xl font-serif font-bold tracking-tight">Taste of Jaipur</span>
              </div>
              <p className="opacity-70 leading-relaxed mb-8">
                Taste of Jaipur. Simple and Nice. Authentic, premium, and unforgettable.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 opacity-70">
                <li><a href="#menu" className="hover:text-brand-orange transition-colors">Our Menu</a></li>
                <li><a href="#about" className="hover:text-brand-orange transition-colors">Opening Hours</a></li>
                <li><a href="https://www.ubereats.com/au/store/taste-of-jaipur/-GLXc8jPU2KLgH-P_VrH8Q?srsltid=AfmBOorJHdWF_sRL6tpRQoEa59apyevktKoduuw3pN_OosZA0mpAWa-T" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">Order Now</a></li>
                <li><a href="#" className="hover:text-brand-orange transition-colors">Delivery Info</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 opacity-70">
                <li className="flex gap-3"><MapPin className="w-5 h-5 text-brand-gold flex-shrink-0" /> 52 E. Foster Street, Dandenong 3175</li>
                <li className="flex gap-3"><Phone className="w-5 h-5 text-brand-gold flex-shrink-0" /> <span className="font-bold">Business Number:</span> 9793 6101</li>
                <li className="flex gap-3"><Phone className="w-5 h-5 text-brand-gold flex-shrink-0" /> <span className="font-bold">Personal Number:</span> 0452 275 100</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Opening Hours</h4>
              <ul className="space-y-2 opacity-70 text-sm">
                <li className="flex justify-between"><span>Monday:</span> <span>10:00 - 15:00</span></li>
                <li className="flex justify-between"><span>Tuesday - Sunday:</span> <span>11:00 - 22:00</span></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-brand-cream/10 text-center text-sm opacity-50">
            <p>&copy; {new Date().getFullYear()} Taste of Jaipur. All rights reserved. Designed for conversion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
