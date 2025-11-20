import { useState } from "react";
import { Search, MapPin, ShoppingBag, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart-context";
import { useUser } from "@/lib/user-context";
import { LoginDialog } from "@/components/auth/login-dialog";
import { SearchOverlay } from "@/components/search/search-overlay";
import { AccountSheet } from "@/components/auth/account-sheet";
import { AddressSheet } from "@/components/address/address-sheet";

export function Header() {
  const { itemCount, cartTotal, setCartOpen } = useCart();
  const { isLoggedIn, user, currentAddress } = useUser();
  
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAddressOpen, setIsAddressOpen] = useState(false);

  const handleLoginSuccess = (open: boolean) => {
    setIsLoginOpen(open);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-border/40 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 lg:gap-8">
            {/* Logo & Location */}
            <div className="flex items-center gap-6 md:w-1/4">
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold tracking-tight text-primary">blinkit<span className="text-secondary">.</span></h1>
              </div>
              
              <div 
                className="hidden md:flex flex-col text-sm leading-tight cursor-pointer hover:bg-muted/50 p-1.5 rounded-md transition-colors -ml-2"
                onClick={() => setIsAddressOpen(true)}
              >
                <span className="font-bold flex items-center gap-1">
                  Delivery in 10 minutes
                </span>
                <span className="text-muted-foreground flex items-center gap-1 text-xs overflow-hidden text-ellipsis whitespace-nowrap max-w-[180px]">
                  {currentAddress 
                    ? `${currentAddress.type} - ${currentAddress.houseNo}, ${currentAddress.area}` 
                    : "Select Location"
                  } <ChevronDown className="h-3 w-3" />
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl hidden md:block">
              <div className="relative group" onClick={() => setIsSearchOpen(true)}>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <div className="w-full pl-10 bg-muted/30 border border-transparent text-sm text-muted-foreground flex items-center h-11 rounded-lg cursor-text hover:bg-muted/50 hover:border-muted-foreground/20 transition-all">
                  Search 'chips'
                </div>
              </div>
            </div>

            {/* Mobile Search Icon (only visible on mobile) */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-foreground"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Actions */}
            <div className="flex items-center gap-2 md:w-1/4 justify-end">
              {!isLoggedIn ? (
                <Button 
                  variant="ghost" 
                  className="hidden md:flex font-medium text-foreground/80 hover:text-foreground hover:bg-muted/50"
                  onClick={() => setIsLoginOpen(true)}
                >
                  Login
                </Button>
              ) : (
                <Button 
                  variant="ghost" 
                  className="hidden md:flex font-medium text-foreground/80 hover:text-foreground hover:bg-muted/50 gap-2"
                  onClick={() => setIsAccountOpen(true)}
                >
                  <User className="w-4 h-4" /> Account
                </Button>
              )}
              
              <Button 
                className="bg-primary hover:bg-primary/90 text-white font-bold rounded-lg h-11 px-5 flex items-center gap-2 shadow-lg shadow-primary/20"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="hidden md:inline">My Cart</span>
                {itemCount > 0 && (
                  <div className="flex flex-col items-start leading-none ml-1 text-xs font-medium">
                    <span>{itemCount} items</span>
                    <span className="opacity-80">₹{cartTotal}</span>
                  </div>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Location Bar */}
          <div 
            className="md:hidden mt-3 pt-3 border-t border-border/40 flex items-center gap-2 text-sm text-muted-foreground"
            onClick={() => setIsAddressOpen(true)}
          >
            <div className="bg-secondary/10 p-1.5 rounded-full">
               <MapPin className="h-4 w-4 text-secondary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-foreground text-xs uppercase tracking-wider">
                {currentAddress?.type || "Location"}
              </span>
              <span className="text-xs truncate max-w-[250px]">
                {currentAddress 
                  ? `${currentAddress.houseNo}, ${currentAddress.area}` 
                  : "Select delivery location"
                }
              </span>
            </div>
          </div>
        </div>
      </header>

      <LoginDialog open={isLoginOpen} onOpenChange={handleLoginSuccess} />
      <SearchOverlay open={isSearchOpen} onOpenChange={setIsSearchOpen} />
      <AccountSheet open={isAccountOpen} onOpenChange={setIsAccountOpen} />
      <AddressSheet open={isAddressOpen} onOpenChange={setIsAddressOpen} />
    </>
  );
}
