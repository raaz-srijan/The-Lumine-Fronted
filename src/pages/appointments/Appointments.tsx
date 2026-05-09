/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import api from "../../lib/axios";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AppointmentHeader } from "./components/AppointmentHeader";
import { AppointmentsTable } from "./components/AppointmentsTable";
import { AppointmentStats } from "./components/AppointmentStats";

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

const Appointments = () => {
  const [appointments, setAppointments] = useState<IAppointment[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchStats = async () => {
    try {
      const res = await api.get("/appointments/get-stats");
      setStats(res.data.data);
    } catch (err) {
      console.error("Failed to fetch appointment stats", err);
    }
  };

  const fetchAppointments = useCallback(async (page = currentPage) => {
    setLoading(true);
    try {
      const res = await api.get(`/appointments?page=${page}&limit=10`);
      setAppointments(res.data.data || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
      void fetchStats();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    void fetchAppointments(page);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchAppointments();
  }, [fetchAppointments]);

  return (
    <div className="space-y-6">
      <AppointmentHeader 
        onRefresh={() => fetchAppointments()} 
        loading={loading} 
      />

      <AppointmentStats stats={stats} />

      <Card className="shadow-sm border-none bg-background/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-black tracking-tight uppercase">Registry Schedule</CardTitle>
          <CardDescription className="text-xs italic">A complete list of upcoming and past appointments in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <AppointmentsTable 
            appointments={appointments}
            loading={loading}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Appointments;