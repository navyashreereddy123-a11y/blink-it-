import { Header } from "@/components/layout/header";
import { Hero } from "@/components/home/hero";
import { CategoryGrid } from "@/components/home/category-grid";
import { ProductRow } from "@/components/product/product-row";
import vegIcon from "@assets/generated_images/fresh_vegetables_basket.png";
import dairyIcon from "@assets/generated_images/fresh_milk_and_dairy_products.png";
import bakeryIcon from "@assets/generated_images/fresh_bakery_items.png";

// Mock Data
const dairyProducts = [
  { id: "1", name: "Amul Taaza Fresh Toned Milk", weight: "500 ml", price: 27, image: dairyIcon, time: "10 mins" },
  { id: "2", name: "Amul Salted Butter", weight: "100 g", price: 60, originalPrice: 65, image: dairyIcon, time: "8 mins" },
  { id: "3", name: "Mother Dairy Paneer", weight: "200 g", price: 95, image: dairyIcon, time: "12 mins" },
  { id: "4", name: "Britannia Cheese Slices", weight: "200 g", price: 140, originalPrice: 155, image: dairyIcon, time: "15 mins" },
  { id: "5", name: "Epigamia Greek Yogurt", weight: "90 g", price: 45, image: dairyIcon, time: "10 mins" },
  { id: "6", name: "Yakult Probiotic Drink", weight: "5 x 65 ml", price: 80, image: dairyIcon, time: "10 mins" },
];

const vegProducts = [
  { id: "7", name: "Onion (Pyaz)", weight: "1 kg", price: 35, originalPrice: 50, image: vegIcon, time: "12 mins" },
  { id: "8", name: "Potato (Aloo)", weight: "1 kg", price: 25, originalPrice: 30, image: vegIcon, time: "12 mins" },
  { id: "9", name: "Tomato Hybrid", weight: "500 g", price: 18, image: vegIcon, time: "10 mins" },
  { id: "10", name: "Green Chilli", weight: "100 g", price: 10, image: vegIcon, time: "8 mins" },
  { id: "11", name: "Coriander Leaves", weight: "100 g", price: 15, image: vegIcon, time: "8 mins" },
  { id: "12", name: "Ginger (Adrak)", weight: "100 g", price: 12, image: vegIcon, time: "8 mins" },
];

const bakeryProducts = [
  { id: "13", name: "Modern White Bread", weight: "400 g", price: 45, image: bakeryIcon, time: "10 mins" },
  { id: "14", name: "Britannia Brown Bread", weight: "400 g", price: 55, image: bakeryIcon, time: "10 mins" },
  { id: "15", name: "Harvest Gold Burger Buns", weight: "4 pcs", price: 35, image: bakeryIcon, time: "12 mins" },
  { id: "16", name: "English Oven Garlic Bread", weight: "200 g", price: 85, image: bakeryIcon, time: "15 mins" },
  { id: "17", name: "Britannia Fruit Cake", weight: "150 g", price: 120, image: bakeryIcon, time: "10 mins" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans pb-20">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 py-6 max-w-[1400px]">
        <Hero />
        <CategoryGrid />
        
        <ProductRow 
          title="Dairy, Bread & Eggs" 
          subtitle="Fresh essentials delivered daily"
          products={dairyProducts} 
        />
        
        <div className="py-4"></div>
        
        <ProductRow 
          title="Vegetables & Fruits" 
          subtitle="Farm fresh produce"
          products={vegProducts} 
        />

        <div className="py-4"></div>

        <ProductRow 
          title="Breakfast & Bakery" 
          subtitle="Start your day right"
          products={bakeryProducts} 
        />
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-border p-3 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
         <div className="flex items-center justify-between bg-primary text-white rounded-xl p-3 shadow-lg shadow-primary/20">
            <div className="flex flex-col">
               <span className="text-xs opacity-80 uppercase font-bold tracking-wide">Total</span>
               <span className="font-bold text-lg leading-none">₹0</span>
            </div>
            <div className="flex items-center font-bold">
               View Cart <span className="ml-2">→</span>
            </div>
         </div>
      </div>
    </div>
  );
}
