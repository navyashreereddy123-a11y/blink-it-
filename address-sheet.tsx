import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useUser } from "@/lib/user-context";
import { MapPin, Home, Briefcase, Plus } from "lucide-react";
import { useState } from "react";

interface AddressSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddressSheet({ open, onOpenChange }: AddressSheetProps) {
  const { addresses, currentAddress, setAddress, addAddress } = useUser();
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAddress, setNewAddress] = useState({
    houseNo: '',
    area: '',
    city: '',
    type: 'Home' as const
  });

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      ...newAddress,
      isDefault: false
    });
    setIsAddingNew(false);
    setNewAddress({ houseNo: '', area: '', city: '', type: 'Home' });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full sm:w-[400px] p-0">
        <SheetHeader className="p-4 border-b border-border bg-white">
          <SheetTitle>Select Location</SheetTitle>
        </SheetHeader>

        {isAddingNew ? (
          <div className="p-4">
            <form onSubmit={handleAddAddress} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="house">House / Flat / Block No.</Label>
                <Input 
                  id="house"
                  value={newAddress.houseNo}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, houseNo: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">Area / Road / Locality</Label>
                <Input 
                  id="area"
                  value={newAddress.area}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, area: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input 
                  id="city"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Save as</Label>
                <div className="flex gap-3">
                  {['Home', 'Work', 'Other'].map((type) => (
                    <Button
                      key={type}
                      type="button"
                      variant={newAddress.type === type ? "default" : "outline"}
                      onClick={() => setNewAddress(prev => ({ ...prev, type: type as any }))}
                      className="flex-1"
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsAddingNew(false)}>Cancel</Button>
                <Button type="submit" className="flex-1">Save Address</Button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Saved Addresses</h3>
              {addresses.map((addr) => (
                <div 
                  key={addr.id}
                  onClick={() => {
                    setAddress(addr.id);
                    onOpenChange(false);
                  }}
                  className={`
                    flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors
                    ${currentAddress?.id === addr.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                    }
                  `}
                >
                  <div className={`
                    p-2 rounded-full 
                    ${currentAddress?.id === addr.id ? 'bg-white text-primary' : 'bg-muted text-muted-foreground'}
                  `}>
                    {addr.type === 'Home' ? <Home className="w-4 h-4" /> : 
                     addr.type === 'Work' ? <Briefcase className="w-4 h-4" /> : 
                     <MapPin className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm">{addr.type}</span>
                      {currentAddress?.id === addr.id && (
                        <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">SELECTED</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {addr.houseNo}, {addr.area}, {addr.city}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              variant="outline" 
              className="w-full border-dashed border-primary/30 text-primary h-12 font-medium hover:bg-primary/5 hover:text-primary"
              onClick={() => setIsAddingNew(true)}
            >
              <Plus className="w-4 h-4 mr-2" /> Add New Address
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
