/* eslint-disable @typescript-eslint/no-explicit-any */
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const RecentAppointmentsTable = ({ appointments }: { appointments: any[] }) => (
  <Table>
    <TableHeader>
      <TableRow className="bg-muted/50">
        <TableHead>Customer</TableHead>
        <TableHead>Service</TableHead>
        <TableHead>Staff</TableHead>
        <TableHead>Date</TableHead>
        <TableHead>Amount</TableHead>
        <TableHead className="text-right">Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {appointments.map((apt) => (
        <TableRow key={apt._id} className="group cursor-default">
          <TableCell className="font-medium capitalize">{apt.customerName}</TableCell>
          <TableCell className="text-xs">
            {apt.services.map((s: any) => s.serviceName).join(", ")}
          </TableCell>
          <TableCell>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">
                {apt.staffId?.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs">{apt.staffId?.name}</span>
            </div>
          </TableCell>
          <TableCell className="text-xs text-muted-foreground">
            {format(new Date(apt.appointmentDate), "MMM dd, hh:mm a")}
          </TableCell>
          <TableCell className="font-semibold text-xs">Rs.{apt.totalAmount}</TableCell>
          <TableCell className="text-right">
            <Badge 
              variant={apt.status === "completed" ? "default" : apt.status === "cancelled" ? "destructive" : "secondary"}
              className="capitalize text-[10px] px-1.5 py-0"
            >
              {apt.status}
            </Badge>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);