import { useState } from "react";
import "./style.css";
import { changePassword, sendOtp } from "../../axios/api";
import { useNavigate } from "react-router-dom";

const ComponentChange = () => {
  const [email, setEmail] = useState('');
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [otp, setOtp] = useState('');

  const navigate = useNavigate();

  const handleSendOtp=()=>{
    apiSenOtp();
  }
  const handleConfirm=(e)=>{
    e.preventDefault();
    apiConfirm();
  }
  const apiConfirm = async()=>{
    try {
          const res = await changePassword.post("", {
              userName: email,
              otp: otp,
              newPassword: newPass
          });
          console.log(res.data?.message);
          alert(res.data?.message || "Đổi mật khẩu thành công");
          navigate('/');
        } catch (error) {
          const status = error?.response?.status;
          const msg = error?.response?.data?.message || "Đổi mật khẩu thất bại";

          console.error("confirm error:", status, error?.response?.data || error);
          alert(msg);
        }
  }
  const apiSenOtp = async ()=>{
     try {
          const res = await sendOtp.post("", {
            userName: email,
            oldPassword: oldPass
          });
          console.log(res.data?.message);
          alert(res.data?.message || "Đã gửi OTP");
        } catch (error) {
          const status = error?.response?.status;
          const msg = error?.response?.data?.message || "Gửi OTP thất bại";

          console.error("sendOtp error:", status, error?.response?.data || error);
          alert(msg);
        }
  }
  return (
    <div className="card">
      <a href="/" className="forgot" style={{position:'absolute', left:'340px', top:"170px"}}> ← back </a>
      <h1>Đổi mật khẩu</h1>
      <form className="form" onSubmit={handleConfirm} >

        <div className="row">
          <label for="email">Email</label>
          <input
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
          <label for="password">Old pass</label>
          <input
            name="password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
            type="password"
            placeholder="Nhập mật khẩu"
            autocomplete="current-password"
            style={{fontSize:'15px'}}
            required
          />
        </div>

        <div className="row">
          <label for="password">New pass</label>
          <input
            name="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            type="password"
            placeholder="Nhập mật khẩu mới"
            autocomplete="current-password"
            style={{fontSize:'15px'}}
            required
          />
        </div>

        <div className="row">
          <label for="password">OTP</label>
          <input
            name="password"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            type="password"
            placeholder="Nhập otp"
            autocomplete="current-password"
            style={{fontSize:'15px'}}
            required
          />
        </div>

        <div className="forgot" style={{cursor:'pointer'}} onClick={handleSendOtp}>
          Gửi Otp
        </div>

        <div className="actions">
          <button type="submit" >Đổi mật khẩu</button>
        </div>
      </form>
    </div>
  );
};
export default ComponentChange;
