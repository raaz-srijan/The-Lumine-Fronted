import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export const CategorySkeleton = () => {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <TableRow key={i} className="hover:bg-transparent">
          <TableCell className="pl-6 py-4">
            <Skeleton className="h-6 w-48" />
          </TableCell>
          <TableCell className="hidden md:table-cell py-4">
            <Skeleton className="h-4 w-full max-w-[400px]" />
          </TableCell>
          <TableCell className="pr-6 text-right py-4">
            <Skeleton className="h-8 w-8 ml-auto rounded-md" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
};
