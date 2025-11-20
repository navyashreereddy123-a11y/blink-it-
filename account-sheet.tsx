import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useUser } from "@/lib/user-context";
import { LogOut, MapPin, Package, User as UserIcon, Wallet } from "lucide-react";

interface AccountSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AccountSheet({ open, onOpenChange }: AccountSheetProps) {
  const { user, logout } = useUser();

  if (!user) return null;

  const MENU_ITEMS = [
    { icon: Package, label: "Your Orders", subtitle: "Check your order status" },
    { icon: MapPin, label: "Address Book", subtitle: "Manage your delivery addresses" },
    { icon: Wallet, label: "Wallet", subtitle: "Balance & Payment Methods" },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:w-[400px] p-0">
        <SheetHeader className="bg-[#F8CB46] p-6 text-left">
          <SheetTitle className="sr-only">My Account</SheetTitle>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-black border-4 border-white/20">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-lg text-black">{user.name}</h2>
              <p className="text-sm text-black/80 font-medium">+91 {user.phone}</p>
            </div>
          </div>
        </SheetHeader>

        <div className="p-4 space-y-2">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 rounded-xl transition-colors text-left group"
            >
              <div className="w-10 h-10 bg-muted/50 rounded-full flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-sm text-foreground">{item.label}</h3>
                <p className="text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
            </button>
          ))}

          <div className="pt-4 mt-4 border-t border-border">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/5 gap-3 h-12 px-4"
              onClick={() => {
                logout();
                onOpenChange(false);
              }}
            >
              <LogOut className="w-5 h-5" />
              Log Out
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-0 w-full text-center">
          <p className="text-xs text-muted-foreground">App Version 12.4.0</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
