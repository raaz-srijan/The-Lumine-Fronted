import { RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

interface RefreshBtnProps {
  onRefresh: () => void;
  isLoading: boolean;
}

const RefreshBtn = ({ onRefresh, isLoading }: RefreshBtnProps) => (
  <Button variant="outline" size="sm" onClick={onRefresh} disabled={isLoading}>
    <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
    Refresh
  </Button>
);

export default RefreshBtn;