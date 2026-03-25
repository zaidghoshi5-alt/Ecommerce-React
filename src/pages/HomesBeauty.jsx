import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";

function HomesBeauty() {
  const [productData, setProductData] = useState([]);
  const [searchData, setSearchData] = useState(""); // added search input

  useEffect(() => {
    let ignore = false;
    axios
      .get("http://localhost:3000/products")
      .then((response) => {
        if (!ignore) setProductData(Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.products)
          ? response.data.products
          : []);
      })
      .catch((error) => {
        console.error(error);
      });
    return () => {
      ignore = true;
    };
  }, []);
  console.log(productData)
  // Axios GET in effect, standard approach for React + Axios. [web:89]

 /*  const filtered = useMemo(() => {
    const q = searchData.trim().toLowerCase();
    return productData.filter((item) => {
      if (!q) return true;
      const cat = String(item?.categories[0] ?? "").toLowerCase();
      const title = String(item?.title ?? "").toLowerCase();
      const desc = String(item?.description ?? "").toLowerCase();
      return (
        cat.includes(q) || title.includes(q) || desc.includes(q)
      );
    });
  }, [productData, searchData]);
  // Simple client-side filtering on common fields. [web:89]

  const getImageSrc = (item) => {
    // item.images could be an array; item.image could be a string
    const raw =
      (Array.isArray(item?.image_url) && item.image_url) ||
      item?.image_url ||
      "";
    // If API returns relative paths, prepend base
    if (raw && !raw.startsWith("http")) {
      return `http://localhost:3000/${raw.replace(/^\/+/, "")}`;
    }
    return raw || "/placeholder.png";
  };  */

  return (

    
  //  {/*  <div className="mx-auto max-w-7xl p-6">
  //     <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
  //       <div>
  //         <h2 className="text-2xl font-semibold">Product Home Page</h2>
  //         <p className="text-sm text-gray-500">
  //           Browse beauty, home, and lifestyle picks.
  //         </p>
  //       </div>
  //       <input
  //         value={searchData}
  //         onChange={(e) => setSearchData(e.target.value)}
  //         placeholder="Search by title or category"
  //         className="h-10 w-full max-w-xs rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  //       />
  //     </header>

  //     {filtered.length === 0 ? (
  //       <p className="text-sm text-gray-500">No items match the filters.</p>
  //     ) : (
  //       <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
  //         {filtered.map((item, index) => (
  //           <li
  //             key={item?.id ?? index}
  //             className="group rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md"
  //           >
  //             <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-gray-50">
  //               <img
  //                 src={getImageSrc(item)}
  //                 alt={item?.title || "Product image"}
  //                 className="h-full w-full object-cover transition group-hover:scale-105"
  //                 onError={(e) => {
  //                   e.currentTarget.src = "/placeholder.png";
  //                 }}
  //                 loading="lazy"
  //               />
  //             </div>

  //             <div className="mt-3 space-y-1">
  //               <h3 className="line-clamp-2 text-sm font-medium">
  //                 {item?.title || item?.name || "Untitled"}
  //               </h3>
  //               <p className="text-xs text-gray-500">
  //                 {item?.categories[0] || "Uncategorized"}
  //               </p>
  //               <div className="flex items-center justify-between">
  //                 <span className="text-base font-semibold">
  //                   ₹{Number(item?.price ?? 0).toFixed(2)}
  //                 </span>
  //               </div>
  //             </div>

  //             <button
  //               type="button"
  //               onClick={() => console.log("Add To Cart", item)}
  //               className="mt-3 w-full rounded-md bg-rose-600 py-2 text-center text-sm font-medium text-white transition hover:bg-rose-700"
  //             >
  //               Add To Cart
  //             </button>
  //           </li>
  //         ))}
  //       </ul>
  //     )}
  //   </div> */}

  <div>
{productData.map((value)=>{
return(  <div key={value._id}>
<img src={value.image_url} alt="" srcset="" />

  </div>)
})}

  </div>
    
);
}

export default HomesBeauty;
