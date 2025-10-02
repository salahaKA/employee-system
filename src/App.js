import React from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import PageNotFound from "./Components/PageNotFound";
import EmployeeForm from "./Components/EmployeeForm";
import EmployeeTable from "./Components/EmployeeTable";
import EmployeeView from "./Components/EmployeeView";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EmployeeForm />} />
          <Route path="/employeeForm" element={<EmployeeForm />} />
          <Route path="/employeeTable" element={<EmployeeTable />} />
          <Route path="/employeeView" element={<EmployeeView />} />
          <Route path="/employeeView/:id" element={<EmployeeView />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
