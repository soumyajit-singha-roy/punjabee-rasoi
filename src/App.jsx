import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Sparkles, Flame, ChefHat, Heart, MapPin, Phone } from 'lucide-react';

const PunjabeeRasoi = () => {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    setLoaded(true);
  }, []);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="bg-gradient-to-b from-amber-50 via-orange-50 to-red-50 min-h-screen font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <motion.section 
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80')",
              filter: 'brightness(0.4)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/60 via-red-900/50 to-orange-900/70" />
        </div>

        {/* Animated Patterns */}
        <div className="absolute inset-0 z-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 50 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <Sparkles className="w-12 h-12 text-yellow-400 mx-auto mb-4 animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.8 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-200 to-orange-200 mb-6 tracking-tight"
            style={{ textShadow: '0 0 80px rgba(251, 191, 36, 0.5)' }}
          >
            Punjabee Rasoi
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent blur-xl" />
            <p className="relative text-3xl md:text-4xl text-amber-100 font-light tracking-wide mb-8">
              Pure Punjabi Swad, Served with Pride
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button className="px-10 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-yellow-500/50 transform hover:scale-105 transition-all duration-300">
              Explore Menu
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-md text-white font-semibold text-lg rounded-full border-2 border-white/30 hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
              Reserve Table
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: loaded ? 1 : 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-amber-200"
            >
              <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Rasoi Section */}
      <Section title="Our Rasoi" subtitle="A Legacy of Authentic Flavors">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-red-400/20 rounded-3xl blur-2xl" />
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
              alt="Traditional Kitchen"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-yellow-500 to-amber-600 p-8 rounded-2xl shadow-2xl"
              whileHover={{ scale: 1.05 }}
            >
              <ChefHat className="w-16 h-16 text-white" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 rounded-full">
              <Flame className="w-5 h-5 text-red-600" />
              <span className="text-sm font-semibold text-red-900">Since 1985</span>
            </div>
            
            <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-amber-600">
              Where Every Meal is a Celebration
            </h3>
            
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Step into Punjabee Rasoi and experience the warmth of Punjab's legendary hospitality. 
                Our kitchen carries forward generations of culinary wisdom, where every dish is crafted 
                with love, passion, and the finest ingredients.
              </p>
              <p>
                From the fiery tandoor to the slow-simmered gravies, each recipe honors the rich 
                traditions of Punjabi cooking. We believe food is more than sustenance—it's a 
                celebration of life, family, and togetherness.
              </p>
              <p className="font-semibold text-red-700">
                Here, every guest is family, and every meal is a feast.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <div className="flex-1 bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl border-2 border-red-200">
                <div className="text-4xl font-black text-red-600 mb-2">38+</div>
                <div className="text-sm text-gray-600 font-medium">Years of Excellence</div>
              </div>
              <div className="flex-1 bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-2xl border-2 border-yellow-200">
                <div className="text-4xl font-black text-amber-600 mb-2">150+</div>
                <div className="text-sm text-gray-600 font-medium">Authentic Recipes</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Signature Dishes Section */}
      <Section title="Signature Dishes" subtitle="Crown Jewels of Our Kitchen" dark>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {dishes.map((dish, index) => (
            <DishCard key={index} dish={dish} index={index} />
          ))}
        </div>
      </Section>

      {/* Punjabi Atmosphere Gallery */}
      <Section title="The Punjabi Experience" subtitle="Where Culture Meets Cuisine">
        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative group overflow-hidden rounded-3xl shadow-2xl cursor-pointer h-80"
            >
              <img 
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-2xl font-bold mb-2">{img.title}</h4>
                <p className="text-sm text-gray-200">{img.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Special Features */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"1\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-6xl font-black text-white mb-4">Why Punjabee Rasoi?</h2>
            <p className="text-xl text-red-100">Experience Matters</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border-2 border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center">{feature.title}</h3>
                <p className="text-red-100 text-center leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-amber-900 to-red-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
                Punjabee Rasoi
              </h3>
              <p className="text-amber-200 mb-4">
                Where tradition meets taste, and every meal is a celebration of Punjabi heritage.
              </p>
              <div className="flex gap-3">
                <Heart className="w-6 h-6 text-red-400 animate-pulse" />
                <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                <Flame className="w-6 h-6 text-orange-400 animate-pulse" />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4 text-yellow-400">Visit Us</h4>
              <div className="space-y-3 text-amber-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 text-yellow-400" />
                  <div>
                    <p className="font-semibold">Park Street, Kolkata</p>
                    <p className="text-sm">West Bengal, India - 700016</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-yellow-400" />
                  <p>+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4 text-yellow-400">Opening Hours</h4>
              <div className="space-y-2 text-amber-200">
                <p className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">11 AM - 11 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span className="font-semibold">11 AM - 12 AM</span>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-yellow-800/30 pt-8 text-center">
            <p className="text-amber-300 text-sm">
              © 2024 Punjabee Rasoi. All rights reserved. | Crafted with ❤️ for food lovers
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Section Component
const Section = ({ title, subtitle, children, dark = false }) => {
  return (
    <section className={`py-24 px-4 ${dark ? 'bg-gradient-to-b from-red-50 to-orange-50' : 'bg-white'}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <motion.div
          className="inline-block mb-4"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="w-12 h-12 text-yellow-600 mx-auto" />
        </motion.div>
        <h2 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-700 via-orange-600 to-yellow-600 mb-4">
          {title}
        </h2>
        <p className="text-2xl text-gray-600 font-light">{subtitle}</p>
        <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 mx-auto mt-6 rounded-full" />
      </motion.div>
      {children}
    </section>
  );
};

// Dish Card Component
const DishCard = ({ dish, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <motion.img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <motion.div
          className="absolute top-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-full font-bold text-sm"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          {dish.badge}
        </motion.div>
      </div>

      <div className="p-6 relative">
        <div className="absolute -top-10 left-6 bg-gradient-to-br from-red-600 to-orange-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
          <Flame className="w-10 h-10 text-white" />
        </div>
        
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{dish.name}</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">{dish.description}</p>
          
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Order Now
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Data
const dishes = [
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich, creamy tomato gravy with aromatic spices",
    price: "450",
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80"
  },
  {
    name: "Tandoori Platter",
    description: "Assorted kebabs fresh from our clay tandoor, served sizzling hot",
    price: "550",
    badge: "Chef's Special",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80"
  },
  {
    name: "Dal Makhani",
    description: "Black lentils slow-cooked overnight with butter and cream",
    price: "350",
    badge: "Traditional",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80"
  },
  {
    name: "Garlic Naan",
    description: "Hand-stretched flatbread topped with fresh garlic and butter",
    price: "80",
    badge: "Popular",
    image: "https://allwaysdelicious.com/wp-content/uploads/2022/04/garlic-butter-naan-4.jpg"
  }
];

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    title: "Vibrant Ambiance",
    description: "Experience warmth and celebration"
  },
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    title: "Family Gatherings",
    description: "Where memories are made"
  },
  {
    url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    title: "Culinary Artistry",
    description: "Every dish is a masterpiece"
  }
];

const features = [
  {
    icon: <ChefHat className="w-8 h-8 text-red-600" />,
    title: "Master Chefs",
    description: "Trained in traditional Punjabi cooking techniques passed down through generations"
  },
  {
    icon: <Flame className="w-8 h-8 text-orange-600" />,
    title: "Authentic Tandoor",
    description: "Traditional clay oven for that perfect smoky flavor and charred perfection"
  },
  {
    icon: <Heart className="w-8 h-8 text-red-600" />,
    title: "Family Recipes",
    description: "Secret family recipes that have delighted taste buds for decades"
  }
];

export default PunjabeeRasoi;