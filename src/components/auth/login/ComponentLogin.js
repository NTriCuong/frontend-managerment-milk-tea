import { useState } from "react";
import { authLogin } from "../../axios/api";
import { useDispatch } from "react-redux";
import "./style.css";
import { setInfoUser } from "../../reducers/infoUser";
import {setAccessToken, setRefreshToken} from "../../reducers/authSlice";

const ComponentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const Api = async () => {
    try {
      const res = await authLogin.post("", {
        userName: email,
        password: password,
      });
      const {user} = res.data;
      const {accessToken, refreshToken} = res.data;
      const massage = res.data.message;
      dispatch(setInfoUser(user));
      dispatch(setAccessToken(accessToken));
      dispatch(setRefreshToken(refreshToken));
      console.log("message", massage);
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

        <a className="forgot" href="#">
          Đổi mật khẩu
        </a>

        <div className="actions">
          <button type="submit" onClick={handleLogin}>Đăng nhập</button>
        </div>
      </form>
    </div>
  );
};
export default ComponentLogin;
