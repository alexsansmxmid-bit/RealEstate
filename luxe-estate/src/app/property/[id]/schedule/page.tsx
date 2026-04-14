
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ScheduleVisitScreen() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col items-center py-8 px-4 md:px-8">
<div className="w-full max-w-7xl mb-6">
<a className="flex items-center gap-2 group text-nordic/60 hover:text-mosque transition-colors w-fit" href="#">
<span className="material-icons text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
<span className="font-medium">Back to property details</span>
</a>
</div>
<div className="w-full max-w-6xl bg-white dark:bg-[#162e2a] rounded-xl shadow-2xl shadow-mosque/5 overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800">
<div className="w-full md:w-5/12 bg-slate-50 dark:bg-[#112522] p-6 md:p-8 lg:p-10 flex flex-col gap-6 relative">
<div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-mosque/5 to-transparent pointer-events-none"></div>
<div className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md aspect-[4/3]">
<img alt="Modern minimalist villa exterior with pool" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfvG-i1KZzedVz-g45_cSnQZTN6AAynCK2CgpZ3l5DcgzTHztgy6JLYA8YAYH5ZN3R0dygJ4-pGit5nKdcd6pZYP9v8XYWGUzAcMG8L8JmSOBneI6yT6R_rTsn1My_Xw71nG09GQDtWVnXu9yOTUJHc1DMTrami3fIfCePjCoPKWtid6DzYrZ7_iu2z_GGW4QHCRZoAVqmAQ7CA2DUkCLlf-3DgQR4jB-saRAv17qKViJ3UpaDAw3g-5YDJdWErV2Ykp4HRl94_-A"/>
<div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-mosque">
                    For Sale
                </div>
</div>
<div className="space-y-4 z-10">
<div>
<h2 className="text-2xl font-bold text-nordic dark:text-white leading-tight">Modern Villa in Beverly Hills</h2>
<p className="text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1 text-sm">
<span className="material-icons text-base">location_on</span>
                        1284 Sunset Blvd, Beverly Hills, CA
                    </p>
