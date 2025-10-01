/*import React, { useEffect, useState } from "react";
import TopNav from "/src/components/accounting/TopNav.jsx";

export default function TrialBalance() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/account/trial_balance_view/")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching trial balance:", err));
  }, []);

  if (!data) {
    return null; // removed the "Loading Trial Balance..." UI
  }

  // Filter: only show accounts that have movement or balance
  const filteredRows = data.rows.filter((row) => {
    const endBalance = row.debit - row.credit;
    return row.debit !== 0 || row.credit !== 0 || endBalance !== 0;
  });

  return (
    <div className="flex flex-col">
      {/* TopNav at the top */
     /* <TopNav /> */
      /* Main Content }
      <div className="flex-1 p-10">
        <div className="bg-white shadow-lg rounded-lg w-full overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold text-gray-700">
              Trial Balance - Sept 2025
            </h2>
          </div>

          <table className="w-full text-sm text-right">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Account</th>
                <th className="px-4 py-3">Initial Balance</th>
                <th className="px-4 py-3">Sept 2025 Debit</th>
                <th className="px-4 py-3">Sept 2025 Credit</th>
                <th className="px-4 py-3">End Balance</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => {
                const initialBalance = 0;
                const endBalance = row.debit - row.credit;
                return (
                  <tr key={idx} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2 text-left">{row.account}</td>
                    <td className="px-4 py-2">{initialBalance.toFixed(2)}</td>
                    <td className="px-4 py-2">{row.debit.toFixed(2)}</td>
                    <td className="px-4 py-2">{row.credit.toFixed(2)}</td>
                    <td
                      className={`px-4 py-2 ${
                        endBalance < 0 ? "text-red-500" : ""
                      }`}
                    >
                      {endBalance.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-gray-100 font-semibold">
              <tr>
                <td className="px-4 py-2 text-left">Total</td>
                <td className="px-4 py-2">0.00</td>
                <td className="px-4 py-2">{data.total_debits.toFixed(2)}</td>
                <td className="px-4 py-2">{data.total_creditd.toFixed(2)}</td>
                <td className="px-4 py-2">0.00</td>
              </tr>
            </tfoot>
          </table>

          {/* No rows message }
          {filteredRows.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No journal entries found for this period.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}*/























import React, { useEffect, useState } from "react";
import TopNav from "../TopNav.jsx";
import * as XLSX from "xlsx";

export default function TrialBalance() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/account/trial_balance_view/")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching trial balance:", err));
  }, []);

  const rows = data?.rows || [];
  const totalDebits = data?.total_debits || 0;
  const totalCredits = data?.total_credits || 0;

  const filteredRows = rows.filter((row) => {
    const endBalance = row.debit - row.credit;
    return row.debit !== 0 || row.credit !== 0 || endBalance !== 0;
  });

  const handleExportXLSX = () => {
    setIsLoading(true);

    const tableHeaders = [
      "Account",
      "Initial Balance",
      "Debit",
      "Credit",
      "End Balance",
    ];

    const tableData = filteredRows.map((row) => ({
      Account: row.account,
      "Initial Balance": (row.initial_balance || 0).toFixed(2),
      Debit: row.debit.toFixed(2),
      Credit: row.credit.toFixed(2),
      "End Balance": (row.debit - row.credit).toFixed(2),
    }));

    // Add totals row
    tableData.push({
      Account: "Total",
      "Initial Balance": (0).toFixed(2),
      Debit: totalDebits.toFixed(2),
      Credit: totalCredits.toFixed(2),
      "End Balance": (totalDebits - totalCredits).toFixed(2),
    });

    const worksheet = XLSX.utils.json_to_sheet(tableData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Trial Balance");

    // Write and download the file
    XLSX.writeFile(workbook, "TrialBalance_Sept2025.xlsx");
    
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col">
      <TopNav />
      <div className="flex-1 p-6">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              Trial Balance - Sept 2025
            </h2>
            <button
              onClick={handleExportXLSX}
              className="bg-gray-700 text-white px-4 py-2 rounded-md  "
              disabled={filteredRows.length === 0 || isLoading}
            >
              {isLoading ? "Exporting..." : "Export "}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-200 text-gray-700">
                <tr>
                  <th className="px-4 py-2 text-left">Account</th>
                  <th className="px-4 py-2 text-left">Initial Balance</th>
                  <th className="px-4 py-2 text-left">Debit</th>
                  <th className="px-4 py-2 text-left">Credit</th>
                  <th className="px-4 py-2 text-left">End Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRows.map((row, idx) => {
                  const initialBalance = row.initial_balance || 0;
                  const endBalance = row.debit - row.credit;
                  return (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-50 ${
                        endBalance < 0 ? "bg-red-50" : ""
                      }`}
                    >
                      <td className="px-4 py-2">{row.account}</td>
                      <td className="px-4 py-2">{initialBalance.toFixed(2)}</td>
                      <td className="px-4 py-2">{row.debit.toFixed(2)}</td>
                      <td className="px-4 py-2">{row.credit.toFixed(2)}</td>
                      <td
                        className={`px-4 py-2 ${
                          endBalance < 0 ? "text-red-500" : ""
                        }`}
                      >
                        {endBalance.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-gray-200 font-semibold">
                <tr>
                  <td className="px-4 py-2">Total</td>
                  <td className="px-4 py-2">0.00</td>
                  <td className="px-4 py-2">{totalDebits.toFixed(2)}</td>
                  <td className="px-4 py-2">{totalCredits.toFixed(2)}</td>
                  <td className="px-4 py-2">
                    {(totalDebits - totalCredits).toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}