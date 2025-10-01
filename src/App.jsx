import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/Home";
import Customer from "./components/customermanage/Customer";
import Invoice from "./components/customermanage/Invoice";
import Payment from "./components/customermanage/Payment";
import Product from "./components/customermanage/Product";

import Transaction from "./components/Transaction";
import Vendor from "./components/Vendor";
import Journal from "./components/accounting/Journal";
import ChartOfAccounts from "./components/accounting/ChartOfAccounts";
import JournalEntry from "./components/accounting/JournalEntry";
import JournalItems from "./components/accounting/JournalItems";
import Trialbalance from "./components/accounting/Trialbalance";
import Ledger from "./components/accounting/Ledger";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/product" element={<Product />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/vendor" element={<Vendor />} />

        {/* Accounting Pages */}
        <Route path="/journal" element={<Journal />} />
        <Route path="/chartofaccounts" element={<ChartOfAccounts />} />
        <Route path="/journalentry" element={<JournalEntry />} />
        <Route path="/journalitems" element={<JournalItems />} />
        <Route path="/trialbalance" element={<Trialbalance />} />
        <Route path="/ledger" element={<Ledger />} />
      </Routes>
    </Router>
  );
};

export default App;
