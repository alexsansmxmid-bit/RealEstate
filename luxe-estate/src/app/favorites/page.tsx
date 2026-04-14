
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function FavoritesListScreen() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
<div>
<h1 className="text-3xl md:text-4xl font-bold text-nordic tracking-tight mb-2">Your Favorites</h1>
<p className="text-nordic/70">You have 4 saved properties waiting for you.</p>
</div>
<div className="flex items-center space-x-3">
<div className="relative group">
<button className="flex items-center space-x-2 bg-white px-4 py-2.5 rounded-lg text-sm font-medium text-nordic shadow-sm hover:shadow-md transition-all border border-transparent hover:border-mosque/30">
<span>Sort by: Date Added</span>
<span className="material-icons text-lg">keyboard_arrow_down</span>
</button>
</div>
<div className="flex bg-white rounded-lg p-1 shadow-sm">
<button className="p-1.5 rounded text-mosque bg-hintgreen">
<span className="material-icons text-xl">grid_view</span>
</button>
<button className="p-1.5 rounded text-nordic/40 hover:text-nordic/70">
<span className="material-icons text-xl">view_list</span>
</button>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
<div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full">
<div className="relative h-64 overflow-hidden">
<img alt="Modern white luxury villa with pool" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Modern villa exterior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXOQNT51Cz2cPdTVGyr6DA9NmaizRJT_h-GpzTk043U9D4hotjpBSgVzGQJS89IeUQQm02p6F4tIoZA5ly5H32xJSyPNjt6Ru47JtGsLLkxA4g8nr1i8SQL1_DvRvS80MIv_JwWavbMeqZBMWVuWIEhli6Z_iX5Iof9X5fRJ13-FIkx7Olyn43SXE8eWTb1JXrZyT-KKsb8KED9SZM-Hm07NfNn8i2xxoejNDgbf31R4RrRv6f8S4wULTE5k2DByf1GulIeuJYhdU"/>
<button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-mosque hover:bg-mosque hover:text-white transition-colors shadow-sm z-10">
<span className="material-icons text-xl block">favorite</span>
</button>
<div className="absolute bottom-3 left-3 bg-nordic/90 backdrop-blur-md px-3 py-1 rounded-md">
<span className="text-xs font-semibold text-white uppercase tracking-wider">New Listing</span>
</div>
</div>
<div className="p-5 flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h3 className="text-lg font-bold text-nordic">$1,250,000</h3>
<span className="text-xs font-medium px-2 py-1 rounded bg-hintgreen text-mosque">For Sale</span>
</div>
<p className="text-nordic/70 text-sm mb-4 line-clamp-1">4502 Ocean Drive, Miami Beach, FL</p>
<div className="flex items-center justify-between text-nordic/60 text-xs font-medium mb-6">
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bed</span>
<span>3 Beds</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bathtub</span>
<span>2 Baths</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">square_foot</span>
<span>2,100 sqft</span>
</div>
</div>
<div className="mt-auto">
<button className="w-full py-2.5 rounded-lg border border-mosque text-mosque font-medium text-sm hover:bg-mosque hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
<span>Book Visit</span>
<span className="material-icons text-base">arrow_forward</span>
</button>
</div>
</div>
</div>
<div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full">
<div className="relative h-64 overflow-hidden">
<img alt="Bright minimalist apartment living room with large windows" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Modern apartment interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEzaDlaEwOb5ECNflF9po6pcbh6xxqDLw1ACjN1_-TU8zn5te1vWWyi2QojAegmlvnLdt2SeFNhwG4PEa71oQXK1mltPoAL8AJwDGD88iJhG7uz7Y69d-wvETAmwlceOjwi4DUiHMmY1AjGXJsNMAN-ukGHfPG5v4lKk7FOzopHLzxhh-UA_jeyzVRIw8_ZxB2Nmtx-a4ghEjl1MoqdLkXtRtSQB6rUK7VHU4T3iB3aqjkyNbQrmcbQZuuGnwZNfroicYC4jsTdzM"/>
<button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-mosque hover:bg-mosque hover:text-white transition-colors shadow-sm z-10">
<span className="material-icons text-xl block">favorite</span>
</button>
</div>
<div className="p-5 flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h3 className="text-lg font-bold text-nordic">$850,000</h3>
<span className="text-xs font-medium px-2 py-1 rounded bg-hintgreen text-mosque">For Sale</span>
</div>
<p className="text-nordic/70 text-sm mb-4 line-clamp-1">88 Leonard St, New York, NY</p>
<div className="flex items-center justify-between text-nordic/60 text-xs font-medium mb-6">
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bed</span>
<span>2 Beds</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bathtub</span>
<span>2 Baths</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">square_foot</span>
<span>1,250 sqft</span>
</div>
</div>
<div className="mt-auto">
<button className="w-full py-2.5 rounded-lg border border-mosque text-mosque font-medium text-sm hover:bg-mosque hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
<span>Book Visit</span>
<span className="material-icons text-base">arrow_forward</span>
</button>
</div>
</div>
</div>
<div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full">
<div className="relative h-64 overflow-hidden">
<img alt="Modern house with dark wood siding surrounded by trees" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Countryside modern home" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4M_LEscGAiAHsBcCvimSItu37KUSVrg5wdWW2KmEoPAJpLPERpG1DXitxxRFxywtTw-JJbl1AdGHWnKxXb6e3APP_ZSHHMdgcXC7YHfqkXj-uwxSgH9AzC_eV5uXWWMDpFLK-EBedBs_bMfH9E2dZVOI8slg2Oiv-z9JmFlPPPqREZzSOKj1BBv-CL-pCwZFNWWRHHGjVaVsb10B5jIcRIfd87x5_Ca9NHReauVUQWmHBjogmwXsTmuwr-PAV3tjirbrTpereJT0"/>
<button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-mosque hover:bg-mosque hover:text-white transition-colors shadow-sm z-10">
<span className="material-icons text-xl block">favorite</span>
</button>
<div className="absolute bottom-3 left-3 bg-mosque/90 backdrop-blur-md px-3 py-1 rounded-md">
<span className="text-xs font-semibold text-white uppercase tracking-wider">Price Drop</span>
</div>
</div>
<div className="p-5 flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<div className="flex flex-col">
<h3 className="text-lg font-bold text-nordic">$2,100,000</h3>
<span className="text-xs text-red-500 line-through opacity-60">$2,250,000</span>
</div>
<span className="text-xs font-medium px-2 py-1 rounded bg-hintgreen text-mosque">For Sale</span>
</div>
<p className="text-nordic/70 text-sm mb-4 line-clamp-1">12 Willow Creek Rd, Aspen, CO</p>
<div className="flex items-center justify-between text-nordic/60 text-xs font-medium mb-6">
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bed</span>
<span>4 Beds</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bathtub</span>
<span>3.5 Baths</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">square_foot</span>
<span>3,400 sqft</span>
</div>
</div>
<div className="mt-auto">
<button className="w-full py-2.5 rounded-lg border border-mosque text-mosque font-medium text-sm hover:bg-mosque hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
<span>Book Visit</span>
<span className="material-icons text-base">arrow_forward</span>
</button>
</div>
</div>
</div>
<div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full">
<div className="relative h-64 overflow-hidden">
<img alt="Industrial style loft with brick walls and large windows" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Industrial loft interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxieqVhvRgO_B67HJht1BhYDTK6fGmz5EFFk4WgRKVJ0WSu_V_9Lfnwub8ej3nuZmqcIxNAAG35g3nYKKWmLZ38IoS94eXKI4skOzNOJmoxUKfyGuMZQkWzTKHCNc9wF4Wrxp5dRVM9RuXhiztmRtky0y8D2SXxUf0XnUVNzQVYEo5-dt2VaMeh1BvEYqwHE7kB1NVNJS-OLymEhuvIO-Y1u6OuSqxLgQrg4v2f-X9VbvqccW-24BCbjNCAKh2SebDbKIfOasH2e8"/>
<button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-mosque hover:bg-mosque hover:text-white transition-colors shadow-sm z-10">
<span className="material-icons text-xl block">favorite</span>
</button>
</div>
<div className="p-5 flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h3 className="text-lg font-bold text-nordic">$4,500/mo</h3>
<span className="text-xs font-medium px-2 py-1 rounded bg-blue-50 text-blue-800">For Rent</span>
</div>
<p className="text-nordic/70 text-sm mb-4 line-clamp-1">742 Evergreen Terrace, Seattle, WA</p>
<div className="flex items-center justify-between text-nordic/60 text-xs font-medium mb-6">
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bed</span>
<span>1 Bed</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">bathtub</span>
<span>1.5 Baths</span>
</div>
<div className="flex items-center gap-1">
<span className="material-icons text-mosque text-base">square_foot</span>
<span>950 sqft</span>
</div>
</div>
<div className="mt-auto">
<button className="w-full py-2.5 rounded-lg border border-mosque text-mosque font-medium text-sm hover:bg-mosque hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
<span>Schedule Tour</span>
<span className="material-icons text-base">calendar_today</span>
</button>
</div>
</div>
</div>
<div className="animate-pulse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 flex flex-col h-full opacity-60">
<div className="h-64 bg-slate-200 w-full"></div>
<div className="p-5 flex-1 flex flex-col">
<div className="flex justify-between items-center mb-4">
<div className="h-6 bg-slate-200 w-1/3 rounded"></div>
<div className="h-5 bg-slate-200 w-16 rounded"></div>
</div>
<div className="h-4 bg-slate-200 w-2/3 rounded mb-6"></div>
<div className="flex justify-between mb-8">
<div className="h-4 bg-slate-200 w-12 rounded"></div>
<div className="h-4 bg-slate-200 w-12 rounded"></div>
<div className="h-4 bg-slate-200 w-12 rounded"></div>
</div>
<div className="mt-auto">
<div className="h-10 bg-slate-200 w-full rounded-lg"></div>
</div>
</div>
</div>
<div className="group bg-hintgreen/30 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border-2 border-dashed border-mosque/30 hover:border-mosque flex flex-col h-full items-center justify-center min-h-[400px] cursor-pointer text-center p-6">
<div className="w-16 h-16 rounded-full bg-hintgreen flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<span className="material-icons text-mosque text-3xl">add</span>
</div>
<h3 className="text-xl font-bold text-nordic mb-2">Discover More</h3>
<p className="text-nordic/70 text-sm mb-6 max-w-[200px]">Find more properties that match your lifestyle.</p>
<button className="px-6 py-2.5 rounded-lg bg-mosque text-white font-medium text-sm shadow-lg shadow-mosque/30 hover:shadow-mosque/50 transition-all">
                    Browse Listings
                </button>
</div>
</div>
</main>
      <Footer />
    </>
  );
}
