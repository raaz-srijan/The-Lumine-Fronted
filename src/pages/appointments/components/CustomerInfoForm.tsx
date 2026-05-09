/* eslint-disable @typescript-eslint/no-explicit-any */
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { User, Phone, CheckCircle2 } from "lucide-react";

interface CustomerInfoFormProps {
  formData: any;
  handlePhoneChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CustomerInfoForm = ({ formData, handlePhoneChange, handleChange }: CustomerInfoFormProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2.5">
        <Label htmlFor="customerName" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <User className="w-3.5 h-3.5" />
          Client Full Name
        </Label>
        <Input
          id="customerName"
          name="customerName"
          placeholder="E.g. Alexander Pierce"
          className="h-11 bg-muted/30 border-none focus-visible:ring-primary/20 font-medium"
          onChange={handleChange}
          value={formData.customerName}
          required
        />
      </div>
      <div className="space-y-2.5">
        <Label htmlFor="customerPhone" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Phone className="w-3.5 h-3.5" />
          Contact Number (10 Digits)
        </Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground/40">+977</span>
          <Input
            id="customerPhone"
            name="customerPhone"
            placeholder="98XXXXXXXX"
            className="h-11 pl-12 bg-muted/30 border-none focus-visible:ring-primary/20 font-mono text-sm tracking-widest"
            onChange={handlePhoneChange}
            value={formData.customerPhone}
            required
          />
          {formData.customerPhone.length === 10 && (
            <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 animate-in zoom-in" />
          )}
        </div>
      </div>
    </div>
  );
};
