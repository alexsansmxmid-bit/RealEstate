import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';

export const dynamic = 'force-dynamic';

export default async function HomeDiscoverScreen() {
  const supabase = await createClient();

  // Fetch collections
  const { data: featuredProperties } = await supabase
    .from('properties')
    .select('*')
    .eq('is_premium', true)
    .limit(2);

  const { data: newProperties } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(4);

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <section className="py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark dark:text-white leading-tight">
              Find your{' '}
              <span className="relative inline-block">
                <span className="relative z-10 font-medium">sanctuary</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
              </span>
              .
            </h1>
            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">
                  search
                </span>
              </div>
              <input
                className="block w-full pl-12 pr-4 py-4 rounded-xl border-none bg-white dark:bg-white/5 text-nordic-dark dark:text-white shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white dark:focus:bg-white/10 transition-all text-lg"
                placeholder="Search by city, neighborhood, or address..."
                type="text"
              />
              <Link href="/search" className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
                Search
              </Link>
            </div>
            <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-nordic-dark text-white text-sm font-medium shadow-lg shadow-nordic-dark/10 transition-transform hover:-translate-y-0.5">
                All
              </button>
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5">
                House
              </button>
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5">
                Apartment
              </button>
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5">
                Villa
              </button>
              <button className="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5">
                Penthouse
              </button>
              <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
              <Link href="/search" className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <span className="material-icons text-base">tune</span> Filters
              </Link>
            </div>
          </div>
        </section>
        
        {/* Featured Collections */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Featured Collections</h2>
              <p className="text-nordic-muted mt-1 text-sm">Curated properties for the discerning eye.</p>
            </div>
            <Link className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity" href="/search">
              View all <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProperties?.map((prop) => (
              <Link href={`/property/${prop.id}`} key={prop.id} className="group relative rounded-xl overflow-hidden shadow-soft bg-white dark:bg-white/5 cursor-pointer block">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img src={prop.images?.[0]} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white">
                    {prop.is_premium ? 'Exclusive' : 'Premium'}
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center text-nordic-dark hover:bg-mosque hover:text-white transition-all">
                    <span className="material-icons text-xl">favorite_border</span>
                  </button>
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                </div>
                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-medium text-nordic-dark dark:text-white group-hover:text-mosque transition-colors">{prop.title}</h3>
                      <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
                        <span className="material-icons text-sm">place</span> {prop.city}, {prop.state}
                      </p>
                    </div>
                    <span className="text-xl font-semibold text-mosque dark:text-primary">
                      ${Number(prop.price).toLocaleString()}{prop.price < 10000 ? '/mo' : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5 dark:border-white/10">
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <span className="material-icons text-lg">king_bed</span> {prop.bedrooms} Beds
                    </div>
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <span className="material-icons text-lg">bathtub</span> {prop.bathrooms} Baths
                    </div>
                    <div className="flex items-center gap-2 text-nordic-muted text-sm">
                      <span className="material-icons text-lg">square_foot</span> {prop.sq_meters} m²
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
        
        {/* New in Market */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">New in Market</h2>
              <p className="text-nordic-muted mt-1 text-sm">Fresh opportunities added this week.</p>
            </div>
            <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
              <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">All</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">Buy</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">Rent</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newProperties?.map((prop) => (
              <Link href={`/property/${prop.id}`} key={prop.id} className="bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={prop.images?.[0]} alt={prop.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/50 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark">
                    <span className="material-icons text-lg">favorite_border</span>
                  </button>
                  <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded ${prop.price < 10000 ? 'bg-mosque/90' : 'bg-nordic-dark/90'}`}>
                    {prop.price < 10000 ? 'FOR RENT' : 'FOR SALE'}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
                      ${Number(prop.price).toLocaleString()}{prop.price < 10000 ? <span className="text-sm font-normal text-nordic-muted">/mo</span> : ''}
                    </h3>
                  </div>
                  <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1">{prop.title}</h4>
                  <p className="text-nordic-muted text-xs mb-4">{prop.address}, {prop.city}</p>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-sm text-mosque/80">king_bed</span> {prop.bedrooms}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-sm text-mosque/80">bathtub</span> {prop.bathrooms}
                    </div>
                    <div className="flex items-center gap-1 text-nordic-muted text-xs">
                      <span className="material-icons text-sm text-mosque/80">square_foot</span> {prop.sq_meters}m²
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/search" className="inline-block px-8 py-3 bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 hover:border-mosque hover:text-mosque text-nordic-dark dark:text-white font-medium rounded-lg transition-all hover:shadow-md">
              Load more properties
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
