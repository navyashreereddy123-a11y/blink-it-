import { X, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/lib/cart-context";

export function CartSheet() {
  const { items, removeItem, updateQuantity, cartTotal, isCartOpen, setCartOpen } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="w-full sm:w-[400px] p-0 flex flex-col bg-muted/10">
        <SheetHeader className="p-4 bg-white border-b border-border shadow-sm sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-xl font-bold">
              My Cart 
              <span className="text-sm font-normal text-muted-foreground">({items.length} items)</span>
            </SheetTitle>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Button onClick={() => setCartOpen(false)} className="font-bold">
              Start Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {/* Delivery Time Banner */}
                <div className="bg-white p-3 rounded-lg border border-border flex items-center gap-3 shadow-sm">
                  <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center text-xl">
                    ⏱️
                  </div>
                  <div>
                    <p className="font-bold text-sm">Delivery in 10 minutes</p>
                    <p className="text-xs text-muted-foreground">Shipment of {items.length} items</p>
                  </div>
                </div>

                {/* Cart Items */}
                <div className="bg-white rounded-lg border border-border shadow-sm overflow-hidden">
                  {items.map((item) => (
                    <div key={item.id} className="p-3 flex gap-3 border-b border-border last:border-0">
                      <div className="w-16 h-16 bg-muted/20 rounded-md p-2 flex-shrink-0 border border-border/50">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-sm font-medium line-clamp-2 leading-tight">{item.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{item.weight}</p>
                          </div>
                          <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm">₹{item.price * item.quantity}</span>
                            {item.originalPrice && (
                              <span className="text-xs text-muted-foreground line-through">₹{item.originalPrice * item.quantity}</span>
                            )}
                          </div>
                          <div className="flex items-center bg-primary text-white rounded-md overflow-hidden h-7 shadow-sm">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-7 h-full flex items-center justify-center hover:bg-black/10 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold min-w-[20px] text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-7 h-full flex items-center justify-center hover:bg-black/10 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bill Details */}
                <div className="bg-white rounded-lg border border-border shadow-sm p-4 space-y-2 text-sm">
                  <h4 className="font-bold mb-3">Bill Details</h4>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Item Total</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery Charge</span>
                    <span className="text-primary font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Handling Charge</span>
                    <span>₹2</span>
                  </div>
                  <div className="border-t border-dashed border-border my-2 pt-2 flex justify-between font-bold text-base">
                    <span>Grand Total</span>
                    <span>₹{cartTotal + 2}</span>
                  </div>
                </div>
              </div>
            </ScrollArea>
            
            {/* Checkout Button */}
            <div className="p-4 bg-white border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
              <div className="bg-secondary/20 p-2 rounded-lg mb-3 text-xs text-center font-medium flex items-center justify-center gap-2 text-secondary-foreground/80">
                <span>🏠</span> Delivering to Home
              </div>
              <Button className="w-full h-12 font-bold text-lg flex items-center justify-between shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform">
                <div className="flex flex-col items-start leading-none">
                  <span className="text-sm font-normal opacity-90">Total</span>
                  <span>₹{cartTotal + 2}</span>
                </div>
                <div className="flex items-center gap-2">
                  Proceed to Pay <ArrowRight className="w-5 h-5" />
                </div>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
