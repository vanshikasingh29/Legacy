'use client';

import { Bell, Search, User, Moon, Sun, Settings } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Search */}
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search memories, people, moments..."
            className="pl-10 bg-muted border-border focus-visible:ring-heritage-400 text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full text-foreground hover:bg-muted"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative rounded-full text-foreground hover:bg-muted">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-legacy-500 text-white text-xs">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-white dark:bg-[#1a1614] border-border">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Notifications</h3>
              </div>
              <div className="p-2">
                <div className="p-3 rounded-lg bg-muted mb-2">
                  <p className="font-medium text-foreground text-sm">New milestone added</p>
                  <p className="text-muted-foreground text-xs mt-1">You added &quot;First Job&quot; to your timeline</p>
                </div>
                <div className="p-3 rounded-lg hover:bg-muted transition-colors">
                  <p className="font-medium text-foreground text-sm">Memory unlocked</p>
                  <p className="text-muted-foreground text-xs mt-1">A time capsule message is now available</p>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 rounded-full px-2 hover:bg-muted">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://images.pexels.com/photo/220453/pexels-photo-220453.jpeg" />
                  <AvatarFallback className="bg-heritage-500 text-white">
                    JD
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground hidden md:block">John Doe</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-[#1a1614] border-border">
              <div className="p-3 border-b border-border">
                <p className="font-semibold text-foreground">John Doe</p>
                <p className="text-sm text-muted-foreground">john@example.com</p>
              </div>
              <div className="p-1.5">
                <DropdownMenuItem className="px-3 py-2 rounded-md cursor-pointer text-foreground hover:bg-muted">
                  <User className="mr-2 w-4 h-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="px-3 py-2 rounded-md cursor-pointer text-foreground hover:bg-muted">
                  <Settings className="mr-2 w-4 h-4" />
                  Settings
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator className="bg-border" />
              <div className="p-1.5">
                <DropdownMenuItem className="px-3 py-2 rounded-md cursor-pointer text-legacy-500 hover:bg-muted focus:text-legacy-500">
                  Sign out
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
