import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Scissors, Plus, Trash2 } from "lucide-react";

interface ServiceSelectionFormProps {
  services: any[];
  addServiceField: () => void;
  removeServiceField: (index: number) => void;
  handleServiceChange: (index: number, field: string, value: string | number) => void;
}

export const ServiceSelectionForm = ({ 
  services, 
  addServiceField, 
  removeServiceField, 
  handleServiceChange 
}: ServiceSelectionFormProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Scissors className="w-3.5 h-3.5" />
          Service Selection
        </Label>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={addServiceField}
          className="h-7 text-[9px] font-black uppercase tracking-wider border-primary/20 text-primary hover:bg-primary/5"
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Another Service
        </Button>
      </div>
      
      <div className="space-y-3">
        {services.map((service, index) => (
          <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <Input
              placeholder="Service description..."
              className="flex-grow h-10 bg-muted/20 border-none text-sm"
              value={service.serviceName}
              onChange={(e) => handleServiceChange(index, "serviceName", e.target.value)}
              required
            />
            <div className="relative w-36">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-muted-foreground/40">RS.</span>
              <Input
                type="number"
                placeholder="0"
                className="h-10 pl-10 bg-muted/20 border-none font-black text-sm"
                value={service.price}
                onChange={(e) => handleServiceChange(index, "price", e.target.value)}
                required
              />
            </div>
            {services.length > 1 && (
              <Button 
                type="button" 
                variant="ghost" 
                size="icon" 
                onClick={() => removeServiceField(index)}
                className="h-10 w-10 text-muted-foreground/40 hover:text-destructive hover:bg-destructive/5 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
