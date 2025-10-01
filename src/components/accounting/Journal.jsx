// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { MoreVertical } from "lucide-react";
// // import Sidebar from "../Sidebar";
// import TopNav from "/src/components/accounting/TopNav.jsx";

// const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

// const JournalPage = () => {
//   const [search, setSearch] = useState("");
//   const [view, setView] = useState("list");
//   const [journalData, setJournalData] = useState([]);
//   const [newJournal, setNewJournal] = useState({
//     journal_name: "",
//     type: "",
//     description: "",
//   });
//   const [actionDropdown, setActionDropdown] = useState(null); // row id to open dropdown
//   const [editJournal, setEditJournal] = useState(null); // for editing existing journal

//   // Fetch journals
//   const fetchJournals = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/account/journal_details/`);
//       setJournalData(res.data);
//     } catch (err) {
//       console.error("Error fetching journals:", err);
//     }
//   };

//   useEffect(() => {
//     fetchJournals();
//   }, []);

//   const filteredData = journalData.filter(
//     (item) =>
//       item.journal_name.toLowerCase().includes(search.toLowerCase()) ||
//       item.type.toLowerCase().includes(search.toLowerCase()) ||
//       (item.code && item.code.toLowerCase().includes(search.toLowerCase())) ||
//       (item.description &&
//         item.description.toLowerCase().includes(search.toLowerCase()))
//   );

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (editJournal) {
//       setEditJournal((prev) => ({ ...prev, [name]: value }));
//     } else {
//       setNewJournal((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   // CREATE
//   const handleSave = async () => {
//     try {
//       if (editJournal) {
//         // UPDATE existing journal
//         await axios.put(
//           `${API_URL}/account/journal_update/${editJournal.id}/`,
//           editJournal
//         );
//         setJournalData((prev) =>
//           prev.map((item) => (item.id === editJournal.id ? editJournal : item))
//         );
//         setEditJournal(null);
//       } else {
//         // CREATE new journal
//         const res = await axios.post(
//           `${API_URL}/account/journal_create/`,
//           newJournal
//         );
//         setJournalData((prev) => [...prev, res.data]);
//         setNewJournal({ journal_name: "", type: "", description: "" });
//       }
//       setView("list");
//     } catch (err) {
//       console.error("Save failed:", err.response?.data || err);
//     }
//   };

//   // DELETE
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this journal?")) return;
//     try {
//       await axios.delete(`${API_URL}/account/journal_delete/${id}/`);
//       setJournalData((prev) => prev.filter((item) => item.id !== id));
//     } catch (err) {
//       console.error("Delete failed:", err);
//     }
//   };

//   // Export CSV
//   const handleExport = () => {
//     const headers = ["Journal Name", "Type", "Code", "Description"];
//     const rows = journalData.map((item) => [
//       item.journal_name,
//       item.type,
//       item.code || "",
//       item.description || "",
//     ]);

//     let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";
//     rows.forEach((row) => (csvContent += row.join(",") + "\n"));

//     const link = document.createElement("a");
//     link.href = encodeURI(csvContent);
//     link.download = "journals.csv";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // Export PDF (placeholder)
//   const handleExportPDF = () => {
//     alert("PDF export not implemented yet.");
//   };

//   return (
//     // <div className="flex min-w-screen bg-gray-50">
//     //   <Sidebar />
//       <div className="flex flex-col">
//           {/* TopNav at the top */}
//           <TopNav />
//       <div className="flex-1 p-6 space-y-10">
//         {view === "list" && (
//           <div className="p-6 bg-white shadow rounded-lg">
//             <div className="flex justify-between items-center mb-4">
//               <button
//                 onClick={() => setView("new")}
//                 className="bg-purple-700 text-white px-4 py-2 rounded"
//               >
//                 New Journal
//               </button>
//               <input
//                 type="text"
//                 placeholder="Search Journals..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="border rounded px-3 py-2"
//               />
//             </div>

//             <div className="overflow-x-auto border rounded">
//               <table className="min-w-full border-collapse">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2 text-left">Journal Name</th>
//                     <th className="border px-4 py-2 text-left">Type</th>
//                     <th className="border px-4 py-2 text-left">Code</th>
//                     <th className="border px-4 py-2 text-left">Description</th>
//                     <th className="border px-4 py-2 text-center">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredData.map((item) => (
//                     <tr key={item.id} className="hover:bg-gray-100">
//                       <td className="border px-4 py-2">{item.journal_name}</td>
//                       <td className="border px-4 py-2">{item.type}</td>
//                       <td className="border px-4 py-2">{item.code}</td>
//                       <td className="border px-4 py-2">{item.description}</td>
//                       <td className="border px-4 py-2 text-center relative">
//                         <button
//                           className="p-2 hover:bg-gray-200 rounded"
//                           onClick={() =>
//                             setActionDropdown(
//                               actionDropdown === item.id ? null : item.id
//                             )
//                           }
//                         >
//                           <MoreVertical size={18} />
//                         </button>
//                         {actionDropdown === item.id && (
//                           <div className="absolute right-2 top-10 bg-white border rounded shadow-lg z-10 w-32">
//                             <button
//                               onClick={() => {
//                                 setEditJournal(item);
//                                 setView("new");
//                                 setActionDropdown(null);
//                               }}
//                               className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                             >
//                               Edit
//                             </button>
//                             <button
//                               onClick={() => {
//                                 handleDelete(item.id);
//                                 setActionDropdown(null);
//                               }}
//                               className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
//                             >
//                               Delete
//                             </button>
//                             <button
//                               onClick={() => {
//                                 handleExport();
//                                 setActionDropdown(null);
//                               }}
//                               className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                             >
//                               Export CSV
//                             </button>
//                             <button
//                               onClick={() => {
//                                 handleExportPDF();
//                                 setActionDropdown(null);
//                               }}
//                               className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                             >
//                               Export PDF
//                             </button>
//                           </div>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {view === "new" && (
//           <div className="p-6 bg-white shadow rounded-lg max-w-lg">
//             <h2 className="text-gray-500 text-sm mb-1">Journal Name</h2>
//             <input
//               type="text"
//               name="journal_name"
//               value={editJournal ? editJournal.journal_name : newJournal.journal_name}
//               onChange={handleChange}
//               placeholder="Enter journal name"
//               className="w-full text-2xl border-b-2 border-gray-300 mb-4 py-1 focus:outline-none"
//             />

//             <h2 className="text-gray-500 text-sm mb-1">Type</h2>
//             <select
//               name="type"
//               value={editJournal ? editJournal.type : newJournal.type}
//               onChange={handleChange}
//               className="w-full border-b-2 border-gray-300 mb-4 py-1 focus:outline-none"
//             >
//               <option value="">Select Type</option>
//               <option value="Sales">Sales</option>
//               <option value="Purchase">Purchase</option>
//               <option value="Bank">Bank</option>
//               <option value="Miscellaneous">Miscellaneous</option>
//             </select>

//             <h2 className="text-gray-500 text-sm mb-1">Description</h2>
//             <input
//               type="text"
//               name="description"
//               value={editJournal ? editJournal.description : newJournal.description}
//               onChange={handleChange}
//               placeholder="Enter description"
//               className="w-full border-b-2 border-gray-300 mb-6 py-1 focus:outline-none"
//             />

//             <div className="flex justify-end space-x-4">
//               <button
//                 onClick={() => {
//                   setView("list");
//                   setEditJournal(null);
//                 }}
//                 className="px-4 py-2 border rounded text-gray-700"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="px-4 py-2 bg-purple-700 text-white rounded"
//               >
//                 {editJournal ? "Update" : "Save"}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default JournalPage;
// import React, { useState } from "react";
// import { MoreVertical } from "lucide-react";
// import TopNav from "/src/components/accounting/TopNav.jsx";
// import journalDataJson from "/src/components/accounting/journals.json"; // ✅ Import JSON directly

// const JournalPage = () => {
//   const [search, setSearch] = useState("");
//   const [journalData, setJournalData] = useState(journalDataJson);
//   const [actionDropdown, setActionDropdown] = useState(null);

//   const filteredData = journalData.filter(
//     (item) =>
//       item.journal_name.toLowerCase().includes(search.toLowerCase()) ||
//       item.type.toLowerCase().includes(search.toLowerCase()) ||
//       (item.code && item.code.toLowerCase().includes(search.toLowerCase())) ||
//       (item.description &&
//         item.description.toLowerCase().includes(search.toLowerCase()))
//   );

//   // Dummy delete (local only)
//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this journal?")) return;
//     setJournalData((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <div className="flex flex-col">
//       {/* Top Navigation */}
//       <TopNav />

//       {/* Page Content */}
//       <div className="flex-1 p-6 space-y-10">
//         <div className="p-6 bg-white shadow rounded-lg">
//           <div className="flex justify-between items-center mb-4">
//             <button
//               onClick={() => alert("Add New Journal")}
//               className="bg-purple-700 text-white px-4 py-2 rounded"
//             >
//               New Journal
//             </button>
//             <input
//               type="text"
//               placeholder="Search Journals..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="border rounded px-3 py-2"
//             />
//           </div>

//           <div className="overflow-x-auto border rounded">
//             <table className="min-w-full border-collapse">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="border px-4 py-2 text-left">Journal Name</th>
//                   <th className="border px-4 py-2 text-left">Type</th>
//                   <th className="border px-4 py-2 text-left">Code</th>
//                   <th className="border px-4 py-2 text-left">Description</th>
//                   <th className="border px-4 py-2 text-center">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.map((item) => (
//                   <tr key={item.id} className="hover:bg-gray-100">
//                     <td className="border px-4 py-2">{item.journal_name}</td>
//                     <td className="border px-4 py-2">{item.type}</td>
//                     <td className="border px-4 py-2">{item.code}</td>
//                     <td className="border px-4 py-2">{item.description}</td>
//                     <td className="border px-4 py-2 text-center relative">
//                       <button
//                         className="p-2 hover:bg-gray-200 rounded"
//                         onClick={() =>
//                           setActionDropdown(
//                             actionDropdown === item.id ? null : item.id
//                           )
//                         }
//                       >
//                         <MoreVertical size={18} />
//                       </button>
//                       {actionDropdown === item.id && (
//                         <div className="absolute right-2 top-10 bg-white border rounded shadow-lg z-10 w-32">
//                           <button
//                             onClick={() => {
//                               alert(`Edit Journal: ${item.journal_name}`);
//                               setActionDropdown(null);
//                             }}
//                             className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                           >
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => {
//                               handleDelete(item.id);
//                               setActionDropdown(null);
//                             }}
//                             className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
//                           >
//                             Delete
//                           </button>
//                           <button
//                             onClick={() => {
//                               alert("Export CSV (not implemented yet)");
//                               setActionDropdown(null);
//                             }}
//                             className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                           >
//                             Export CSV
//                           </button>
//                           <button
//                             onClick={() => {
//                               alert("Export PDF (not implemented yet)");
//                               setActionDropdown(null);
//                             }}
//                             className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                           >
//                             Export PDF
//                           </button>
//                         </div>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//                 {filteredData.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={5}
//                       className="text-center text-gray-500 py-4"
//                     >
//                       No journals found.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JournalPage;










import React, { useState } from "react";
import TopNav from "/src/components/TopNav.jsx";
import journalDataJson from "/src/components/accounting/journals.json";
import { Trash, Edit, FileText, Download } from "lucide-react"; // Import new icons

const JournalPage = () => {
  const [search, setSearch] = useState("");
  const [journalData, setJournalData] = useState(journalDataJson);
  // New state to manage selected items
  const [selectedItems, setSelectedItems] = useState([]);

  const filteredData = journalData.filter(
    (item) =>
      item.journal_name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase()) ||
      (item.code && item.code.toLowerCase().includes(search.toLowerCase())) ||
      (item.description &&
        item.description.toLowerCase().includes(search.toLowerCase()))
  );

  // Function to handle "select all" checkbox
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = filteredData.map((item) => item.id);
      setSelectedItems(allIds);
    } else {
      setSelectedItems([]);
    }
  };

  // Function to handle individual checkbox selection
  const handleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Delete function to handle multiple selected items
  const handleDelete = () => {
    if (!window.confirm(`Are you sure you want to delete ${selectedItems.length} journal(s)?`)) return;
    setJournalData((prev) => prev.filter((item) => !selectedItems.includes(item.id)));
    setSelectedItems([]); // Clear selection after deletion
  };

  const isAllSelected = filteredData.length > 0 && selectedItems.length === filteredData.length;

  return (
    <div className="flex flex-col">
      <TopNav />

      <div className="flex-1 p-6 space-y-10">
        <div className="p-6 bg-white shadow rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => alert("Add New Journal")}
              className="bg-purple-700 text-white px-4 py-2 rounded"
            >
              New Journal
            </button>
            <input
              type="text"
              placeholder="Search Journals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>

          {/* New Action Bar for Selected Items */}
          {selectedItems.length > 0 && (
            <div className="flex justify-center items-center space-x-4 bg-gray-100 p-3 rounded-lg my-4">
              <span className="text-sm text-gray-700 font-medium">
                {selectedItems.length} selected
              </span>
              <button
                onClick={() => alert(`Editing ${selectedItems.length} item(s)`)}
                className="flex items-center space-x-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200"
              >
                <Edit size={16} />
                <span>Edit</span>
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center space-x-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200"
              >
                <Trash size={16} />
                <span>Delete</span>
              </button>
              <button
                onClick={() => alert("Exporting selected as CSV")}
                className="flex items-center space-x-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200"
              >
                <FileText size={16} />
                <span>Export CSV</span>
              </button>
              <button
                onClick={() => alert("Exporting selected as PDF")}
                className="flex items-center space-x-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-200"
              >
                <Download size={16} />
                <span>Export PDF</span>
              </button>
            </div>
          )}

          <div className="overflow-x-auto border rounded">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border px-4 py-2 text-left w-12">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th className="border px-4 py-2 text-left">Journal Name</th>
                  <th className="border px-4 py-2 text-left">Type</th>
                  <th className="border px-4 py-2 text-left">Code</th>
                  <th className="border px-4 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-100">
                    <td className="border px-4 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => handleSelectItem(item.id)}
                      />
                    </td>
                    <td className="border px-4 py-2">{item.journal_name}</td>
                    <td className="border px-4 py-2">{item.type}</td>
                    <td className="border px-4 py-2">{item.code}</td>
                    <td className="border px-4 py-2">{item.description}</td>
                  </tr>
                ))}
                {filteredData.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center text-gray-500 py-4"
                    >
                      No journals found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalPage;