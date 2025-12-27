import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ComponentLayout from "../layout/ComponentLayout";
import ComponentForm from "../dashboard/form/ComponentForm";
import ComponentFormStaff from "../dashboard/form/ComponentFormStaff";
import { useSelector } from "react-redux";
import { selectStatusPage } from "../reducers/store";

function AppRouter() {
  const toForm = useSelector(selectStatusPage);
  return (
    <Routes>
      <Route path="/" element={<ComponentLayout children="auth" />} />
      <Route
        path="/dashboard"
        element={<ComponentLayout children="dashboard" />}
      />
      <Route
        path="/change-password"
        element={<ComponentLayout children="change-password" />}
      />
      <Route
        path="/form"
        element={
          toForm === "Products" ? (
            <ComponentForm />
          ) : toForm === "Staffs" ? (
            <ComponentFormStaff />
          ) : null
        }
      />

    </Routes>
  );
}

export default AppRouter;
