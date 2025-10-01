// import React from "react";
// // import Sidebar from "./Sidebar";
// import TopNav from "./accounting/TopNav";

// const Home = () => {
//   return (
//     <div className="flex">
//       {/* Sidebar on the left */}
//       <Sidebar />
   
//       {/* Main content on the right */}
//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold text-gray-800">Welcome to Home Page</h1>
//         <p className="mt-4 text-gray-600">This is your dashboard area.</p>
//            <TopNav />

//       </div>
//     </div>
//   );
// };

// export default Home;
import React from "react";
import TopNav from "./TopNav";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* TopNav at the top */}
      <TopNav />

      {/* Main content */}
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-800">Welcome to Home Page</h1>
        <p className="mt-4 text-gray-600">This is your dashboard area.</p>
      </div>
    </div>
  );
};

export default Home;
