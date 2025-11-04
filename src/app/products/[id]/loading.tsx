import Link from "next/link";
// src/app/products/[id]/loading.tsx

import Spinner from '@/components/Spinner';

// ต้องมี 'export default' และเป็นฟังก์ชัน Component
export default function Loading() { 
  return <Spinner />; 
}

// export default function Loading() {
//   return (
//     <main className="px-4 md:px-8 lg:px-12 py-8">
//       <div className="mb-6 flex items-center justify-between">
//         <div className="skeleton h-8 w-40 rounded"></div> {/* Header Skeleton */}
//         <div className="skeleton h-10 w-32 rounded-xl"></div> {/* Back Button Skeleton */}
//       </div>

//       <div className="grid md:grid-cols-2 gap-8">
//         {/* รูปสินค้า Skeleton */}
//         <div className="relative w-full aspect-square rounded-2xl border p-4 bg-gray-50 flex items-center justify-center">
//           <div className="skeleton w-3/4 h-3/4 rounded-lg"></div>
//         </div>

//         {/* รายละเอียด Skeleton */}
//         <div>
//           <div className="skeleton h-10 w-full md:w-3/4 rounded-md"></div> {/* Title */}
//           <div className="skeleton h-5 w-20 mt-3 rounded-full"></div> {/* Category */}
//           <div className="skeleton h-8 w-28 mt-4 rounded-md"></div> {/* Price */}

//           <div className="mt-6">
//             <div className="skeleton h-5 w-40 rounded"></div> {/* Detail Header */}
//             <div className="skeleton h-4 w-full mt-2 rounded"></div>
//             <div className="skeleton h-4 w-11/12 mt-2 rounded"></div>
//             <div className="skeleton h-4 w-10/12 mt-2 rounded"></div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }