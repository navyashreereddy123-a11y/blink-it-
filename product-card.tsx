import { Plus, Minus, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

interface ProductProps {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  image: string;
  time: string;
}

export function ProductCard(props: ProductProps) {
  const { id, name, weight, price, originalPrice, image, time } = props;
  const { items, addItem, updateQuantity } = useCart();
  
  const cartItem = items.find(item => item.id === id);
  const count = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addItem({
      id,
      name,
      weight,
      price,
      originalPrice,
      image
    });
  };

  return (
    <div className="flex-shrink-0 w-[140px] md:w-[180px] flex flex-col h-full bg-white border border-border/50 rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300 group relative">
      {/* Discount Badge */}
      {originalPrice && (
        <div className="absolute top-0 left-0 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-br-lg z-10">
          {Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
        </div>
      )}

      {/* Image Area */}
      <div className="h-[120px] md:h-[140px] p-4 flex items-center justify-center bg-white relative">
         <img src={image} alt={name} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3 pt-0">
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium bg-muted/50 w-fit px-1.5 py-0.5 rounded mb-2">
          <Clock className="w-3 h-3" />
          {time}
        </div>
        
        <h4 className="font-semibold text-sm text-foreground line-clamp-2 leading-snug mb-1 min-h-[2.5em]">{name}</h4>
        <p className="text-xs text-muted-foreground mb-3">{weight}</p>
        
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground">₹{price}</span>
            {originalPrice && (
              <span className="text-xs text-muted-foreground line-through decoration-muted-foreground/50">₹{originalPrice}</span>
            )}
          </div>
          
          {count === 0 ? (
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 px-4 font-bold text-primary border-primary/20 bg-primary/5 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
              onClick={handleAdd}
            >
              ADD
            </Button>
          ) : (
            <div className="h-8 flex items-center bg-primary text-white rounded-md overflow-hidden shadow-md">
              <button 
                className="h-full px-2 hover:bg-black/10 active:bg-black/20 transition-colors"
                onClick={() => updateQuantity(id, -1)}
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold min-w-[20px] text-center">{count}</span>
              <button 
                className="h-full px-2 hover:bg-black/10 active:bg-black/20 transition-colors"
                onClick={() => updateQuantity(id, 1)}
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
