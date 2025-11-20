import { useRef } from "react";
import { ProductCard } from "./product-card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import scooterIcon from "@assets/generated_images/fast_delivery_scooter_concept.png";

interface ProductRowProps {
  title: string;
  subtitle?: string;
  products: any[];
}

export function ProductRow({ title, subtitle, products }: ProductRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 600;
      scrollContainerRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="mb-10 relative group/row">
      <div className="flex items-end justify-between mb-4 px-1">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-foreground">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground font-medium mt-0.5">{subtitle}</p>}
        </div>
        <Button variant="link" className="text-primary font-bold h-auto p-0 hover:no-underline hover:opacity-80">
          see all
        </Button>
      </div>
      
      <div className="relative -mx-4 md:mx-0">
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full shadow-lg opacity-0 group-hover/row:opacity-100 transition-opacity disabled:opacity-0 hidden md:flex bg-white text-foreground border border-border hover:bg-gray-50"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div 
          ref={scrollContainerRef}
          className="flex gap-3 md:gap-4 overflow-x-auto pb-4 px-4 md:px-1 no-scrollbar scroll-smooth"
        >
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full shadow-lg opacity-0 group-hover/row:opacity-100 transition-opacity disabled:opacity-0 hidden md:flex bg-white text-foreground border border-border hover:bg-gray-50"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
