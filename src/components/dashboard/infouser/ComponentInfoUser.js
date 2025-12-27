import "./style.css";
import avatarUser from "../../../image/icon-user.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authLogout } from "../../axios/api";
const ComponentInfoUser = () => {
  const navigate = useNavigate();
  const [statusLogout, setStatusLogout] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("user")) ?? null;
  const hanleUser = () => {
    setStatusLogout(!statusLogout);
  };
  const handleLogout = () => {
    apiLogout();
    // làm sạch local storage
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("user");
    navigate("/"); // đến login
  };
  const apiLogout = async () => {
    try {
      await authLogout.post(
        "",
        { userName: "email", },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
          },
        }
      );
    } catch (error) {
      console.error("error", error);
    }
  };
  return (
    <div className="info-user">
      <img
        src={avatarUser}
        alt=""
        className="info-user-avatar"
        style={{ cursor: "pointer" }}
        onClick={hanleUser}
      />
      <div style={{ cursor: "pointer" }} onClick={hanleUser}>
        {user.userName}
      </div>
      <div
        className="info-user-logout"
        style={statusLogout ? { display: "block" } : { display: "none" }}
        onClick={handleLogout}
      >
        Đăng xuất
      </div>
    </div>
  );
};
export default ComponentInfoUser;