</div>
<div className="flex items-center justify-between py-4 border-y border-slate-200 dark:border-slate-700">
<div className="flex flex-col">
<span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Price</span>
<span className="text-xl font-bold text-mosque">$4,500,000</span>
</div>
<div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
<div className="flex flex-col items-center">
<span className="material-icons text-slate-400">bed</span>
<span className="text-xs font-medium">4 Beds</span>
</div>
<div className="w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
<div className="flex flex-col items-center">
<span className="material-icons text-slate-400">shower</span>
<span className="text-xs font-medium">3 Baths</span>
</div>
<div className="w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
<div className="flex flex-col items-center">
<span className="material-icons text-slate-400">square_foot</span>
<span className="text-xs font-medium">3,200 sqft</span>
</div>
</div>
</div>
<div className="flex items-center gap-3 pt-2">
<img alt="Professional woman portrait smiling" className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjW8nnOPHp1gOZTOS7qhMHvipD0b7viW3jmd_eAxFO7faa8rI-l2bjqTkw5xsGNAAnbxLfoLrJwf86iz_rvrcWZ1PFCBbsJs6F9fVADumsgd1pH2AorRGRV9YWFsvenDLX89W1nX6Lmk8xN6BS-BGAypyNgxlEtcnDxTSovjH9JsrUcwKHPTLVfJpIjQE_c2pIKScAf2WlFi5sf861r5TKZaownHpiub2sbluHlfsR2sZFQCxs5Lgy6J78tn3e1OQ_hBGy1V0_ueE"/>
<div>
<p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Hosted by</p>
<p className="text-nordic dark:text-white font-semibold">Sarah Jenkins</p>
</div>
<button className="ml-auto p-2 text-mosque hover:bg-mosque/10 rounded-full transition-colors" title="Contact Agent">
<span className="material-icons">chat_bubble_outline</span>
</button>
</div>
</div>
</div>
<div className="w-full md:w-7/12 p-6 md:p-8 lg:p-10 flex flex-col justify-between">
<div>
<h1 className="text-3xl font-bold text-nordic dark:text-white mb-2">Schedule a Viewing</h1>
<p className="text-slate-500 dark:text-slate-400 mb-8">Choose a date and time to tour the property in person.</p>
<div className="mb-8">
<div className="flex items-center justify-between mb-4">
<h3 className="text-sm font-semibold text-nordic dark:text-white uppercase tracking-wider">October 2023</h3>
<div className="flex gap-1">
<button className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-mosque transition-colors">
<span className="material-icons text-lg">chevron_left</span>
</button>
<button className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-nordic dark:text-white hover:text-mosque transition-colors">
<span className="material-icons text-lg">chevron_right</span>
</button>
</div>
</div>
<div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center mb-6">
<div className="text-xs font-medium text-slate-400 py-2">Mon</div>
<div className="text-xs font-medium text-slate-400 py-2">Tue</div>
<div className="text-xs font-medium text-slate-400 py-2">Wed</div>
<div className="text-xs font-medium text-slate-400 py-2">Thu</div>
<div className="text-xs font-medium text-slate-400 py-2">Fri</div>
<div className="text-xs font-medium text-slate-400 py-2">Sat</div>
<div className="text-xs font-medium text-slate-400 py-2">Sun</div>
<button className="text-sm text-slate-300 dark:text-slate-600 py-2 rounded-lg cursor-not-allowed">28</button>
<button className="text-sm text-slate-300 dark:text-slate-600 py-2 rounded-lg cursor-not-allowed">29</button>
<button className="text-sm text-slate-300 dark:text-slate-600 py-2 rounded-lg cursor-not-allowed">30</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">1</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">2</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">3</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">4</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">5</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">6</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">7</button>
<button className="relative bg-mosque text-white font-semibold shadow-lg shadow-mosque/30 py-2 rounded-lg transform scale-105">
                                8
                                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"></span>
</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">9</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">10</button>
<button className="text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 py-2 rounded-lg transition-colors">11</button>
</div>
</div>
<div className="mb-8">
<h3 className="text-sm font-semibold text-nordic dark:text-white uppercase tracking-wider mb-4">Available Times</h3>
<div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                09:00 AM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                09:30 AM
                            </button>
<button className="bg-mosque/10 border border-mosque text-mosque font-medium py-2 px-3 rounded-lg text-sm shadow-sm">
                                10:00 AM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                10:30 AM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                11:30 AM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-300 dark:text-slate-600 py-2 px-3 rounded-lg text-sm cursor-not-allowed opacity-50 decoration-slate-400 line-through">
                                01:00 PM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                02:00 PM
                            </button>
<button className="border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 py-2 px-3 rounded-lg text-sm hover:border-mosque hover:text-mosque transition-all">
                                03:30 PM
                            </button>
</div>
</div>
<div className="mb-8">
<label className="block text-sm font-semibold text-nordic dark:text-white uppercase tracking-wider mb-2" htmlFor="message">
                            Message for the agent <span className="text-slate-400 font-normal normal-case ml-1">(Optional)</span>
</label>
<textarea className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#112522] text-nordic dark:text-slate-200 placeholder:text-slate-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-shadow resize-none text-sm" id="message" placeholder="Any specific questions or requests?" rows={3}></textarea>
</div>
</div>
<div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-end gap-4">
<button className="text-slate-500 dark:text-slate-400 hover:text-nordic dark:hover:text-white font-medium px-4 py-2 text-sm transition-colors">
                        Cancel
                </button>
<button className="bg-mosque hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-lg shadow-lg shadow-mosque/20 transition-all hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-sm flex items-center gap-2">
<span>Confirm Visit</span>
<span className="material-icons text-sm">arrow_forward</span>
</button>
</div>
</div>
</div>
</main>
      <Footer />
    </>
  );
}
