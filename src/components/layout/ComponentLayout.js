import ComponentChange from "../auth/changepassword/ComponentChange";
import ComponentLogin from "../auth/login/ComponentLogin";
import ComponentContent from "../dashboard/content/ComponentContent";
import ComponentInfoUser from "../dashboard/infouser/ComponentInfoUser";
import ComponentNavBar from "../dashboard/navbar/ComponentNavBar";
import ComponentSideBar from "../dashboard/sidebar/ComponentSideBar";
import { useSelector } from "react-redux";
import "./style.css";
import { selectStatusPage } from "../reducers/store";

const ComponentLayout = ({ children }) => {
  const statusPage = useSelector(selectStatusPage);
  if (children === "auth")
    return (
      <div className="layout-auth">
        <ComponentLogin />
      </div>
    );
  else if (children === "change-password")
    return (
      <div className="layout-auth">
        <ComponentChange />
      </div>
    );
  else
    return (
      <div className="layout-dashboard">
        <div className="dashboard-side-bar">
          <ComponentSideBar />
        </div>
        <div className="dashboard-container">
          <div className="dashboard-container-info-user">
            <ComponentInfoUser/>
          </div>
          <div className="dashboard-container-content">

            <div className="dashboard-container-content-title">{statusPage} Managerment </div>

            <div className="dashboard-container-content-layout">
              <div className="dashboard-container-content-layout-navbar">
                <ComponentNavBar/>
              </div>
              <div className="dashboard-container-content-layout-table">
                <ComponentContent/>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
};
export default ComponentLayout;
