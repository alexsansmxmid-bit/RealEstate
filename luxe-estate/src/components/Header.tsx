import Link from 'next/link';
import { Search, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tighter text-teal-900 dark:text-teal-400">
            LuxeEstate
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="text-teal-600 dark:text-teal-400 underline underline-offset-4 decoration-2">
              Buy
            </Link>
            <Link href="/rent" className="hover:text-foreground transition-colors">
              Rent
            </Link>
            <Link href="/sell" className="hover:text-foreground transition-colors">
              Sell
            </Link>
            <Link href="/saved" className="hover:text-foreground transition-colors">
              Saved Homes
            </Link>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex rounded-full">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          
          <Button variant="ghost" size="icon" className="relative rounded-full">
            <Bell className="h-5 w-5" />
            <Badge className="absolute top-1 right-1 h-3 w-3 p-0 flex items-center justify-center bg-teal-600 rounded-full border-2 border-background" />
            <span className="sr-only">Notifications</span>
          </Button>

          <Avatar className="h-9 w-9 border cursor-pointer hover:opacity-80 transition-opacity">
            <AvatarImage src="https://github.com/shadcn.png" alt="@user" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
