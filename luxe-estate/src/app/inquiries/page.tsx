import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function InquiriesPage() {
  const supabase = await createClient();
  const { data: userResponse, error: userError } = await supabase.auth.getUser();

  if (userError || !userResponse?.user) {
    redirect('/login');
  }

  const userId = userResponse.user.id;

  // Fetch inquiries for the user
  const { data: inquiries } = await supabase
    .from('property_inquiries')
    .select(`
      *,
      property:properties (
        title,
        city,
        state,
        images
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-nordic font-sf-pro">
              My Inquiries
            </h1>
            <p className="text-nordic/60 mt-2">
              Track and manage all your property communications in one place.
            </p>
          </div>
          <Link
            href="/search"
            className="hidden sm:inline-flex px-4 py-2 bg-mosque/10 text-mosque text-sm font-semibold rounded-lg hover:bg-mosque hover:text-white transition-colors items-center gap-2"
          >
            <span className="material-icons text-sm">search</span>
            Find Properties
          </Link>
        </div>

        {!inquiries || inquiries.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center shadow-soft">
            <div className="w-16 h-16 bg-mosque/5 text-mosque rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons text-3xl">chat_bubble_outline</span>
            </div>
            <h2 className="text-xl font-bold text-nordic mb-2">No inquiries yet</h2>
            <p className="text-nordic/60 max-w-md mx-auto mb-6">
              You haven't contacted any agents yet. Explore our premium collection and find your next sanctuary today.
            </p>
            <Link
              href="/search"
              className="inline-flex px-6 py-3 bg-mosque text-white font-semibold rounded-xl hover:bg-mosque/90 transition-all shadow-md"
            >
              Start Exploring
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {inquiries.map((inq: any) => {
              const property = inq.property || {};
              const imageUrl = property.images && property.images.length > 0 
                ? property.images[0] 
                : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
              
              return (
                <div key={inq.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 hover:shadow-soft transition-shadow">
                  {/* Property Image Thumbnail */}
                  <div className="w-full md:w-48 h-32 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden relative">
                    <img src={imageUrl} alt="Property" className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-bold text-nordic uppercase tracking-wider shadow-sm">
                      {inq.status}
                    </div>
                  </div>

                  {/* Inquiry details */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Link href={`/property/${inq.property_id || 'preview'}`} className="text-lg font-bold text-nordic hover:text-mosque transition-colors">
                          {property.title || 'Premium Property'}
                        </Link>
                        <p className="text-sm text-nordic/60 flex items-center gap-1 mt-1">
                          <span className="material-icons text-xs">location_on</span>
                          {property.city ? `${property.city}, ${property.state}` : 'Location hidden'}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                        {new Date(inq.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-50">
                      <p className="text-sm text-nordic/80 italic line-clamp-2">
                        "{inq.message}"
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
