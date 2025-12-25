import axios from "axios";
// api đăng nhập
const root = 'http://localhost:3000';
// instan
export const authLogin = axios.create({
    baseURL:`${root}/auth/login`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});

export const authChange = axios.create({
    baseURL:`${root}/auth/change-password`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});