import {  useState } from "react";
import { authLogin } from "../../axios/api";
import "./style.css";
import { Link, useNavigate } from "react-router-dom";

const ComponentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const Api = async () => {
    try {
      const res = await authLogin.post("", {
        userName: email,
        password: password,
      });
      const {user, message, accessToken, refreshToken} = res.data;
      console.log(accessToken);
      console.log(refreshToken);
      
      
      // luư access và refresh token vào session
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", refreshToken);
      // (tuỳ chọn) lưu user để reload vẫn còn
      sessionStorage.setItem("user", JSON.stringify(user));
      navigate('/dashboard');
      console.log("message", message);
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    Api();
  }

  return (
    <div className="card">
      <h1>Đăng nhập</h1>
      <form className="form" action="#" method="post">
        <div className="row">
          <label for="email">Email</label>
          <input
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Nhập email"
            autocomplete="email"
            style={{fontSize:'15px'}}
            required
          />
        </div>

        <div className="row">
          <label for="password">Password</label>
          <input
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Nhập mật khẩu"
            autocomplete="current-password"
            style={{fontSize:'15px'}}
            required
          />
        </div>

        
        <Link className="forgot" to="/change-password">
          Đổi mật khẩu
        </Link>

        <div className="actions">
          <button type="submit" onClick={handleLogin}>Đăng nhập</button>
        </div>
      </form>
    </div>
  );
};
export default ComponentLogin;
