import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUser } from "@/lib/user-context";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const { login } = useUser();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // Perform login
    login(phone);
    onOpenChange(false);
    // Reset for next time
    setTimeout(() => {
      setStep('phone');
      setPhone('');
      setOtp('');
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden">
        <div className="bg-[#F8CB46] p-6 text-center relative overflow-hidden">
           <div className="relative z-10">
             <h2 className="text-2xl font-extrabold text-black mb-1">blinkit</h2>
             <p className="text-sm font-medium text-black/80">India's Last Minute App</p>
           </div>
           <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
           <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
        </div>
        
        <div className="p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-center text-xl">
              {step === 'phone' ? 'Log in or Sign up' : 'OTP Verification'}
            </DialogTitle>
            <DialogDescription className="text-center">
               {step === 'phone' 
                 ? 'Enter your mobile number to continue' 
                 : `Enter the OTP sent to +91 ${phone}`
               }
            </DialogDescription>
          </DialogHeader>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-2">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground border-r border-border pr-2 mr-2">+91</span>
                  <Input 
                    id="phone" 
                    placeholder="Mobile Number" 
                    className="pl-14 h-12 text-lg tracking-wider"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    autoFocus
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 font-bold text-lg" 
                disabled={phone.length < 10}
              >
                Continue
              </Button>
              <p className="text-xs text-center text-muted-foreground px-4">
                By continuing, you agree to our Terms of Service & Privacy Policy
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-2">
                <Input 
                  id="otp" 
                  placeholder="Enter 4-digit OTP" 
                  className="h-12 text-center text-2xl tracking-[0.5em] font-bold"
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  autoFocus
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 font-bold text-lg" 
                disabled={otp.length < 4}
              >
                Verify & Login
              </Button>
              <div className="text-center">
                 <Button variant="link" type="button" onClick={() => setStep('phone')} className="text-sm">
                   Change Phone Number
                 </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
