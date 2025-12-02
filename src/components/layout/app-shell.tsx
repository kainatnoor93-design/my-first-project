'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { BookOpen, Bot, CalendarDays, Gem, History, Home, LogOut, PackagePlus, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '../logo';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/medications', label: 'Medications', icon: PackagePlus },
  { href: '/store', label: 'Store', icon: ShoppingCart },
  { href: '/guides', label: 'Guides & Books', icon: BookOpen },
  { href: '/appointments', label: 'Appointments', icon: CalendarDays },
  { href: '/history', label: 'History', icon: History },
  { href: '/tools', label: 'Tools', icon: Bot },
  { href: '/premium', label: 'Premium', icon: Gem },
];

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
       <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
}


export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    if (auth) {
      try {
        await signOut(auth);
        router.push('/login');
      } catch (error) {
        console.error('Error signing out:', error);
      }
    }
  };
  
  if (pathname === '/login') {
    return <>{children}</>;
  }


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between p-2">
            <Logo />
            <SidebarTrigger className="md:hidden"/>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
         <SidebarFooter>
          <div className="flex items-center gap-2 p-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.photoURL || ""} data-ai-hint="person face" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm w-full overflow-hidden">
                <span className="font-semibold text-foreground truncate">{user?.isAnonymous ? 'Anonymous User' : (user?.displayName || 'User')}</span>
                <span className="text-muted-foreground truncate">{user?.uid}</span>
            </div>
             <ThemeToggle />
             <SidebarMenuButton variant="ghost" size="icon" className="shrink-0 h-8 w-8" onClick={handleSignOut} tooltip={{children: 'Sign Out', side: 'right'}}>
                <LogOut />
             </SidebarMenuButton>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <PrivateRoute>
          {children}
        </PrivateRoute>
      </SidebarInset>
    </SidebarProvider>
  );
}
