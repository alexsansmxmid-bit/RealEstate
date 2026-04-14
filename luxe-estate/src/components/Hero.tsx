import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const categories = ['All', 'House', 'Apartment', 'Villa', 'Penthouse'];

export function Hero() {
  return (
    <section className="relative w-full py-20 lg:py-32 flex flex-col items-center justify-center bg-muted/30">
      <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-foreground max-w-3xl">
          Find your{' '}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">sanctuary.</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-teal-200/60 dark:bg-teal-900/60 -z-10 rounded-sm transform skew-x-12" />
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-[600px]">
          Discover premium properties curated for the discerning eye.
        </p>

        {/* Search Bar Container */}
        <div className="w-full max-w-2xl mt-8">
          <div className="relative flex items-center w-full h-14 rounded-full bg-background border shadow-sm px-2 focus-within:ring-2 focus-within:ring-teal-500/50 transition-all">
            <Search className="h-5 w-5 text-muted-foreground ml-3 mr-2" />
            <Input 
              type="text" 
              placeholder="Search by city, neighborhood, or address..." 
              className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent h-full text-base"
            />
            <Button className="rounded-full bg-teal-600 hover:bg-teal-700 text-white px-6 h-10">
              Search
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-6 w-full max-w-3xl">
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "outline"}
              className={`${
                index === 0 
                  ? "bg-foreground text-background hover:bg-foreground/90" 
                  : "bg-background text-foreground hover:bg-muted"
              } rounded-full px-6 transition-colors`}
            >
              {category}
            </Button>
          ))}
          
          <div className="w-[1px] h-8 bg-border mx-2 hidden sm:block" />
          
          <Button variant="outline" className="rounded-full bg-background gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>
    </section>
  );
}
