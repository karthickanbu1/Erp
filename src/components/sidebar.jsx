// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// const Sidebar = () => {
//   const [showAccounting, setShowAccounting] = useState(false);

//   return (
//     <div className="w-64 h-screen bg-gray-100 border-r p-4">
//       <h2 className="text-xl font-bold mb-6 text-purple-600">ERP</h2>
//       <nav className="flex flex-col space-y-2">
//         <Link to="/dashboard" className="hover:text-purple-600">Dashboard</Link>

//         {/* Accounting with toggle */}
//         <div className="flex flex-col">
//           <div 
//             className="flex justify-between items-center cursor-pointer hover:text-purple-600 px-0 py-1"
//             onClick={() => setShowAccounting(!showAccounting)}
//           >
//             <span>Accounting</span>
//             {showAccounting ? <FaChevronUp /> : <FaChevronDown />}
//           </div>
//           {showAccounting && (
//             <div className="ml-4 flex flex-col mt-1 space-y-1">
//               <Link to="/ChartOfAccounts" className="px-4 py-2 hover:bg-purple-100 rounded">Chart of Accounts</Link>
//               <Link to="/journal" className="px-4 py-2 hover:bg-purple-100 rounded">Journal</Link>
//               <Link to="/JournalEntry" className="px-4 py-2 hover:bg-purple-100 rounded">Journal Entry</Link>
//               <Link to="/Journalitem" className="px-4 py-2 hover:bg-purple-100 rounded">Journal Items</Link>
//               <Link to="/Trial" className="px-4 py-2 hover:bg-purple-100 rounded">Trial Balance</Link>
//               <Link to="/accounting/ledger" className="px-4 py-2 hover:bg-purple-100 rounded">Ledger</Link>
//             </div>
//           )}
//         </div>

//         <Link to="/transaction" className="hover:text-purple-600">Transaction</Link>
//         <Link to="/customer" className="hover:text-purple-600">Customer</Link>
//         <Link to="/vendor" className="hover:text-purple-600">Vendor</Link>

//         <Link to="/notes" className="hover:text-purple-600">Report</Link>
//         <Link to="/tasks" className="hover:text-purple-600">Settings</Link>
//       </nav>
//     </div>
//   );
// };

// export default Sidebar;
