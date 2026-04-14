
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function AdminUserDirectoryCards() {
  return (
    <>
      <Navbar />
      <main className="flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-12 space-y-4">
<div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold uppercase tracking-wider text-nordic/50 mb-2">
<div className="col-span-4">User Details</div>
<div className="col-span-3">Role &amp; Status</div>
<div className="col-span-3">Performance</div>
<div className="col-span-2 text-right">Actions</div>
</div>
<div className="user-card group relative bg-active-green dark:bg-primary/20 rounded-xl p-5 shadow-sm border border-transparent hover:shadow-soft flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
<div className="col-span-12 md:col-span-4 flex items-center w-full">
<div className="relative flex-shrink-0">
<img alt="Portrait of Sarah Miller" className="h-12 w-12 rounded-full object-cover border-2 border-white dark:border-primary" data-alt="Portrait of Sarah Miller" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC56qX3A4ZIRCJqxha17327kptmQpANrrIT6CLj09DTQ7ZLjB0fF9cMlC1MCJKAs3hr5oUDilNrCcdzUdLAZtwX25YQblIBzVpUSa4XfyFc_WJDGvW0T1svVr884aNmze31Cl_2UkKik03EROGXyke1i6PuTAZaAtf8yMN8xLPJIAdQ5Gc1m_SqkCpADlwXPZ8fL-BWzj4Ck3PpZ1GjAGsyq9Ul9L3SmH_UnJzI-NbipFCmtQI2JJiB0TiUhogRjIBNn8TCUkubVhs"/>
<span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-white"></span>
</div>
<div className="ml-4 overflow-hidden">
<div className="text-sm font-bold text-nordic dark:text-white truncate">Sarah Miller</div>
<div className="text-xs text-nordic/70 dark:text-gray-300 truncate">sarah.miller@luxuryestates.com</div>
<div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-white/50 rounded text-nordic/60">ID: #USR-2941</div>
</div>
</div>
<div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
<span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                    Senior Broker
                </span>
<div className="flex items-center text-xs text-nordic/60 dark:text-gray-400">
<span className="material-icons text-[14px] mr-1 text-primary">check_circle</span>
                    Active
                </div>
</div>
<div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/50">Properties</div>
<div className="text-sm font-semibold text-nordic dark:text-white">24</div>
</div>
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/50">Sales (YTD)</div>
<div className="text-sm font-semibold text-nordic dark:text-white">$4.2M</div>
</div>
</div>
<div className="col-span-12 md:col-span-2 w-full flex justify-end relative">
<button className="inline-flex items-center px-4 py-2 border border-nordic/10 bg-white dark:bg-gray-800 shadow-sm text-xs font-medium rounded-lg text-nordic hover:bg-nordic hover:text-white focus:outline-none transition-colors w-full md:w-auto justify-center">
                    Change Role
                    <span className="material-icons text-[16px] ml-2">expand_more</span>
</button>
</div>
</div>
<div className="user-card group relative bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:bg-active-green dark:hover:bg-primary/20 flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
<div className="col-span-12 md:col-span-4 flex items-center w-full">
<div className="relative flex-shrink-0">
<img alt="Portrait of Marcus Chen" className="h-12 w-12 rounded-full object-cover" data-alt="Portrait of Marcus Chen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6y5hdg1R7gLFSihyqty_LGTd8uQTZHpyo_det0XoV6ak0U5H9xxuTlfFTXPP3vX9dhpeIETDGBcowSSiDyHVTXQm_0Xv8KXRj-n2PLGHHBlmSsYSxlZPErAGQSycUYUlDT1FNqac9hxwpfwQ3MjO4tdj7q9Pmb8WHgzBaOMain4vzaZbThFi3Hg9-qkhofOnAi7hJ1JD3EgK6Zu5iWLE8NDph0Uhd8iHYZHNUfUzBfJN1E6NRB2EKwbx7MmgWloP-YysiRt4IfrE"/>
</div>
<div className="ml-4 overflow-hidden">
<div className="text-sm font-bold text-nordic dark:text-white truncate">Marcus Chen</div>
<div className="text-xs text-nordic/60 dark:text-gray-400 truncate">marcus.c@luxuryestates.com</div>
<div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-50 dark:bg-white/10 rounded text-nordic/50 dark:text-gray-400 group-hover:bg-white/50 transition-colors">ID: #USR-8821</div>
</div>
</div>
<div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
<span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                    Agent
                </span>
<div className="flex items-center text-xs text-nordic/60 dark:text-gray-400">
<span className="material-icons text-[14px] mr-1 text-gray-400">schedule</span>
                    Away
                </div>
</div>
<div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Properties</div>
<div className="text-sm font-semibold text-nordic dark:text-white">8</div>
</div>
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Sales (YTD)</div>
<div className="text-sm font-semibold text-nordic dark:text-white">$1.8M</div>
</div>
</div>
<div className="col-span-12 md:col-span-2 w-full flex justify-end">
<button className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-600 bg-transparent text-xs font-medium rounded-lg text-nordic/70 dark:text-gray-300 hover:border-nordic hover:text-nordic dark:hover:text-white dark:hover:border-gray-400 focus:outline-none transition-colors w-full md:w-auto justify-center group-hover:bg-white group-hover:shadow-sm">
                    Change Role
                    <span className="material-icons text-[16px] ml-2">expand_more</span>
</button>
</div>
</div>
<div className="user-card relative bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:grid md:grid-cols-12 gap-4 items-center z-20">
<div className="col-span-12 md:col-span-4 flex items-center w-full">
<div className="relative flex-shrink-0">
<img alt="Portrait of Elias Thorne" className="h-12 w-12 rounded-full object-cover" data-alt="Portrait of Elias Thorne" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxUenMO4Re0naHHGO3GB46gBwyGMA7GYH5XNQVi86xJtOVYUNoL1nn8Q65pwWZkyLQdR_vB2N8mOuxFtLT6blCwOerfNuVqSeqTpdrustLAO7-HYwjC_83sTmfBsuSmMXUPTAZub0b8Tgo2uGzoPZ2i98s_taTX232u4UPVO3NybNwYhzYw8FhvhRPAFvcI-QWnVtQO820Eex8lc8BoMd_fWRl3S6oU4opRnz9HCQOB15l5se_ousKRtbZcFE1JqcjKn1T1PrbGOE"/>
<span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-yellow-400 ring-2 ring-white"></span>
</div>
<div className="ml-4 overflow-hidden">
<div className="text-sm font-bold text-nordic dark:text-white truncate">Elias Thorne</div>
<div className="text-xs text-nordic/60 dark:text-gray-400 truncate">elias.thorne@luxuryestates.com</div>
<div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-50 dark:bg-white/10 rounded text-nordic/50 dark:text-gray-400">ID: #USR-1029</div>
</div>
</div>
<div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
<span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-nordic text-white">
                    Administrator
                </span>
<div className="flex items-center text-xs text-nordic/60 dark:text-gray-400">
<span className="material-icons text-[14px] mr-1 text-primary">check_circle</span>
                    Active
                </div>
</div>
<div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Properties</div>
<div className="text-sm font-semibold text-nordic dark:text-white">-</div>
</div>
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Access Level</div>
<div className="text-sm font-semibold text-nordic dark:text-white">Level 5</div>
</div>
</div>
<div className="col-span-12 md:col-span-2 w-full flex justify-end relative">
<button className="inline-flex items-center px-4 py-2 bg-primary text-white shadow-md text-xs font-medium rounded-lg hover:bg-primary-dark focus:outline-none transition-colors w-full md:w-auto justify-center">
                    Change Role
                    <span className="material-icons text-[16px] ml-2">expand_less</span>
</button>
<div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-dropdown bg-primary ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden z-50 origin-top-right animate-fade-in-down">
<div aria-labelledby="options-menu" aria-orientation="vertical" className="py-1" role="menu">
<a className="group flex items-center px-4 py-3 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors" href="#" role="menuitem">
<span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">shield</span>
                            Administrator
                        </a>
<a className="group flex items-center px-4 py-3 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors" href="#" role="menuitem">
<span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">business_center</span>
                            Broker
                        </a>
<a className="group flex items-center px-4 py-3 text-xs text-white hover:bg-white/20 font-medium transition-colors bg-white/10" href="#" role="menuitem">
<span className="material-icons text-sm mr-3 text-white">support_agent</span>
                            Agent
                        </a>
<a className="group flex items-center px-4 py-3 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors" href="#" role="menuitem">
<span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">visibility</span>
                            Viewer
                        </a>
<div className="border-t border-white/10 my-1"></div>
<a className="group flex items-center px-4 py-3 text-xs text-red-200 hover:bg-red-500/20 hover:text-red-100 transition-colors" href="#" role="menuitem">
<span className="material-icons text-sm mr-3 text-red-300 group-hover:text-red-100">block</span>
                            Suspend User
                        </a>
</div>
</div>
</div>
</div>
<div className="user-card group relative bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:bg-active-green dark:hover:bg-primary/20 flex flex-col md:grid md:grid-cols-12 gap-4 items-center z-10">
<div className="col-span-12 md:col-span-4 flex items-center w-full">
<div className="relative flex-shrink-0">
<img alt="Portrait of Anna Koval" className="h-12 w-12 rounded-full object-cover grayscale" data-alt="Portrait of Anna Koval" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9R6zvnu8j58sG4eUwo-9f00NJRnaHJllOxtW7NfLtjJiAJS9xgpRhQlnDfEULT1ntyQ00kNW93vDfqmwYwX1RCQPYBbvhlrs2VOAtipQyTT3C6te7SH_slUUdDRloL7IVp9QUnB8Ivo76jM9GbGTSedRCNENz2EG_QljoMFfWvhKp0s43vQePPAzlx8RC8KtwYuwd8ToaZVZxa2XoxnstlCppJhDJRvw5Ou981GU62MElNMA1fzr6yjX_QN1QSgdX--GMTBTb22I"/>
</div>
<div className="ml-4 overflow-hidden">
<div className="text-sm font-bold text-nordic/60 dark:text-gray-400 truncate">Anna Koval</div>
<div className="text-xs text-nordic/40 dark:text-gray-500 truncate">anna.k@luxuryestates.com</div>
<div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-50 dark:bg-white/5 rounded text-nordic/40 dark:text-gray-500 group-hover:bg-white/50 transition-colors">ID: #USR-3310</div>
</div>
</div>
<div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
<span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                    Viewer
                </span>
<div className="flex items-center text-xs text-nordic/40 dark:text-gray-500">
<span className="material-icons text-[14px] mr-1">remove_circle_outline</span>
                    Inactive
                </div>
</div>
<div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Properties</div>
<div className="text-sm font-semibold text-nordic/60 dark:text-gray-400">0</div>
</div>
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Last Login</div>
<div className="text-sm font-semibold text-nordic/60 dark:text-gray-400">2mo ago</div>
</div>
</div>
<div className="col-span-12 md:col-span-2 w-full flex justify-end">
<button className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-600 bg-transparent text-xs font-medium rounded-lg text-nordic/70 dark:text-gray-300 hover:border-nordic hover:text-nordic dark:hover:text-white dark:hover:border-gray-400 focus:outline-none transition-colors w-full md:w-auto justify-center group-hover:bg-white group-hover:shadow-sm">
                    Change Role
                    <span className="material-icons text-[16px] ml-2">expand_more</span>
</button>
</div>
</div>
<div className="user-card group relative bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:bg-active-green dark:hover:bg-primary/20 flex flex-col md:grid md:grid-cols-12 gap-4 items-center z-10">
<div className="col-span-12 md:col-span-4 flex items-center w-full">
<div className="relative flex-shrink-0">
<img alt="Portrait of David O'Conner" className="h-12 w-12 rounded-full object-cover" data-alt="Portrait of David O'Conner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg2jyeiLRo7sss3zX5bvvLWpJNUabZqBCz9HIWx2jcHtvG5KfoaquiQRmwZWTLpD4Rr3jS3iRzWjTa0VLibUkWK_MxV6fzcMISmS1SEsNldZilln2O3A6992ZnLgEiD8ASlQ1cFmc-XvY1X7sK_3pBGUWYHWWutX34hxrAZ-HsCMlmBgatcSpPiTXo4ICkrQ7uSf490A6Bxx60h1ac_QZQl46jo1CciIMS6fFu2O2ZozSmTaFlwiOWhN1vo5n4gXQ0gjh785OlBLQ"/>
</div>
<div className="ml-4 overflow-hidden">
<div className="text-sm font-bold text-nordic dark:text-white truncate">David O'Conner</div>
<div className="text-xs text-nordic/60 dark:text-gray-400 truncate">david.o@luxuryestates.com</div>
<div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-50 dark:bg-white/10 rounded text-nordic/50 dark:text-gray-400 group-hover:bg-white/50 transition-colors">ID: #USR-9942</div>
</div>
</div>
<div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
<span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                    Agent
                </span>
<div className="flex items-center text-xs text-nordic/60 dark:text-gray-400">
<span className="material-icons text-[14px] mr-1 text-primary">check_circle</span>
                    Active
                </div>
</div>
<div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Properties</div>
<div className="text-sm font-semibold text-nordic dark:text-white">14</div>
</div>
<div>
<div className="text-[10px] uppercase tracking-wider text-nordic/40">Sales (YTD)</div>
<div className="text-sm font-semibold text-nordic dark:text-white">$3.1M</div>
</div>
</div>
<div className="col-span-12 md:col-span-2 w-full flex justify-end">
<button className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-600 bg-transparent text-xs font-medium rounded-lg text-nordic/70 dark:text-gray-300 hover:border-nordic hover:text-nordic dark:hover:text-white dark:hover:border-gray-400 focus:outline-none transition-colors w-full md:w-auto justify-center group-hover:bg-white group-hover:shadow-sm">
                    Change Role
                    <span className="material-icons text-[16px] ml-2">expand_more</span>
</button>
</div>
</div>
</main>
      <Footer />
    </>
  );
}
