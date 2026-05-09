import RefreshBtn from "@/components/common/RefreshBtn";
import AddAppointments from "./AddAppointments";

interface AppointmentHeaderProps {
  onRefresh: () => void;
  loading: boolean;
}

export const AppointmentHeader = ({ onRefresh, loading }: AppointmentHeaderProps) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Appointments</h1>
        <p className="text-muted-foreground italic text-sm">Schedule and monitor client bookings and service history.</p>
      </div>
      <div className="flex gap-2">
        <RefreshBtn 
          onRefresh={onRefresh} 
          isLoading={loading} 
        />
        <AddAppointments onRefresh={onRefresh} />
      </div>
    </div>
  );
};
