import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/axios";
import { CheckCircle2, XCircle, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const VerifyEmail = () => {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await api.get(`/auth/verify/${token}`);
        setStatus("success");
        setMessage(res.data.message || "Your email has been verified successfully!");
      } catch (err: any) {
        const backendMessage = err.response?.data?.message || "";
        if (backendMessage.toLowerCase().includes("already verified")) {
          setStatus("success");
          setMessage("Your email is already verified. You can proceed to the dashboard.");
        } else {
          setStatus("error");
          setMessage(backendMessage || "Verification failed. The link may be invalid or expired.");
        }
      }
    };

    if (token) {
      verifyToken();
    }
  }, [token]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-background to-background p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none" />
      
      <Card className="w-full max-w-md border-none bg-background/40 backdrop-blur-xl shadow-2xl shadow-emerald-500/5 overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
        
        <CardHeader className="text-center pt-10">
          <div className="mx-auto mb-6 w-20 h-20 rounded-3xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-inner">
            <ShieldCheck className="w-10 h-10 text-emerald-500" />
          </div>
          <CardTitle className="text-3xl font-black tracking-tight text-foreground uppercase">
            {status === "loading" ? "Validating..." : "The Lumine"}
          </CardTitle>
          <CardDescription className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground/60 mt-2 italic">
            Identity Verification Registry
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-12 px-10">
          <div className="flex flex-col items-center justify-center min-h-[160px] text-center space-y-6">
            {status === "loading" && (
              <div className="flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-500">
                <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
                <p className="text-sm font-medium text-muted-foreground italic">
                  Interrogating the security protocols...
                </p>
              </div>
            )}

            {status === "success" && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700 fill-mode-both">
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-foreground">Access Granted</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {message}
                  </p>
                </div>
                <Button asChild className="w-full h-12 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-500/20">
                  <Link to="/login" className="flex items-center justify-center gap-2">
                    Enter Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            )}

            {status === "error" && (
              <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700 fill-mode-both">
                <div className="mx-auto w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                  <XCircle className="w-8 h-8 text-destructive" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-foreground">Handshake Failed</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    {message}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Button asChild variant="outline" className="w-full h-12 font-black uppercase tracking-widest text-[10px] border-primary/10">
                    <Link to="/signup">Try Registering Again</Link>
                  </Button>
                  <Button asChild variant="ghost" className="w-full text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-emerald-500 transition-colors">
                    <Link to="/login">Back to Login</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyEmail;
