import { useEffect, useState } from "react";
import "./style.css";
import { Link, useNavigate } from "react-router-dom";
import {
  apiBranch,
  apiStaff,
  refreshToken,
} from "../../axios/api";
import { useSelector, useDispatch } from "react-redux";
import {
  selectDataBranch,
  selectDataUpdate,
  selectStatusForm,
} from "../../reducers/store";
import { setBranch } from "../../reducers/branchSlice";
export default function ProductForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("Nam");
  const [birthDay, setBirthDay] = useState("");
  const [numberPhone, setNumberPhone] = useState("");
  const [branchId, setBranchId] = useState(1);
  const [roleId, setRoleId] = useState(3);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dataForm = useSelector(selectDataUpdate);
  const statusForm = useSelector(selectStatusForm);
  const listBranch = useSelector(selectDataBranch);

  const apiFindStaffByStaffCode = async()=>{
    try {
          const res =await apiStaff.get(`/${dataForm.Staff_code}`,{
            headers:{
              Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
            }
          });
          const {Full_name, Gender, Birth_day, Number_phone, Email, Branch_id, Role_id} = res.data;
          setFullName(Full_name);
          setGender(Gender);
          setBirthDay(Birth_day);
          setNumberPhone(Number_phone);
          setEmail(Email);
          setBranchId(Branch_id);
          setRoleId(Role_id);
        } catch (error) {
          console.log(error);
          if (error.response?.status === 401)
            apiRefresh();
        }
  }

  const apiGetAllBranch = async () => {
    try {
      const res = await apiBranch.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setBranch(res.data));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  };

  const apiRefresh = async () => {
    const userStr = sessionStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    const userName = user?.userName;
    try {
      const res = await refreshToken.post(
        "",
        { userName },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("refreshToken")}`,
          },
        }
      );
      const { accessToken, refreshToken: newRefreshToken } = res.data;
      // lưu lại token mới
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", newRefreshToken);
    } catch (error) {
      console.log(error);
    }
  };

  const apiAddStaff = async () => {
    try {
      const res = await apiStaff.post(
        "",
        {
          Full_name: fullName,
          Email: email,
          Gender: gender,
          Number_phone: numberPhone,
          Birth_day: birthDay,
          Branch_id: branchId,
          Role_id: roleId,
        },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
          },
        }
      );
      alert(res.data.message);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  };
  const apiUpdateStaff = async(data)=>{
      try {
        const res =await apiStaff.put(`/${dataForm.Staff_code}`,{
          fullName,
          gender,
          birthDay,
          numberPhone,
          email,
          branchId,
          roleId,
        },{
          headers:{
            Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
          }
        });
        alert(res.data.message);
        navigate('/dashboard');
      } catch (error) {
        console.log(error);
        if (error.response?.status === 401)
          apiRefresh();
      }
    }

  useEffect(() => {
    // apiFindProductByCode(dataForm.Product_code);
    apiFindStaffByStaffCode(dataForm.Staff_Code);
    apiGetAllBranch();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (statusForm == "Add") apiAddStaff();
    else
      apiUpdateStaff();
  };
  return (
    <>
      <form className="form-wrap" onSubmit={handleSubmit}>
        <Link
          to="/dashboard"
          style={{
            position: "absolute",
            top: "40px",
            left: "510px",
            cursor: "pointer",
          }}
        >
          ← back
        </Link>
        <h2>{statusForm}</h2>
        <table className="form-table">
          <tbody>
            <tr>
              <td style={{ textAlign: "start" }}>Full Name</td>
              <td>
                <input
                  className="form-control"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "start" }}>Email</td>
              <td>
                <input
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "start" }}>Number Phone</td>
              <td>
                <input
                  className="form-control"
                  value={numberPhone}
                  onChange={(e) => setNumberPhone(e.target.value)}
                  required
                />
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Role</td>
              <td>
                <select
                  className="form-control"
                  value={roleId}
                  onChange={(e) => setRoleId(Number(e.target.value))}
                >
                  <option value={1}>Quản Lý</option>
                  <option value={2}>Admin</option>
                  <option value={3}>Nhân Viên</option>
                </select>
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Gender</td>
              <td>
                <select
                  className="form-control"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value={"Nam"}>Nam</option>
                  <option value={"Nữ"}>Nữ</option>
                </select>
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Birth Day</td>
              <td>
                <input
                  className="form-control"
                  type="date"
                  value={birthDay}
                  onChange={(e) => setBirthDay(e.target.value)}
                  required
                />
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Branch</td>
              <td>
                <select
                  className="form-control"
                  value={branchId}
                  onChange={(e) => setBranchId(Number(e.target.value))}
                >
                  {(Array.isArray(listBranch) ? listBranch : []).map((item) => {
                    return (
                      <option key={item.Branch_id} value={item.Branch_id}>
                        {item.Adress}
                      </option>
                    );
                  })}
                </select>
              </td>
            </tr>
            <tr className="row-btn">
              <td colSpan={2}>
                <button className="btn-save" type="submit">
                  Lưu
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </>
  );
}
