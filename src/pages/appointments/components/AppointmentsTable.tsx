/* eslint-disable @typescript-eslint/no-explicit-any */
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Calendar as CalendarIcon, 
  Clock, 
} from "lucide-react";
import { format } from "date-fns";
import Pagination from "@/components/common/Pagination";
import { CompleteAppointmentDialog } from "./CompleteAppointmentDialog";

interface IAppointment {
  _id: string;
  customerName: string;
  customerPhone?: string;
  services: { serviceName: string; price: number }[];
  staffId: { name: string };
  totalAmount: number;
  appointmentDate: string;
  status: "pending" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid";
}

interface AppointmentsTableProps {
  appointments: IAppointment[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const AppointmentsTable = ({ 
  appointments, 
  loading, 
  currentPage, 
  totalPages, 
  onPageChange 
}: AppointmentsTableProps) => {
  return (
    <div className="space-y-4">
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Staff</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="text-right pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6"><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                  <TableCell className="text-right pr-6"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : appointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-48 text-center">
                   <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                      <CalendarIcon className="w-8 h-8 opacity-20" />
                      <p className="italic text-sm">No scheduled appointments found.</p>
                   </div>
                </TableCell>
              </TableRow>
            ) : (
              appointments.map((appt) => (
                <TableRow key={appt._id} className="group hover:bg-primary/[0.02] transition-colors border-l-4 border-l-transparent hover:border-l-primary">
                  <TableCell className="pl-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm tracking-tight capitalize group-hover:text-primary transition-colors">{appt.customerName}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{appt.customerPhone || "Unlisted Contact"}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {appt.services.map((s, i) => (
                        <Badge key={i} variant="secondary" className="text-[9px] py-0 px-1.5 font-black uppercase tracking-tighter bg-muted/50">
                          {s.serviceName}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex items-center gap-2">
                       <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] text-primary font-black uppercase">
                          {appt.staffId?.name?.charAt(0) || "S"}
                       </div>
                       <span className="text-xs font-bold text-muted-foreground tracking-tight">{appt.staffId?.name || "Unassigned"}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5 font-black text-sm tracking-tighter">
                        {format(new Date(appt.appointmentDate), "MMM dd, yyyy")}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-black uppercase text-muted-foreground tracking-widest">
                        <Clock className="w-3 h-3" />
                        {format(new Date(appt.appointmentDate), "hh:mm a")}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 font-black text-sm">
                    Rs. {appt.totalAmount.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-5">
                     {appt.status === "completed" ? (
                        <div className="flex items-center gap-1.5 text-emerald-600">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                           <span className="text-[10px] font-black uppercase tracking-wider">Completed</span>
                        </div>
                     ) : appt.status === "cancelled" ? (
                        <div className="flex items-center gap-1.5 text-destructive">
                           <div className="w-1.5 h-1.5 rounded-full bg-destructive" />
                           <span className="text-[10px] font-black uppercase tracking-wider">Cancelled</span>
                        </div>
                     ) : (
                        <div className="flex items-center gap-1.5 text-amber-600">
                           <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                           <span className="text-[10px] font-black uppercase tracking-wider">Pending</span>
                        </div>
                     )}
                  </TableCell>
                  <TableCell className="py-5">
                    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full w-fit border ${appt.paymentStatus === 'paid' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-600' : 'bg-amber-500/5 border-amber-500/20 text-amber-600'}`}>
                      <span className="text-[9px] font-black uppercase tracking-widest">
                        {appt.paymentStatus}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-5 text-right pr-6">
                    {appt.status === "pending" && (
                      <CompleteAppointmentDialog 
                        appointment={appt} 
                        onSuccess={() => onPageChange(currentPage)}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {!loading && appointments.length > 0 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={onPageChange} 
        />
      )}
    </div>
  );
};
