import Image from 'next/image';
import { Heart, MapPin, BedDouble, Bath, SquareFunction } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  variant?: 'featured' | 'market';
}

export function PropertyCard({ property, variant = 'market' }: PropertyCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Card className={`group overflow-hidden relative cursor-pointer flex flex-col transition-all hover:shadow-lg hover:-translate-y-1 ${isFeatured ? 'col-span-1' : ''}`}>
      {/* Image Cover */}
      <div className={`relative w-full overflow-hidden ${isFeatured ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/3]'}`}>
        <img
          src={property.images[0]}
          alt={property.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.tags.map(tag => (
            <Badge 
              key={tag} 
              variant="secondary" 
              className={`font-semibold tracking-wide text-[10px] uppercase shadow-md ${
                tag === 'EXCLUSIVE' || tag === 'FOR SALE' 
                  ? 'bg-teal-600 hover:bg-teal-700 text-white border-0' 
                  : tag === 'FOR RENT' 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white border-0'
                    : 'bg-white/90 text-foreground hover:bg-white'
              }`}
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-red-500 rounded-full transition-colors h-9 w-9"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      <CardContent className={`flex-1 flex flex-col p-5 gap-3`}>
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            <h3 className={`font-serif font-bold ${isFeatured ? 'text-2xl' : 'text-lg'} text-foreground line-clamp-1`}>
              {property.title}
            </h3>
            <div className="flex items-center text-muted-foreground text-sm">
              <MapPin className="mr-1 h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{property.address}</span>
            </div>
          </div>
          <div className={`font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap ${isFeatured ? 'text-2xl' : 'text-lg'}`}>
            {property.priceDisplay}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 border-t border-border/50 bg-muted/20 flex gap-4 text-sm text-muted-foreground mt-auto">
        <TooltipProvider>
          <div className="flex items-center gap-1.5 flex-1 justify-center py-2">
            <Tooltip>
              <TooltipTrigger>
                <div className="flex items-center gap-1.5 cursor-help">
                  <BedDouble className="h-4 w-4" />
                  <span className="font-semibold text-foreground">{property.beds}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>Beds</TooltipContent>
            </Tooltip>
          </div>
          <div className="w-[1px] bg-border my-2" />
          <div className="flex items-center gap-1.5 flex-1 justify-center py-2">
            <Tooltip>
              <TooltipTrigger>
                <div className="flex items-center gap-1.5 cursor-help">
                  <Bath className="h-4 w-4" />
                  <span className="font-semibold text-foreground">{property.baths}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>Baths</TooltipContent>
            </Tooltip>
          </div>
          <div className="w-[1px] bg-border my-2" />
          <div className="flex items-center gap-1.5 flex-1 justify-center py-2">
            <Tooltip>
              <TooltipTrigger>
                <div className="flex items-center gap-1.5 cursor-help">
                  <SquareFunction className="h-4 w-4" />
                  <span className="font-semibold text-foreground">{property.sqft.toLocaleString('en-US')}</span>
                  <span className="text-xs">sqft</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>Area</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
