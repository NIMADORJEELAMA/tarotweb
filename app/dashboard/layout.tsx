// "use client";

// import BottomTabBar from "@/components/CreatorDashboard/BottomTabBar";
// import ProtectedRoute from "@/components/ProtectedRoute";
// import { Toaster } from "react-hot-toast";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <ProtectedRoute>
//       <div className="fixed inset-0 w-full overflow-hidden bg-transparent">
//         <Toaster
//           position="top-right"
//           toastOptions={{
//             duration: 4000,
//             style: {
//               background: "#333",
//               color: "#fff",
//             },
//           }}
//         />

//         <div className="flex h-full w-full overflow-hidden">
//           <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
//             <main
//               className="flex min-h-0 flex-1 overflow-hidden bg-transparent p-0"
//               style={{
//                 overscrollBehavior: "none",
//               }}
//             >
//               {children}
//             </main>

//             <BottomTabBar />
//           </div>
//         </div>
//       </div>
//     </ProtectedRoute>
//   );
// }

"use client";

import BottomTabBar from "@/components/CreatorDashboard/BottomTabBar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Toaster } from "react-hot-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="fixed inset-0 flex w-full justify-center overflow-hidden bg-[#f7f9fc]">
        <div className="flex h-full w-full max-w-[480px] flex-col overflow-hidden bg-white md:shadow-[0_0_50px_rgba(35,57,84,0.08)]">
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#333",
                color: "#fff",
              },
            }}
          />

          <main
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
            style={{ overscrollBehavior: "none" }}
          >
            {children}
          </main>

          <BottomTabBar />
        </div>
      </div>
    </ProtectedRoute>
  );
}
