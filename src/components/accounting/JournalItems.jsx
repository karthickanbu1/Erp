import React, { useEffect, useState } from "react";
import TopNav from "/src/components/TopNav.jsx";

const JournalItems = () => {
  const [items, setItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [editItem, setEditItem] = useState(null);

  // Fetch data from backend API
  const fetchItems = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/account/journal_items_details/");
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching journal items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Checkbox selection
  const handleCheckboxChange = (journalEntryId) => {
    setSelectedItems((prev) =>
      prev.includes(journalEntryId)
        ? prev.filter((id) => id !== journalEntryId)
        : [...prev, journalEntryId]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map((item) => item.journalentry));
    }
  };

  // Delete function
  const handleDelete = async () => {
    if (selectedItems.length === 0) return;
    if (!window.confirm("Are you sure you want to delete the selected Journal Entries?")) return;

    try {
      await Promise.all(
        selectedItems.map((id) =>
          fetch(`http://127.0.0.1:8000/account/journal_entry_delete/${id}/`, { method: "DELETE" })
        )
      );
      setSelectedItems([]);
      fetchItems();
    } catch (error) {
      console.error("Error deleting journal entries:", error);
    }
  };

  // Edit function
  const handleEdit = () => {
    if (selectedItems.length !== 1) {
      alert("Please select only one journal entry to edit.");
      return;
    }
    const item = items.find((i) => i.journalentry === selectedItems[0]);
    setEditItem(item);
  };

  const handleExportCSV = () => {
    if (selectedItems.length === 0) return;
    const headers = ["Account", "Journal Entry", "Partner", "Label", "Debit", "Credit"];
    const rows = items
      .filter((item) => selectedItems.includes(item.journalentry))
      .map((item) => [item.account, item.journalentry, item.partner, item.label, item.debit, item.credit]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "journal_items.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col">
      <TopNav />
      <div className="flex-1 p-6">
        {/* Top bar with actions */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Journal Items</h1>
          <div className="flex space-x-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-gray-700 text-white rounded shadow hover:bg-gray-800"
            >
              Export
            </button>
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Journal Items Table */}
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === items.length && items.length > 0}
                    onChange={handleSelectAll}
                    className="form-checkbox"
                  />
                </th>
                <th className="px-4 py-2 text-left">Account</th>
                <th className="px-4 py-2 text-left">Journal Entry</th>
                <th className="px-4 py-2 text-left">Partner</th>
                <th className="px-4 py-2 text-left">Label</th>
                <th className="px-4 py-2 text-left">Debit</th>
                <th className="px-4 py-2 text-left">Credit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((item, index) => (
                <tr
                  key={index}
                  className={`hover:bg-gray-50 ${
                    selectedItems.includes(item.journalentry) ? "bg-blue-100" : ""
                  }`}
                >
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.journalentry)}
                      onChange={() => handleCheckboxChange(item.journalentry)}
                      className="form-checkbox"
                    />
                  </td>
                  <td className="px-4 py-2">{item.account}</td>
                  <td className="px-4 py-2">{item.journalentry}</td>
                  <td className="px-4 py-2">{item.partner}</td>
                  <td className="px-4 py-2">{item.label}</td>
                  <td className="px-4 py-2">{item.debit}</td>
                  <td className="px-4 py-2">{item.credit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-4 text-gray-600">
          Showing {items.length} of {items.length}
        </div>
      </div>

      {/* Edit Modal */}
      {editItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-[600px]">
            <h2 className="text-xl font-bold mb-4">Edit Journal Item</h2>
            {/* Example edit fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-500 text-sm">Account</label>
                <input
                  type="text"
                  value={editItem.account}
                  onChange={(e) => setEditItem({ ...editItem, account: e.target.value })}
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Partner</label>
                <input
                  type="text"
                  value={editItem.partner}
                  onChange={(e) => setEditItem({ ...editItem, partner: e.target.value })}
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Label</label>
                <input
                  type="text"
                  value={editItem.label}
                  onChange={(e) => setEditItem({ ...editItem, label: e.target.value })}
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Debit</label>
                <input
                  type="number"
                  value={editItem.debit}
                  onChange={(e) => setEditItem({ ...editItem, debit: e.target.value })}
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Credit</label>
                <input
                  type="number"
                  value={editItem.credit}
                  onChange={(e) => setEditItem({ ...editItem, credit: e.target.value })}
                  className="w-full border p-2 rounded mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <button
                className="bg-purple-700 text-white px-4 py-2 rounded"
                onClick={() => {
                  // Update backend API here if needed
                  alert("Update functionality not implemented yet");
                  setEditItem(null);
                  setSelectedItems([]);
                }}
              >
                Save
              </button>
              <button
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded"
                onClick={() => setEditItem(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalItems;
