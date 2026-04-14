"use client";

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

export default function AddEditPropertyForm() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    status: 'for-sale', // Mock field, not in DB exactly but can infer price > 10000
    type: 'apartment',  // Mock field
    description: '',
    address: '',
    city: '',
    state: '',
    bedrooms: '3',
    bathrooms: '2',
    garage: '1',
    sq_meters: '',
    year: '',
    imagesStr: '', // comma separated url string
    amenities: [] as string[]
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleAmenityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => {
      if (checked) return { ...prev, amenities: [...prev.amenities, name] };
      return { ...prev, amenities: prev.amenities.filter(a => a !== name) };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Basic validation
      if (!formData.title || !formData.price || !formData.address || !formData.city) {
         throw new Error("Please fill in all required fields marked with *");
      }

      const slug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 10000);
      const imagesArray = formData.imagesStr.split(',').map(url => url.trim()).filter(url => url.length > 0);

      const priceNum = parseFloat(formData.price) || 0;
      
      const newProperty = {
        title: formData.title,
        slug: slug,
        price: priceNum,
        description: formData.description,
        address: formData.address,
        city: formData.city,
        state: formData.state || 'TX',
        bedrooms: parseInt(formData.bedrooms) || 0,
        bathrooms: parseInt(formData.bathrooms) || 0,
        garage: parseInt(formData.garage) || 0,
        sq_meters: parseInt(formData.sq_meters) || 0,
        images: imagesArray,
        amenities: formData.amenities,
        is_premium: false,
        is_new: true,
      };

      const { error: dbError } = await supabase.from('properties').insert([newProperty]);

      if (dbError) throw dbError;

      // Navigate back to dashboard with success
      router.push('/admin/dashboard?success=1');
      router.refresh();

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while saving the property.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 dark:border-gray-800 pb-8">
          <div className="space-y-4">
            <nav aria-label="Breadcrumb" className="flex">
              <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sf-pro">
                <li><button onClick={() => router.push('/admin/dashboard')} className="hover:text-mosque transition-colors">Properties</button></li>
                <li><span className="material-icons text-xs text-gray-400">chevron_right</span></li>
                <li aria-current="page" className="text-nordic dark:text-gray-200">Add New</li>
              </ol>
            </nav>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-nordic dark:text-white tracking-tight mb-2">Add New Property</h1>
              <p className="text-base text-gray-500 max-w-2xl font-normal font-sf-pro">
                Fill in the details below to create a new listing. Fields marked with * are mandatory.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => router.push('/admin/dashboard')} className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-nordic dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium font-sf-pro text-sm">
              Cancel
            </button>
            <button 
              onClick={handleSubmit} 
              disabled={loading}
              className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-sf-pro text-sm disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" /></svg>
              ) : (
                <span className="material-icons text-sm">save</span>
              )}
              {loading ? 'Saving...' : 'Save Property'}
            </button>
          </div>
        </header>

        {error && (
           <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
              <p className="font-bold">Error</p>
              <p>{error}</p>
           </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8 space-y-8">
            <div className="bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 dark:from-primary/10 to-transparent">
                <div className="w-8 h-8 rounded-full bg-hint-green dark:bg-primary/20 flex items-center justify-center text-nordic dark:text-primary">
                  <span className="material-icons text-lg">info</span>
                </div>
                <h2 className="text-xl font-bold text-nordic dark:text-white">Basic Information</h2>
              </div>
              <div className="p-8 space-y-6">
                <div className="group">
                  <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="title">Property Title <span className="text-red-500">*</span></label>
                  <input required id="title" value={formData.title} onChange={handleChange} className="w-full text-base px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro outline-none" placeholder="e.g. Modern Penthouse with Ocean View" type="text" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="price">Price <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf-pro text-sm">$</span>
                      <input required id="price" value={formData.price} onChange={handleChange} className="w-full pl-7 pr-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-medium font-sf-pro outline-none" placeholder="0.00" type="number" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="status">Status</label>
                    <select id="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro cursor-pointer outline-none">
                      <option value="for-sale">For Sale</option>
                      <option value="for-rent">For Rent</option>
                      <option value="sold">Sold</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="type">Property Type</label>
                    <select id="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro cursor-pointer outline-none">
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="villa">Villa</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 dark:from-primary/10 to-transparent">
                <div className="w-8 h-8 rounded-full bg-hint-green dark:bg-primary/20 flex items-center justify-center text-nordic dark:text-primary">
                  <span className="material-icons text-lg">description</span>
                </div>
                <h2 className="text-xl font-bold text-nordic dark:text-white">Description</h2>
              </div>
              <div className="p-8">
                <textarea id="description" value={formData.description} onChange={handleChange} className="w-full px-4 py-3 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-sf-pro leading-relaxed resize-y min-h-[200px] outline-none" placeholder="Describe the property features, neighborhood, and unique selling points..."></textarea>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-8 py-6 border-b border-hint-green/30 flex justify-between items-center bg-gradient-to-r from-hint-green/10 dark:from-primary/10 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-hint-green dark:bg-primary/20 flex items-center justify-center text-nordic dark:text-primary">
                    <span className="material-icons text-lg">image</span>
                  </div>
                  <h2 className="text-xl font-bold text-nordic dark:text-white">Images</h2>
                </div>
              </div>
              <div className="p-8">
                <p className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro">Image URLs</p>
                <p className="text-xs text-gray-500 mb-4">Ingrese URLs de imágenes separadas por coma. Ej: https://link.com/foto1.jpg, https://link.com/foto2.jpg</p>
                <input 
                  id="imagesStr" 
                  value={formData.imagesStr} 
                  onChange={handleChange} 
                  className="w-full text-base px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro outline-none" 
                  placeholder="https://..." 
                  type="text" 
                />
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-8">
            <div className="bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 dark:from-primary/10 to-transparent">
                <div className="w-8 h-8 rounded-full bg-hint-green dark:bg-primary/20 flex items-center justify-center text-nordic dark:text-primary">
                  <span className="material-icons text-lg">place</span>
                </div>
                <h2 className="text-lg font-bold text-nordic dark:text-white">Location</h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="address">Address <span className="text-red-500">*</span></label>
                  <input required id="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none" placeholder="123 Ocean Blvd" type="text" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="city">City <span className="text-red-500">*</span></label>
                  <input required id="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none" placeholder="Miami" type="text" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-nordic dark:text-gray-300 mb-1.5 font-sf-pro" htmlFor="state">State</label>
                  <input id="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-2.5 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-nordic dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm font-sf-pro outline-none" placeholder="FL" type="text" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 dark:from-primary/10 to-transparent">
                <div className="w-8 h-8 rounded-full bg-hint-green dark:bg-primary/20 flex items-center justify-center text-nordic dark:text-primary">
                  <span className="material-icons text-lg">straighten</span>
                </div>
                <h2 className="text-lg font-bold text-nordic dark:text-white">Details</h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="sq_meters">Area (m²)</label>
                    <input id="sq_meters" value={formData.sq_meters} onChange={handleChange} className="w-full text-left px-3 py-2 rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-nordic dark:text-white focus:bg-white dark:focus:bg-gray-800 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro text-sm outline-none" placeholder="0" type="number" />
                  </div>
                  <div className="group">
                    <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="year">Year Built</label>
                    <input id="year" value={formData.year} onChange={handleChange} className="w-full text-left px-3 py-2 rounded-md border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-nordic dark:text-white focus:bg-white dark:focus:bg-gray-800 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all font-sf-pro text-sm outline-none" placeholder="YYYY" type="number" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-nordic dark:text-gray-300 font-sf-pro flex items-center gap-2">
                      <span className="material-icons text-gray-400 text-sm">bed</span> Bedrooms
                    </label>
                    <input id="bedrooms" value={formData.bedrooms} onChange={handleChange} type="number" min="0" className="w-20 text-center border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-900 text-nordic dark:text-white py-1 focus:ring-1 focus:ring-mosque outline-none text-sm font-medium font-sf-pro" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-nordic dark:text-gray-300 font-sf-pro flex items-center gap-2">
                      <span className="material-icons text-gray-400 text-sm">shower</span> Bathrooms
                    </label>
                    <input id="bathrooms" value={formData.bathrooms} onChange={handleChange} type="number" min="0" className="w-20 text-center border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-900 text-nordic dark:text-white py-1 focus:ring-1 focus:ring-mosque outline-none text-sm font-medium font-sf-pro" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-nordic dark:text-gray-300 font-sf-pro flex items-center gap-2">
                      <span className="material-icons text-gray-400 text-sm">directions_car</span> Garage / Parking
                    </label>
                    <input id="garage" value={formData.garage} onChange={handleChange} type="number" min="0" className="w-20 text-center border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-900 text-nordic dark:text-white py-1 focus:ring-1 focus:ring-mosque outline-none text-sm font-medium font-sf-pro" />
                  </div>
                </div>

                <hr className="border-gray-100 dark:border-gray-800" />
                
                <div>
                  <h3 className="text-sm font-bold text-nordic dark:text-gray-200 mb-3 font-sf-pro uppercase tracking-wider text-xs">Amenities</h3>
                  <div className="space-y-2">
                    {['Swimming Pool', 'Garden', 'Air Conditioning', 'Smart Home', 'Gym'].map((amenity) => (
                       <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
                          <input 
                            name={amenity}
                            type="checkbox" 
                            onChange={handleAmenityChange}
                            checked={formData.amenities.includes(amenity)}
                            className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary dark:ring-offset-gray-900 dark:bg-gray-700 dark:border-gray-600" 
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300 font-sf-pro group-hover:text-nordic dark:group-hover:text-white transition-colors">{amenity}</span>
                       </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
}
