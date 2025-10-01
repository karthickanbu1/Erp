import React, { useState } from "react";
import { Plus, Download, Save, X, Trash2, Edit } from "lucide-react";
import TopNav from "/src/components/TopNav";
import * as XLSX from "xlsx";

const Ledger = () => {
  const [tableData, setTableData] = useState([
    { id: 1, name: "Ledger Group A", excluded: "GAAP" },
    { id: 2, name: "Ledger Group B", excluded: "IFRS" },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newLedger, setNewLedger] = useState({ id: null, name: "", excluded: "" });
  const [selectedRows, setSelectedRows] = useState([]);

  const exportToExcel = () => {
    const worksheetData = [
      ["Ledger Group", "Excluded Journals"],
      ...tableData.map((row) => [row.name, row.excluded || ""]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Ledger Groups");
    XLSX.writeFile(workbook, "LedgerGroups.xlsx");
  };

  const handleSave = () => {
    if (!newLedger.name.trim()) return;

    if (isEditing) {
      setTableData(
        tableData.map((row) =>
          row.id === newLedger.id ? newLedger : row
        )
      );
      setIsEditing(false);
    } else {
      const newRow = { id: Date.now(), ...newLedger };
      setTableData([...tableData, newRow]);
    }

    setNewLedger({ id: null, name: "", excluded: "" });
    setIsAdding(false);
    setSelectedRows([]);
  };

  const handleDiscard = () => {
    setNewLedger({ id: null, name: "", excluded: "" });
    setIsAdding(false);
    setIsEditing(false);
    setSelectedRows([]);
  };

  const handleCheckboxChange = (id) => {
    setSelectedRows((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((rowId) => rowId !== id)
        : [...prevSelected, id]
    );
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete the selected ledger group(s)?")) {
      setTableData((prevData) =>
        prevData.filter((row) => !selectedRows.includes(row.id))
      );
      setSelectedRows([]);
    }
  };

  const handleEdit = () => {
    const rowToEdit = tableData.find((row) => row.id === selectedRows[0]);
    if (rowToEdit) {
      setNewLedger(rowToEdit);
      setIsAdding(true);
      setIsEditing(true);
      setSelectedRows([]);
    }
  };

  return (
    <div className="flex flex-col">
      <TopNav />

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Ledger Groups</h2>
          <div className="flex space-x-2">
            {isAdding ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-purple-700 text-white rounded shadow hover:bg-purple-800 flex items-center"
                >
                  <Save className="inline w-4 h-4 mr-1" />
                  Save
                </button>
                <button
                  onClick={handleDiscard}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded shadow hover:bg-gray-400 flex items-center"
                >
                  <X className="inline w-4 h-4 mr-1" />
                  Discard
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEdit}
                  disabled={selectedRows.length !== 1}
                  className={`px-4 py-2 rounded shadow flex items-center ${
                    selectedRows.length === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-400 text-gray-700 cursor-not-allowed'
                  }`}
                >
                  <Edit className="inline w-4 h-4 mr-1" />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  disabled={selectedRows.length === 0}
                  className={`px-4 py-2 rounded shadow flex items-center ${
                    selectedRows.length > 0 ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-400 text-gray-700 cursor-not-allowed'
                  }`}
                >
                  <Trash2 className="inline w-4 h-4 mr-1" />
                  Delete
                </button>
                <button
                  onClick={() => setIsAdding(true)}
                  className="px-4 py-2 bg-purple-700 text-white rounded shadow hover:bg-purple-800 flex items-center"
                >
                  <Plus className="inline w-4 h-4 mr-1" />
                  New
                </button>
                <button
                  onClick={exportToExcel}
                  className="px-4 py-2 bg-gray-700 text-white rounded shadow hover:bg-gray-800 flex items-center"
                >
                  <Download className="inline w-4 h-4 mr-1" />
                  Export
                </button>
              </>
            )}
          </div>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">
                  <input
                    type="checkbox"
                    className="form-checkbox"
                    onChange={() => {
                      if (selectedRows.length === tableData.length) {
                        setSelectedRows([]);
                      } else {
                        setSelectedRows(tableData.map((row) => row.id));
                      }
                    }}
                    checked={selectedRows.length === tableData.length && tableData.length > 0}
                    />
                </th>
                <th className="px-4 py-2 text-left">Ledger Group</th>
                <th className="px-4 py-2 text-left">Excluded Journals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tableData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      checked={selectedRows.includes(row.id)}
                      onChange={() => handleCheckboxChange(row.id)}
                    />
                  </td>
                  <td className="px-4 py-2">{row.name}</td>
                  <td className="px-4 py-2">{row.excluded}</td>
                </tr>
              ))}

              {isAdding && !isEditing && (
                <tr className="bg-white">
                  <td className="px-4 py-2"></td>
                  <td className="px-4 py-2">
                    <input
                      type="text"
                      placeholder="Ledger Group"
                      value={newLedger.name}
                      onChange={(e) =>
                        setNewLedger({ ...newLedger, name: e.target.value })
                      }
                      className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-purple-400"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="text"
                      placeholder="Excluded Journals"
                      value={newLedger.excluded}
                      onChange={(e) =>
                        setNewLedger({ ...newLedger, excluded: e.target.value })
                      }
                      className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-purple-400"
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ledger;