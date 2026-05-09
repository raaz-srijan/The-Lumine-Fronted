/* eslint-disable @typescript-eslint/no-explicit-any */
import { Shield,  Lock, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";

export const RoleCard = ({ role }: { role: any }) => {
  const isSystemRole = ['admin', 'owner'].includes(role.name.toLowerCase());

  return (
    <Card className="group flex flex-col hover:ring-2 hover:ring-primary/20 transition-all duration-500 shadow-sm border-primary/5 overflow-hidden">
      <CardHeader className="pb-3 flex-1 relative">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
            <Shield className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-2">
            {isSystemRole ? (
               <div className="flex items-center gap-1.5 text-blue-600 bg-blue-500/5 px-2.5 py-1 rounded-full border border-blue-500/10">
                  <Lock className="w-3 h-3" />
                  <span className="text-[9px] font-black uppercase tracking-wider">Locked</span>
               </div>
            ) : (
               <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-500/5 px-2.5 py-1 rounded-full border border-emerald-500/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-wider">Active</span>
               </div>
            )}
          </div>
        </div>
        
        <CardTitle className="capitalize text-2xl font-black tracking-tighter flex items-center gap-2 group-hover:text-primary transition-colors">
          {role.name}
        </CardTitle>
        <CardDescription className="line-clamp-2 mt-2 text-sm font-medium leading-relaxed italic">
          {role.description || "System level permissions and access controls."}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6 space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] opacity-60">
            <Lock className="w-3 h-3" /> Permissions Manifest
          </div>
          <div className="flex flex-wrap gap-1.5">
            {role.permissions?.slice(0, 6).map((perm: any, idx: number) => (
              <Badge key={idx} variant="secondary" className="bg-muted/50 text-muted-foreground border-none text-[9px] font-black uppercase tracking-tighter px-2">
                {typeof perm === 'object' ? perm.name : perm}
              </Badge>
            ))}
            {role.permissions?.length > 6 && (
              <Badge variant="outline" className="text-[9px] font-black uppercase border-dashed border-primary/30 text-primary">
                +{role.permissions.length - 6} More Scope
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t bg-muted/40 flex justify-between items-center group-hover:bg-primary/[0.03] transition-colors">
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-black uppercase tracking-widest">
          <Users className="w-4 h-4 opacity-40" /> <span>Standardized</span>
        </div>
        <Button variant="ghost" size="sm" asChild className="h-8 gap-2 font-black text-[10px] uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all">
          <Link to={`/roles/${role._id}`}>
            Configure <ArrowRight className="w-3 h-3" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
