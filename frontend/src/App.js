import { useState } from "react";
import "@/App.css";
import { ShoppingBag, X, Menu, ChevronDown } from "lucide-react";

// Product data from the original website with placeholder images
const products = [
  { id: 1, name: "Glass Casserole", description: "1.5 litres borosilicate cactus print glass casserole", price: 750, category: "Glassware", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=80" },
  { id: 2, name: "Glass Sauce Pan", description: "1.8 litres floral printed glass sauce pan with lid and wooden handle", price: 1400, category: "Glassware", image: "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c1?w=500&q=80" },
  { id: 3, name: "Glass Casserole", description: "2 litres spring wildflower print soda lime glass casserole with lid", price: 500, category: "Glassware", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80" },
  { id: 4, name: "Ceramic Baking Tray", description: "16 inches long 8 inches depth ceramic baking tray with sardine fish", price: 800, category: "Crockery", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80" },
  { id: 5, name: "Ceramic Grill Plate", description: "21.5 cm ceramic grill plate", price: 400, category: "Crockery", image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500&q=80" },
  { id: 6, name: "Colourful Glass Jars", description: "500 ml square colourful glass jars. (yellow, pink)", price: 100, category: "Glassware", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" },
  { id: 7, name: "Borosilicate Measuring Jug", description: "Borosilicate 1.2 litres measuring jug with a rubber cap and air tight bamboo lid", price: 350, category: "Glassware", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80" },
  { id: 8, name: "Borosilicate Amber Jug", description: "Borosilicate Amber 1.2 litres jug with airtight bamboo lid with six Amber glasses", price: 1000, category: "Glassware", image: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=500&q=80" },
  { id: 9, name: "Borosilicate bow glass", description: "Borosilicate bow glass, 500 ml", price: 300, category: "Glassware", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80" },
  { id: 10, name: "Borosilicate glass", description: "Borosilicate glass with floral print 3.2 litres juice with wooden stand", price: 900, category: "Glassware", image: "https://images.unsplash.com/photo-1595981267686-a1a6e669dc2f?w=500&q=80" },
  { id: 11, name: "Borosilicate Honey Jar", description: "Borosilicate honey jar with wooden dipper", price: 360, category: "Glassware", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=80" },
  { id: 12, name: "Round Ceramic Platter", description: "Floral printed 9 inches round ceramic platter with handles(Green)", price: 700, category: "Crockery", image: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=500&q=80" },
  { id: 13, name: "Round Ceramic Platter", description: "Floral printed 9 inches round ceramic platter with handles(Red)", price: 700, category: "Crockery", image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500&q=80" },
  { id: 14, name: "Borosilicate Glass Casserole", description: "2.8 litres Floral printed borosilicate glass casserole with lid", price: 1200, category: "Glassware", image: "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c1?w=500&q=80" },
  { id: 15, name: "Printed Ceramic Platter", description: "Green square floral printed ceramic platter, 9 inches long", price: 700, category: "Crockery", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80" },
  { id: 16, name: "Bath Towels (Grey)", description: "Set of two cotton bath towels 30x60 inches Grey", price: 550, category: "Textiles", image: "https://images.unsplash.com/photo-1616627988170-97a9f4e51d3e?w=500&q=80" },
  { id: 17, name: "Bath Towels (Maroon)", description: "Set of two cotton bath towels 30x60 inches Maroon", price: 550, category: "Textiles", image: "https://images.unsplash.com/photo-1616627988170-97a9f4e51d3e?w=500&q=80" },
  { id: 18, name: "Bath Towels (Blue)", description: "Set of two cotton bath towels 30x60 inches Blue", price: 550, category: "Textiles", image: "https://images.unsplash.com/photo-1616627988170-97a9f4e51d3e?w=500&q=80" },
  { id: 19, name: "Bath Towels (Peach)", description: "Set of two cotton bath towels 30x60 inches Peach", price: 550, category: "Textiles", image: "https://images.unsplash.com/photo-1616627988170-97a9f4e51d3e?w=500&q=80" },
  { id: 20, name: "Ceramic Baking Tray", description: "Square ceramic baking tray 10 inches Red", price: 600, category: "Crockery", image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500&q=80" },
  { id: 21, name: "Ceramic Floral Teapot (Blue)", description: "Ceramic floral printed teapot Blue", price: 550, category: "Crockery", image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=500&q=80" },
  { id: 22, name: "Ceramic Floral Teapot (Red)", description: "Ceramic floral printed teapot Red", price: 550, category: "Crockery", image: "https://images.unsplash.com/photo-1571066811602-716837d681de?w=500&q=80" },
  { id: 23, name: "Ceramic Floral Teapot (Pink)", description: "Ceramic floral printed teapot Pink", price: 550, category: "Crockery", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80" },
  { id: 24, name: "Ceramic Bowls", description: "Set of two ceramic bowls with blue floral print", price: 350, category: "Crockery", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=80" },
  { id: 25, name: "Persian Carpet (1)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=80" },
  { id: 26, name: "Persian Carpet (2)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=500&q=80" },
  { id: 27, name: "Persian Carpet (3)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=80" },
  { id: 28, name: "Persian Carpet (4)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=500&q=80" },
  { id: 29, name: "Persian Carpet (5)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=80" },
  { id: 30, name: "Persian Carpet (6)", description: "Persian carpets 5x7 feet 2mm thickness", price: 695, category: "Decor", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=500&q=80" },
  { id: 31, name: "Printed Ceramic Platter", description: "Red square floral printed ceramic platter 9 inches long", price: 700, category: "Crockery", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80" },
  { id: 32, name: "Cotton Cushion Covers", description: "Set of five hand block print 16x16 inches cotton cushion covers (set)", price: 450, category: "Textiles", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&q=80" },
  { id: 33, name: "Cotton Table Mats", description: "Set of four 13 inches round jute cotton table mats (set)", price: 400, category: "Textiles", image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=500&q=80" },
  { id: 34, name: "Juice Glasses", description: "Set of six Amber floral printed 500 ml juice glasses", price: 900, category: "Glassware", image: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=500&q=80" },
  { id: 35, name: "Borosilicate Glass Jars (Round)", description: "Set of six round borosilicate glass 300ml jars with air tight bamboo lids", price: 700, category: "Glassware", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" },
  { id: 36, name: "Borosilicate Glass Jars (Square)", description: "Set of six square borosilicate glass 300ml jars with air tight bamboo lid", price: 700, category: "Glassware", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" },
  { id: 37, name: "Ceramic pasta plates", description: "Set of two ceramic heart pasta plates", price: 500, category: "Crockery", image: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=500&q=80" },
  { id: 38, name: "Cushion Covers (Jute)", description: "Set of two jute cotton 12x42 inches cushion covers", price: 650, category: "Textiles", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&q=80" },
  { id: 39, name: "Cushion Covers (Embroidery)", description: "Set of two jute floral embroidery cotton 12x42 inches cushion covers", price: 650, category: "Textiles", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&q=80" },
  { id: 40, name: "Sheesham Dry Fruits Box", description: "Sheesham wood large round dry fruits box with lid", price: 500, category: "Decor", image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&q=80" },
  { id: 41, name: "Kitchen Knives (Blue)", description: "Stainless steel set of three printed kitchen knives Blue", price: 350, category: "Decor", image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&q=80" },
  { id: 42, name: "Kitchen Knives (Red)", description: "Stainless steel set of three printed kitchen knives Red", price: 350, category: "Decor", image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&q=80" },
  { id: 43, name: "Kitchen Knives (Black)", description: "Stainless steel set of three printed kitchen knives Black", price: 350, category: "Decor", image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&q=80" },
  { id: 44, name: "Dry Fruits Train", description: "Wooden hand-painted 5 compartments dry fruits train", price: 1100, category: "Decor", image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&q=80" },
];

const categories = ["All", "Crockery", "Glassware", "Decor", "Textiles"];

// Gallery categories grouping
const galleryCategories = {
  "Utensils": ["Crockery", "Glassware"],
  "Home Decor": ["Decor", "Textiles"]
};

// Product Card Component
const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div 
      className="product-card group bg-white p-4 rounded-2xl shadow-sm transition-all hover:shadow-xl hover:-translate-y-1"
      data-testid={`product-card-${product.id}`}
    >
      <div className="aspect-square bg-stone-100 rounded-xl mb-6 overflow-hidden relative">
        <img 
          src={product.image} 
          className="w-full h-full object-cover" 
          alt={product.name}
        />
        <button 
          onClick={() => onAddToCart(product)}
          data-testid={`add-to-cart-${product.id}`}
          className="cart-btn absolute bottom-4 left-4 right-4 bg-stone-800 text-white py-3 rounded-lg opacity-0 translate-y-4 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <span>Add to Collection</span>
        </button>
      </div>
      <h3 className="text-xl mb-1 truncate text-stone-800">{product.name}</h3>
      <p className="text-sm text-stone-400 mb-4 line-clamp-2">{product.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold text-stone-800">{product.price}</span>
        <span className="text-[10px] uppercase tracking-widest text-pink-400 font-bold">{product.category}</span>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ cartCount, onCartClick, onMenuClick, currentSection, onSectionChange }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={onMenuClick}
            className="md:hidden text-stone-600"
            data-testid="mobile-menu-btn"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-serif text-stone-800">
              Bs <span className="text-pink-400">Boutique</span>
            </h1>
            <p className="text-xs text-stone-400 tracking-widest uppercase hidden md:block">Academic Precision in Living</p>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onSectionChange('shop')}
              data-testid="nav-shop"
              className={`text-sm tracking-wide transition-colors ${currentSection === 'shop' ? 'text-stone-800 font-semibold' : 'text-stone-500 hover:text-stone-800'}`}
            >
              Shop
            </button>
            <button 
              onClick={() => onSectionChange('gallery')}
              data-testid="nav-gallery"
              className={`text-sm tracking-wide transition-colors ${currentSection === 'gallery' ? 'text-stone-800 font-semibold' : 'text-stone-500 hover:text-stone-800'}`}
            >
              Gallery
            </button>
            <button 
              onClick={() => onSectionChange('about')}
              data-testid="nav-about"
              className={`text-sm tracking-wide transition-colors ${currentSection === 'about' ? 'text-stone-800 font-semibold' : 'text-stone-500 hover:text-stone-800'}`}
            >
              About
            </button>
          </nav>
          
          <button 
            onClick={onCartClick}
            className="relative text-stone-600 hover:text-stone-800 transition-colors"
            data-testid="cart-btn"
          >
            <ShoppingBag className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-stone-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-stone-800 mb-6">
          Curated for <span className="italic text-pink-400">Elegance</span>
        </h2>
        <p className="text-stone-500 max-w-2xl mx-auto text-lg">
          Discover handpicked utensils and home decor pieces that bring warmth, style, and functionality to every corner of your home.
        </p>
      </div>
    </section>
  );
};

// Category Filter Component
const CategoryFilter = ({ categories, activeFilter, onFilterChange }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-12">
      <div className="flex flex-wrap gap-4 justify-center border-y border-pink-100 py-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilterChange(cat)}
            data-testid={`filter-${cat.toLowerCase()}`}
            className={`px-6 py-2 rounded-full text-sm transition-all border ${
              activeFilter === cat 
                ? 'bg-stone-600 text-white border-stone-600' 
                : 'bg-white text-stone-600 border-stone-200 hover:border-stone-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
};

// Gallery Section with Tabs
const GallerySection = ({ onAddToCart }) => {
  const [activeTab, setActiveTab] = useState("Utensils");
  const [isAccordionOpen, setIsAccordionOpen] = useState({ "Utensils": true, "Home Decor": false });

  const getGalleryProducts = (galleryCategory) => {
    const subcategories = galleryCategories[galleryCategory];
    return products.filter(p => subcategories.includes(p.category));
  };

  return (
    <section className="py-16 bg-stone-50" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-stone-800 mb-4">
            Our <span className="italic text-pink-400">Gallery</span>
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Browse our curated collections organized by category
          </p>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:block">
          <div className="flex justify-center gap-4 mb-10">
            {Object.keys(galleryCategories).map((tabName) => (
              <button
                key={tabName}
                onClick={() => setActiveTab(tabName)}
                data-testid={`gallery-tab-${tabName.toLowerCase().replace(' ', '-')}`}
                className={`px-8 py-3 rounded-full text-base font-medium transition-all ${
                  activeTab === tabName
                    ? 'bg-stone-800 text-white shadow-lg'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                }`}
              >
                {tabName}
                <span className="ml-2 text-xs opacity-70">
                  ({getGalleryProducts(tabName).length})
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8" data-testid="gallery-grid">
            {getGalleryProducts(activeTab).map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-4">
          {Object.keys(galleryCategories).map((galleryName) => (
            <div key={galleryName} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setIsAccordionOpen(prev => ({
                  ...prev,
                  [galleryName]: !prev[galleryName]
                }))}
                data-testid={`accordion-${galleryName.toLowerCase().replace(' ', '-')}`}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <div>
                  <h3 className="text-lg font-semibold text-stone-800">{galleryName}</h3>
                  <p className="text-sm text-stone-400">{getGalleryProducts(galleryName).length} items</p>
                </div>
                <ChevronDown 
                  className={`h-5 w-5 text-stone-400 transition-transform ${
                    isAccordionOpen[galleryName] ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {isAccordionOpen[galleryName] && (
                <div className="px-4 pb-4 grid grid-cols-2 gap-4">
                  {getGalleryProducts(galleryName).map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={onAddToCart}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About/Philosophy Section
const AboutSection = () => {
  return (
    <section className="bg-white py-24 border-t border-pink-100" data-testid="about-section">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl mb-8 font-serif text-stone-800">
            Our Philosophy: <br/>
            <span className="italic text-stone-400">Research-Backed Quality</span>
          </h2>
          <div className="space-y-6 text-stone-500 leading-relaxed">
            <p>
              As researchers, we don't just "source" products; we investigate them. 
              Every piece of crockery undergoes rigorous double-checks for structural 
              integrity and glaze perfection.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="text-pink-400 font-bold">01.</span>
                Rigorous QC before shipping.
              </li>
              <li className="flex gap-4">
                <span className="text-pink-400 font-bold">02.</span>
                24/7 Expert Styling Assistance.
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-stone-50 p-12 rounded-3xl border border-stone-100">
          <h3 className="text-2xl mb-4 italic text-stone-700 font-serif">Shipping & Policies</h3>
          <p className="text-sm mb-6 italic text-stone-500">
            "To maintain our commitment to affordable luxury, we operate with a specific set of guidelines."
          </p>
          <p className="text-sm text-stone-500">
            <strong>Note on Returns:</strong> We maintain a No-Return Policy to ensure 
            items never endure multiple transit cycles, guaranteeing pristine condition.
          </p>
        </div>
      </div>
    </section>
  );
};

// Cart Sidebar
const CartSidebar = ({ isOpen, onClose, cart, onRemoveItem }) => {
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  
  const sendWhatsAppOrder = () => {
    const orderDetails = cart.map(item => `- ${item.name}: ${item.price}`).join('\n');
    const message = `Hello! I'd like to order:\n\n${orderDetails}\n\nTotal: ${cartTotal}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden" data-testid="cart-sidebar">
      <div 
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl p-8 flex flex-col">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-serif text-stone-800">Your Selection</h2>
          <button 
            onClick={onClose} 
            className="text-stone-400 hover:text-stone-800"
            data-testid="close-cart-btn"
          >
            <X className="h-8 w-8" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          {cart.length === 0 ? (
            <p className="text-center text-stone-400 py-20 italic">
              Your collection is currently empty.
            </p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex gap-4 mb-6 pb-6 border-b border-stone-100">
                <div className="w-20 h-20 bg-stone-100 rounded-lg overflow-hidden">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover"
                    alt={item.name}
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-stone-800">{item.name}</h4>
                  <p className="text-stone-400 text-sm">{item.price}</p>
                  <button 
                    onClick={() => onRemoveItem(index)}
                    data-testid={`remove-item-${index}`}
                    className="text-xs text-red-400 mt-2 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-8 border-t border-stone-100">
          <div className="flex justify-between text-xl mb-8">
            <span className="text-stone-600">Total Estimate</span>
            <span className="font-bold text-stone-800">{cartTotal}</span>
          </div>
          <button 
            onClick={sendWhatsAppOrder}
            disabled={cart.length === 0}
            data-testid="whatsapp-order-btn"
            className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-3 hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Order via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Mobile Menu
const MobileMenu = ({ isOpen, onClose, currentSection, onSectionChange }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[55] md:hidden" data-testid="mobile-menu">
      <div className="absolute inset-0 bg-stone-900/40" onClick={onClose} />
      <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-2xl p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-serif text-stone-800">Menu</h2>
          <button onClick={onClose} className="text-stone-400">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="space-y-4">
          {['shop', 'gallery', 'about'].map((section) => (
            <button
              key={section}
              onClick={() => { onSectionChange(section); onClose(); }}
              data-testid={`mobile-nav-${section}`}
              className={`block w-full text-left py-3 px-4 rounded-lg capitalize ${
                currentSection === section 
                  ? 'bg-stone-100 text-stone-800 font-semibold' 
                  : 'text-stone-500'
              }`}
            >
              {section}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-stone-800 text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-serif text-xl mb-4">Bs Boutique</h3>
            <p className="text-sm">Academic Precision in Living</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#shop" className="hover:text-white transition-colors">Shop</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Contact</h4>
            <p className="text-sm">WhatsApp: +91 98765 43210</p>
            <p className="text-sm mt-2">Email: hello@bsboutique.com</p>
          </div>
        </div>
        <div className="border-t border-stone-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 Bs Boutique. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  const [filter, setFilter] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("shop");

  const filteredProducts = filter === "All" 
    ? products 
    : products.filter(p => p.category === filter);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="App min-h-screen bg-stone-50">
      <Header 
        cartCount={cart.length}
        onCartClick={() => setCartOpen(true)}
        onMenuClick={() => setMobileMenuOpen(true)}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />
      
      <HeroSection />
      
      {currentSection === 'shop' && (
        <>
          <CategoryFilter 
            categories={categories}
            activeFilter={filter}
            onFilterChange={setFilter}
          />
          
          <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 pb-20" data-testid="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart}
              />
            ))}
          </main>
        </>
      )}

      {currentSection === 'gallery' && (
        <GallerySection onAddToCart={addToCart} />
      )}

      {currentSection === 'about' && (
        <AboutSection />
      )}

      <Footer />
      
      <CartSidebar 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemoveItem={removeFromCart}
      />
      
      <MobileMenu 
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />
    </div>
  );
}

export default App;
