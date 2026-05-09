/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useMemo } from "react";
import { logout } from "../redux/userSlice";
import {
  LayoutDashboard,
  Calendar,
  Package,
  Tags,
  Users,
  LogOut,
  UserCog,
  KeyRound,
  ShieldCheck,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { ModeToggle } from "./mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ConfirmDialog from "./common/ConfirmDialog";

interface MenuItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

const Layout = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const role = user?.role?.toLowerCase();
  const isAdminOrOwner = role === "admin" || role === "owner";

  const staffItems: MenuItem[] = [
    { name: "Overview", path: "/staff-dashboard", icon: LayoutDashboard },
    { name: "Appointments", path: "/appointments", icon: Calendar },
    { name: "Inventory", path: "/inventory", icon: Package },
    { name: "Categories", path: "/categories", icon: Tags },
  ];

  const adminItems: MenuItem[] = [
    { name: "Analytics", path: "/dashboard", icon: LayoutDashboard },
    { name: "Appointments", path: "/appointments", icon: Calendar },
    { name: "Inventory", path: "/inventory", icon: Package },
    { name: "Categories", path: "/categories", icon: Tags },
  ];

  const managementItems: MenuItem[] = [
    { name: "Team Members", path: "/users", icon: Users },
    { name: "Security Roles", path: "/roles", icon: UserCog },
    { name: "Permissions", path: "/permissions", icon: KeyRound },
  ];

  const menuToShow = useMemo(
    () => (isAdminOrOwner ? adminItems : staffItems),
    [role, isAdminOrOwner],
  );

  const currentPathName =
    [...staffItems, ...adminItems, ...managementItems].find(
      (item) => item.path === location.pathname,
    )?.name || "Dashboard";

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background font-sans tracking-tight">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r border-border/50"
        >
          <SidebarHeader className="h-16 flex items-center px-4 border-b border-border/40">
            <Link
              to="/"
              className="flex items-center gap-3 transition-opacity hover:opacity-80"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-primary/40 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold shadow-md">
                  L
                </div>
              </div>
              <span className="font-bold text-xl tracking-tighter group-data-[collapsible=icon]:hidden">
                Lumine<span className="text-primary">.</span>
              </span>
            </Link>
          </SidebarHeader>

          <SidebarContent className="px-2">
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground/60 mb-2">
                Workspace
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuToShow.map((item) => {
                    const active = location.pathname === item.path;
                    return (
                      <SidebarMenuItem key={item.path}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          tooltip={item.name}
                          className={`relative h-10 transition-all duration-200 ${active ? "bg-primary/5 font-semibold text-primary" : "hover:bg-muted/50"}`}
                        >
                          <Link to={item.path}>
                            <item.icon
                              className={`w-5 h-5 ${active ? "text-primary" : "text-muted-foreground"}`}
                            />
                            <span>{item.name}</span>
                            {active && (
                              <div className="absolute left-0 w-1 h-5 bg-primary rounded-r-full" />
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {isAdminOrOwner && (
              <SidebarGroup className="mt-4">
                <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground/60 mb-2">
                  Management
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {managementItems.map((item) => {
                      const active = location.pathname === item.path;
                      return (
                        <SidebarMenuItem key={item.path}>
                          <SidebarMenuButton
                            asChild
                            isActive={active}
                            tooltip={item.name}
                            className={`h-10 transition-all ${active ? "bg-primary/5 font-semibold text-primary" : "hover:bg-muted/50"}`}
                          >
                            <Link to={item.path}>
                              <item.icon
                                className={`w-5 h-5 ${active ? "text-primary" : "text-muted-foreground"}`}
                              />
                              <span>{item.name}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-border/40 bg-muted/5">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === "/profile"}
                  className="h-14 p-2 rounded-xl hover:bg-background shadow-sm border border-transparent hover:border-border transition-all"
                >
                  <Link to="/profile">
                    <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {user?.name?.substring(0, 2).toUpperCase() || "US"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left ml-1 group-data-[collapsible=icon]:hidden">
                      <span className="truncate font-bold text-sm">
                        {user?.name || "User"}
                      </span>
                      <span className="truncate text-[9px] text-muted-foreground uppercase flex items-center gap-1 font-medium">
                        {isAdminOrOwner ? (
                          <ShieldCheck className="w-2.5 h-2.5 text-primary" />
                        ) : (
                          <Settings className="w-2.5 h-2.5" />
                        )}
                        {user?.role || "Staff"}
                      </span>
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem className="mt-2">
                <SidebarMenuButton
                  onClick={() => setShowLogoutDialog(true)}
                  className="h-10 text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors cursor-pointer rounded-lg"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium">Log out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col relative overflow-hidden bg-background">
          <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="h-9 w-9 hover:bg-muted" />
              <div className="h-5 w-px bg-border/60 hidden sm:block" />
              <nav className="hidden sm:flex items-center gap-2 text-sm font-medium">
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Lumine
                </Link>
                <span className="text-muted-foreground/40 font-light">/</span>
                <span className="text-foreground tracking-tight">
                  {currentPathName}
                </span>
              </nav>
            </div>

            <ModeToggle />
          </header>

          <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-gradient-to-b from-muted/20 to-background">
            <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-700">
              <Outlet />
            </div>
          </div>
        </main>
      </div>

      <ConfirmDialog
        isOpen={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={() => dispatch(logout())}
        title="Sign Out"
        description="Are you sure you want to end your current session?"
        confirmText="Sign Out"
        variant="destructive"
      />
    </SidebarProvider>
  );
};

export default Layout;
