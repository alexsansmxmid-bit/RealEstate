import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const generateSlug = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 10000);
}

const propertiesToSeed = [
  {
    title: "The Glass Pavilion",
    price: 5250000,
    address: "90210 Beverly Dr",
    city: "Beverly Hills",
    state: "CA",
    bedrooms: 5,
    bathrooms: 5,
    sq_meters: 4200,
    is_premium: true,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCra-FKp81t0_OM8bWD55m2o9OOSnR_v7D0UilyExMImxyIcr9tIMZ2Py3HcC0ra_MtSsBkduMcwxUNKI9_iSXFFr_YRON1SF9hNM3fcYy-uG7N7uusL0Z367WINi1V7_GwfNQx-gsbUqLtzVi4ivFyqFQGb4qBs79bALeSFb6i3_ZnJnI1VVrN-VeZYHjfYyQI5C6zy90N3uxWZpwzIBhNoUDKKQjQ8EOEYPoyPTzhnh6b6AS3dkkFJ8t4xSDC6qjhMrQUoUPnAeM"],
  },
  {
    title: "Azure Heights Penthouse",
    price: 3800000,
    address: "100 Skyline Blvd",
    city: "Vancouver",
    state: "BC",
    bedrooms: 3,
    bathrooms: 3,
    sq_meters: 2100,
    is_premium: false,
    is_new: true,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDurAGHzg_fpQxFal-obkFVy1Q3WLPdueAQpz0itcQiRV-WfvulnBEDJbNeV8J06q4mX7PTtXYVJjX4-mHVr_khZLZxQ_s8f6fruGqzeqALyMu8wEHRK1EsOs9f4_jPmS7FxcdzrDkR88Wz0GjaPLXkTZRoJQfur59rxYRLi-WYcW-VU_gKS39CPLOMlftvqGvW0IOk5tXgst5mJ4WQM-ICN4vkdel9ido9YFUQga0OI10i6NSe5W4owt33-2YRi_b_ltdZW2QZC5s"],
  },
  {
    title: "Modern Family Home",
    price: 850000,
    address: "123 Pine St",
    city: "Seattle",
    state: "WA",
    bedrooms: 3,
    bathrooms: 2,
    sq_meters: 120,
    is_premium: false,
    is_new: true,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E"],
  },
  {
    title: "Urban Loft",
    price: 3200,
    address: "456 Elm Ave",
    city: "Portland",
    state: "OR",
    bedrooms: 1,
    bathrooms: 1,
    sq_meters: 85,
    is_premium: false,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuB4zNatD3vePhIZAi6OHHJKmamYSgeBNSKjEt32tvkkf4s6aBXCF8R4LNfDfPa9leA0t6N1OKOcP358WwZrnosbCBxSM7EaY2_P7qkx3MinRgmHQn7RvleNTwy8cLigMoR3iv0u83chBVbZYI6BcNMcqv80W-l1pIUgIWZcDIXEqtUatrsojSGfM0lTNDZpkBntBUkRY6NB4ZUymYNYvTHXKbO8NZ6N6uoyuuHqcaRWKzHCNXkOR3p-_EVFAHR8QwijIY_m1mefPZ4"],
  },
  {
    title: "Highland Retreat",
    price: 620000,
    address: "789 Mountain Rd",
    city: "Bend",
    state: "OR",
    bedrooms: 2,
    bathrooms: 2,
    sq_meters: 98,
    is_premium: false,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuARQWC19e7mleUpjb8CWLztEv_svJeRFOaC2i-9r9GctFuX5Barzhfai9wNM1WW8bcGlqdFM32d3KPf7SItom5ijdHOz5rGGQPeT7PlWs8-y9LkfcsHLQqsLxalhxP94XJo76_mAMp7T2dVj3hPKHNzTDLLiS6ujSdSsyo3onxQthp4ZkVE8op92gyTLUUucaGaxO8vJvyhH3HuWB07EPqT1WsW0lr9Of5lUPonjG9eiqE1XiJXTqzXUZQt5JorfPwCO1MioZA_Zro"],
  },
  {
    title: "Sea View Penthouse",
    price: 4500,
    address: "321 Ocean Dr",
    city: "Miami",
    state: "FL",
    bedrooms: 3,
    bathrooms: 3,
    sq_meters: 180,
    is_premium: true,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U"],
  },
  {
    title: "Central Studio",
    price: 550000,
    address: "555 Main St",
    city: "Chicago",
    state: "IL",
    bedrooms: 1,
    bathrooms: 1,
    sq_meters: 50,
    is_premium: false,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuA1w-Hb1289NqZKon3VK8bpmMiCDYYiAMT5egzTINo9m9wSZRHv-k-1IGTVoL1NT8YeZXJHa87JPNDIPrtrbP7jChHq0ypXF90uByhC6VA9O788_B4FY8JVg4chbWN9bcrn9-9FvVvfZX8Aj60Iqg_C8CsCA9DEnJqi2rJvzmK5UP5z-9XRTRjBneAPCa8iGgGWBD9yYKsziN6vn0ePBDGo3inieQtmbr46W31p6UfQ649XRxTm7ygOY2J-jxW1r0qWs8i97KGpkTE"],
  },
  {
    title: "Garden Villa",
    price: 2800,
    address: "999 Oak Ln",
    city: "Austin",
    state: "TX",
    bedrooms: 2,
    bathrooms: 2,
    sq_meters: 110,
    is_premium: false,
    is_new: false,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCfGXdY0g51ojSg0GMeTW9ndLY3mpKK3oMtWxo2nwd_dwi1pgn1Boi_ovaDGIFhUA7nwu3WdBch8ZuHxoHu3QfgM5ceAsp8pglRVyCROWNcy9zeDNP2wqLoevyKGcaEyFYHYpIx2KK46nLWthnHiHugmkKw48kJsL8IjMO1bL3T1Zwt8bvQDTTUHTgB3GqZ2RU2asRzF1jVg0rLw3LWXXTq0YF1CsbhlWpYOuCEpH5bB8zkBlbKXR4At_M46AL8rJqn5c6BrPD5PP8"],
  }
];

async function seed() {
  console.log("Checking for existing properties...");
  const { count } = await supabase.from('properties').select('*', { count: 'exact', head: true });
  
  if (count && count > 0) {
    console.log(`Database already has ${count} properties. Skipping seed to prevent duplicates.`);
    return;
  }
  
  console.log("Seeding properties...");
  
  const propertiesWithSlugs = propertiesToSeed.map((p) => ({
    ...p,
    slug: generateSlug(p.title)
  }));
  
  const { data, error } = await supabase.from('properties').insert(propertiesWithSlugs).select();
  
  if (error) {
    console.error("Error inserting properties:", error);
  } else {
    console.log(`Successfully seeded ${data.length} properties!`);
  }
}

seed();
