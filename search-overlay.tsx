import { useState, useEffect } from "react";
import { Search, X, ChevronRight, Clock } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import vegIcon from "@assets/generated_images/fresh_vegetables_basket.png";
import dairyIcon from "@assets/generated_images/fresh_milk_and_dairy_products.png";

// Mock searchable data
const SEARCH_ITEMS = [
  { id: "1", name: "Amul Taaza Fresh Toned Milk", category: "Dairy", price: 27, image: dairyIcon },
  { id: "2", name: "Amul Salted Butter", category: "Dairy", price: 60, image: dairyIcon },
  { id: "7", name: "Onion (Pyaz)", category: "Vegetables", price: 35, image: vegIcon },
  { id: "8", name: "Potato (Aloo)", category: "Vegetables", price: 25, image: vegIcon },
  { id: "9", name: "Tomato Hybrid", category: "Vegetables", price: 18, image: vegIcon },
  { id: "13", name: "Modern White Bread", category: "Bakery", price: 45, image: dairyIcon }, // using dairy icon as fallback
];

interface SearchOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchOverlay({ open, onOpenChange }: SearchOverlayProps) {
  const { addItem } = useCart();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>(["Milk", "Bread", "Butter"]);

  const filteredItems = query 
    ? SEARCH_ITEMS.filter(item => item.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleAddItem = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      weight: "1 pc" // Default weight for search items
    });
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <CommandInput 
          placeholder="Search for 'milk'" 
          value={query}
          onValueChange={setQuery}
          className="pl-10 h-14 text-base border-none focus:ring-0"
        />
        {query && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => setQuery("")}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <CommandList className="max-h-[400px] overflow-y-auto p-2">
        <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
          No results found for "{query}"
        </CommandEmpty>

        {!query && (
          <CommandGroup heading="Recent Searches">
            {recentSearches.map((term) => (
              <CommandItem 
                key={term}
                onSelect={() => setQuery(term)}
                className="flex items-center gap-2 cursor-pointer py-3"
              >
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{term}</span>
                <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground/50" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {query && (
          <CommandGroup heading="Products">
            {filteredItems.map((item) => (
              <CommandItem 
                key={item.id}
                className="flex items-center gap-4 p-2 cursor-pointer"
                onSelect={() => handleAddItem(item)}
              >
                <div className="h-12 w-12 rounded-md bg-muted/30 p-1 border border-border">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-bold text-sm">₹{item.price}</span>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-7 px-3 text-primary border-primary/20 hover:bg-primary/5 hover:text-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddItem(item);
                    }}
                  >
                    ADD
                  </Button>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
