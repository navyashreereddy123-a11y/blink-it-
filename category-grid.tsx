import vegIcon from "@assets/generated_images/fresh_vegetables_basket.png";
import dairyIcon from "@assets/generated_images/fresh_milk_and_dairy_products.png";
import bakeryIcon from "@assets/generated_images/fresh_bakery_items.png";
import scooterIcon from "@assets/generated_images/fast_delivery_scooter_concept.png";

const categories = [
  { id: 1, name: "Vegetables & Fruits", icon: vegIcon },
  { id: 2, name: "Dairy & Breakfast", icon: dairyIcon },
  { id: 3, name: "Bakery & Biscuits", icon: bakeryIcon },
  { id: 4, name: "Instant Food", icon: scooterIcon }, // Reusing scooter as generic 'fast' icon for now
  { id: 5, name: "Tea, Coffee & Health", icon: vegIcon },
  { id: 6, name: "Munchies", icon: bakeryIcon },
  { id: 7, name: "Cold Drinks", icon: dairyIcon },
  { id: 8, name: "Sweet Tooth", icon: bakeryIcon },
  { id: 9, name: "Baby Care", icon: vegIcon },
  { id: 10, name: "Cleaning", icon: scooterIcon },
];

export function CategoryGrid() {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg md:text-xl font-bold text-foreground">Shop by Category</h3>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3 md:gap-4">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="group cursor-pointer flex flex-col items-center gap-2"
          >
            <div className="w-full aspect-square bg-muted/30 rounded-xl p-2 md:p-3 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/5 group-hover:shadow-md border border-transparent group-hover:border-primary/10">
              <img 
                src={cat.icon} 
                alt={cat.name} 
                className="w-full h-full object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="text-[10px] md:text-xs font-medium text-center text-muted-foreground leading-tight group-hover:text-primary transition-colors">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
