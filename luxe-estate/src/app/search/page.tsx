import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import SearchSort from './SearchSort';

export const dynamic = 'force-dynamic';

export default async function SearchListingsScreen({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
  const supabase = await createClient();
  const params = await searchParams;

  const location = params.location || '';
  const minPrice = params.min_price || '';
  const maxPrice = params.max_price || '';
  const bedrooms = params.bedrooms || '';
  const sort = params.sort || 'newest';

  // Build Supabase Query dynamically
  let query = supabase.from('properties').select('*');

  if (location) {
    // Basic ilike search for city or address
    query = query.or(`city.ilike.%${location}%,address.ilike.%${location}%`);
  }
  if (minPrice) query = query.gte('price', parseInt(minPrice.replace(/\D/g, '')));
  if (maxPrice) query = query.lte('price', parseInt(maxPrice.replace(/\D/g, '')));
  if (bedrooms && bedrooms !== 'Any' && parseInt(bedrooms) > 0) {
    query = query.gte('bedrooms', parseInt(bedrooms));
  }

  if (sort === 'price_asc') query = query.order('price', { ascending: true });
  else if (sort === 'price_desc') query = query.order('price', { ascending: false });
  else query = query.order('created_at', { ascending: false });

  const { data: properties } = await query;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-900">
      <Navbar />
      
      {/* ── Main Layout ── */}
      <main className="flex-1 flex flex-col md:flex-row max-w-[1400px] w-full mx-auto">
        
        {/* ── Left Sidebar (Filters) ── */}
        <aside className="w-full md:w-80 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex-shrink-0 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto hidden md:block hide-scroll">
          <div className="p-6">
            <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white mb-8">Filters</h1>
            
            <form action="/search" method="GET" className="space-y-8">
              <section>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Location</label>
                <div className="relative group">
                  <span className="material-icons absolute left-3 top-2.5 text-gray-400 text-sm group-focus-within:text-primary transition-colors">location_on</span>
                  <input name="location" defaultValue={location} className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="City, neighborhood..." type="text" />
                </div>
              </section>

              <section>
                <div className="flex justify-between items-end mb-3">
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price Range</label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded-lg border border-gray-200 dark:border-gray-800">
                    <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Min Price</label>
                    <div className="flex items-center">
                      <span className="text-gray-400 mr-1 text-sm">$</span>
                      <input name="min_price" defaultValue={minPrice} className="w-full bg-transparent border-0 p-0 text-gray-900 dark:text-white font-medium focus:ring-0 text-sm outline-none" type="text" placeholder="0" />
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded-lg border border-gray-200 dark:border-gray-800">
                    <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Max Price</label>
                    <div className="flex items-center">
                      <span className="text-gray-400 mr-1 text-sm">$</span>
                      <input name="max_price" defaultValue={maxPrice} className="w-full bg-transparent border-0 p-0 text-gray-900 dark:text-white font-medium focus:ring-0 text-sm outline-none" type="text" placeholder="5000000" />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-2 rounded-lg border border-gray-200 dark:border-gray-800">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 ml-2">Bedrooms (Min)</span>
                  <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-md p-1 shadow-sm">
                    <input name="bedrooms" defaultValue={bedrooms} type="number" min="0" max="10" className="w-16 text-center bg-transparent border-0 p-0 text-gray-900 dark:text-white font-medium focus:ring-0 text-sm outline-none" placeholder="Any" />
                  </div>
                </div>
              </section>
              
              {/* Hidden input to preserve sort across filtering */}
              <input type="hidden" name="sort" value={sort} />
              
              <div className="flex flex-col gap-2">
                <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white py-2.5 rounded-lg font-medium transition-all shadow-md">
                  Apply Filters
                </button>
                <Link href="/search" className="w-full bg-transparent border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 py-2.5 rounded-lg font-medium transition-all flex items-center justify-center text-sm">
                  Clear Filters
                </Link>
              </div>
            </form>
          </div>
        </aside>

        {/* ── Right Content (Properties Grid) ── */}
        <section className="flex-1 p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Real Estate Listings</h2>
              <p className="text-nordic-muted text-sm mt-1">Showing {properties?.length || 0} properties</p>
            </div>
            
            <SearchSort />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties?.map((prop) => (
              <Link href={`/property/${prop.id}`} key={prop.id} className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer h-full flex flex-col border border-gray-100 dark:border-gray-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={prop.images?.[0]} alt={prop.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/50 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark shadow-sm">
                    <span className="material-icons text-lg">favorite_border</span>
                  </button>
                  <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded shadow-sm ${prop.price < 10000 ? 'bg-mosque' : 'bg-nordic-dark'}`}>
                    {prop.price < 10000 ? 'FOR RENT' : 'FOR SALE'}
                  </div>
                  {prop.is_premium && (
                    <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                      <span className="material-icons text-[10px]">star</span> Premium
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
                      ${Number(prop.price).toLocaleString()}{prop.price < 10000 ? <span className="text-sm font-normal text-nordic-muted">/mo</span> : ''}
                    </h3>
                  </div>
                  <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1">{prop.title}</h4>
                  <p className="text-nordic-muted text-xs mb-4">{prop.address}, {prop.city}</p>
                  
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-[14px] text-mosque/80">king_bed</span> {prop.bedrooms}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-[14px] text-mosque/80">bathtub</span> {prop.bathrooms}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-[14px] text-mosque/80">square_foot</span> {prop.sq_meters}m²
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {(!properties || properties.length === 0) && (
            <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
              <span className="material-icons text-4xl text-gray-300 dark:text-gray-600 mb-2">real_estate_agent</span>
              <p className="text-nordic-muted">No properties found matching your criteria.</p>
            </div>
          )}

          {properties && properties.length > 0 && (
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50">
                  <span className="material-icons text-sm">chevron_left</span>
                </button>
                <button className="w-10 h-10 rounded-lg bg-primary text-white font-medium flex items-center justify-center">1</button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center">2</button>
                <button className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <span className="material-icons text-sm">chevron_right</span>
                </button>
              </nav>
            </div>
          )}
        </section>

      </main>
      <Footer />
    </div>
  );
}
