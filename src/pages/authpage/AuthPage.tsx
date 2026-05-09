/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../lib/axios";
import { toast } from "sonner";
import { setUser } from "../../redux/userSlice";
import { useDispatch } from "react-redux";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { 
  Loader2, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";

interface AuthProps {
  type: "register" | "login";
}

const AuthPage = ({ type }: AuthProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (type === "register" && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const endpoint = type === "login" ? "/auth/login" : "/auth/register";
      const res = await api.post(endpoint, formData);

      dispatch(setUser(res.data.data));
      toast.success(res.data.message);
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-muted/30 p-4 md:p-8">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg mb-2">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Lumine Management</h1>
          <p className="text-muted-foreground">
            {type === "login" 
              ? "Welcome back! Please enter your details." 
              : "Create an account to start managing your business."}
          </p>
        </div>

        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">
              {type === "login" ? "Sign In" : "Register"}
            </CardTitle>
            <CardDescription>
              {type === "login" 
                ? "Enter your email and password to access your dashboard" 
                : "Fill in the details below to create your staff account"}
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              
              {type === "register" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="name"
                        name="name" 
                        placeholder="John Doe" 
                        className="pl-10"
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="phone"
                        name="phone" 
                        placeholder="1234567890" 
                        className="pl-10"
                        onChange={handleChange} 
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email"
                    name="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    className="pl-10"
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {type === "login" && (
                    <Button variant="link" size="sm" className="px-0 font-normal h-auto text-xs text-muted-foreground">
                      Forgot password?
                    </Button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password"
                    name="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10"
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              {type === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="confirmPassword"
                      name="confirmPassword" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10"
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full mt-4" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : (
                  <>
                    {type === "login" ? "Sign In" : "Create Account"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <div className="text-center text-sm text-muted-foreground ">
                {type === "login" ? (
                  <>
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-primary hover:underline font-semibold">
                      Sign Up
                    </Link>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary hover:underline font-semibold">
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </CardFooter>
          </form>
        </Card>

      </div>
    </div>
  );
};

export default AuthPage;