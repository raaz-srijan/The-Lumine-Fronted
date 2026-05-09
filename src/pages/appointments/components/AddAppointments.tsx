/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import api from "../../../lib/axios";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { 
  Plus, 
  Loader2, 
  Calendar, 
  User, 
  CreditCard,
  Notebook,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CustomerInfoForm } from "./CustomerInfoForm";
import { ServiceSelectionForm } from "./ServiceSelectionForm";

interface AddAppointmentsProps {
  onRefresh: () => void;
}

const AddAppointments = ({ onRefresh }: AddAppointmentsProps) => {
  const { id: userId } = useSelector((state: any) => state.user);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [staffs, setStaffs] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    services: [{ serviceName: "", price: 0 }],
    staffId: "",
    appointmentDate: "",
    paymentStatus: "pending",
    notes: "",
  });

  useEffect(() => {
    const fetchStaffs = async () => {
      try {
        const res = await api.get("/user/approved-staff");
        setStaffs(res.data.data);
      } catch (err) {
        console.error("Failed to fetch staffs", err);
      }
    };
    if (isOpen) fetchStaffs();
  }, [isOpen]);

  const totalAmount = formData.services.reduce(
    (sum, s) => sum + Number(s.price),
    0
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) {
      setFormData({ ...formData, customerPhone: value });
    }
  };

  const handleServiceChange = (index: number, field: string, value: string | number) => {
    const newServices = [...formData.services];
    newServices[index] = { ...newServices[index], [field]: value };
    setFormData({ ...formData, services: newServices });
  };

  const addServiceField = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { serviceName: "", price: 0 }],
    });
  };

  const removeServiceField = (index: number) => {
    const newServices = formData.services.filter((_, i) => i !== index);
    setFormData({ ...formData, services: newServices });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.customerPhone.length !== 10) return toast.error("Phone number must be exactly 10 digits");
    if (!formData.staffId) return toast.error("Please select a staff member");

    setLoading(true);
    try {
      const payload = { ...formData, totalAmount, addedBy: userId };
      await api.post("/appointments", payload);
      toast.success("Appointment booked successfully!");
      onRefresh();
      setIsOpen(false);
      setFormData({
        customerName: "",
        customerPhone: "",
        services: [{ serviceName: "", price: 0 }],
        staffId: "",
        appointmentDate: "",
        paymentStatus: "pending",
        notes: "",
      });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-8 pb-4 bg-primary/[0.02] border-b border-primary/5">
          <div className="space-y-1">
            <DialogTitle className="text-3xl font-black tracking-tight flex items-center gap-2">
              <Calendar className="w-8 h-8 text-primary" />
              Book Session
            </DialogTitle>
            <DialogDescription className="text-sm font-medium italic text-muted-foreground/60">
              Secure a slot in the service registry for your client.
            </DialogDescription>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <ScrollArea className="max-h-[60vh] px-8 py-6">
            <div className="space-y-8">
              <CustomerInfoForm 
                formData={formData} 
                handlePhoneChange={handlePhoneChange} 
                handleChange={handleChange} 
              />

              <ServiceSelectionForm 
                services={formData.services}
                addServiceField={addServiceField}
                removeServiceField={removeServiceField}
                handleServiceChange={handleServiceChange}
              />

              <Separator className="bg-primary/5" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <Label htmlFor="appointmentDate" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    Schedule Time
                  </Label>
                  <Input
                    id="appointmentDate"
                    type="datetime-local"
                    name="appointmentDate"
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary/20 font-medium"
                    onChange={handleChange}
                    value={formData.appointmentDate}
                    required
                  />
                </div>
                <div className="space-y-2.5">
                  <Label htmlFor="staffId" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    Assign To Staff
                  </Label>
                  <Select 
                    value={formData.staffId} 
                    onValueChange={(val) => setFormData({ ...formData, staffId: val })}
                  >
                    <SelectTrigger className="h-11 bg-muted/30 border-none focus:ring-primary/20">
                      <SelectValue placeholder="Select specialist..." />
                    </SelectTrigger>
                    <SelectContent>
                      {staffs.map((staff) => (
                        <SelectItem key={staff._id} value={staff._id}>
                          {staff.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2.5">
                <Label htmlFor="notes" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Notebook className="w-3.5 h-3.5" />
                  Technical Notes
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Special instructions or customer allergies..."
                  className="h-28 resize-none bg-muted/30 border-none focus-visible:ring-primary/20 text-sm py-4"
                  onChange={handleChange}
                  value={formData.notes}
                />
              </div>
            </div>
          </ScrollArea>

          <div className="p-8 border-t bg-primary/[0.01] backdrop-blur-md">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3.5 bg-primary/10 rounded-2xl shadow-inner group transition-colors hover:bg-primary/20">
                  <CreditCard className="w-7 h-7 text-primary transition-transform group-hover:scale-110" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black text-muted-foreground/60 tracking-[0.2em] leading-tight">Investment Total</span>
                  <span className="text-4xl font-black text-primary tracking-tighter">Rs.{totalAmount.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="flex-1 sm:flex-none font-bold uppercase tracking-widest text-[10px] h-12">
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="flex-1 sm:flex-none min-w-[180px] h-12 font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/30">
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Confirm Booking"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddAppointments;