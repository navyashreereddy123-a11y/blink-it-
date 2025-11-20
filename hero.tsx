import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/fresh_grocery_delivery_hero_banner_with_vegetables.png";

export function Hero() {
  return (
    <div className="relative w-full overflow-hidden rounded-none md:rounded-2xl bg-[#F8CB46] aspect-[16/9] md:aspect-[21/9] shadow-lg mb-8 group">
      <div className="absolute inset-0 flex items-center justify-between px-6 md:px-16 z-10">
        <div className="flex flex-col gap-2 max-w-[60%] md:max-w-[50%]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit"
          >
            Free Delivery
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-black leading-tight tracking-tight"
          >
            Fresh Veggies <br/>
            <span className="text-white drop-shadow-md">In 10 Mins</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm md:text-lg font-medium text-black/80 mt-2"
          >
            Get 50% OFF on your first order
          </motion.p>
        </div>
      </div>
      
      <motion.div 
        className="absolute right-0 top-0 bottom-0 w-[60%] md:w-[50%]"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
         <img 
           src={heroImage} 
           alt="Fresh Vegetables" 
           className="w-full h-full object-cover object-right md:object-center mix-blend-multiply opacity-90"
         />
      </motion.div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#F8CB46] via-[#F8CB46]/80 to-transparent z-0 pointer-events-none" />
    </div>
  );
}
