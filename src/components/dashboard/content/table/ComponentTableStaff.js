import iconDelete from "../../../../image/icon-delete.jpg";
import iconEdit from "../../../../image/icon-edit.png";
import { useSelector, useDispatch } from "react-redux";
import { selectDataTable } from "../../../reducers/store";
import {  apiStaff, refreshToken } from "../../../axios/api";
import { removeDataTable, setDataTable } from "../../../reducers/dataTableSlice";
import { setStatusForm } from "../../../reducers/statusFormSlice";
import { setDataUpdate } from "../../../reducers/dataUpdateSlice";
import { useNavigate } from "react-router-dom";

const ComponentTableStaff = () => {
  const data = useSelector(selectDataTable);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //delete
  const apiDeleteStaff = async(staffCode)=>{
    try {
      const res =await apiStaff.delete(`/${staffCode}`,{
        headers:{
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        }
      });
      dispatch(removeDataTable({ field: "Staff_code", value: staffCode }));
      alert(res.data.message);
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401)
        apiRefresh();
    }
  }
  
  const handleDelete=({Staff_code})=>{
    apiDeleteStaff(Staff_code);
  }
  const handleUpdate = (data) => {
      dispatch(setStatusForm('update'));
      dispatch(setDataUpdate(data));
      navigate('/form')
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
  
  return (
    <table cellpadding="10" cellspacing="0">
      <thead>
        <tr>
          <th style={{ width: "140px;" }}>Staff code</th>
          <th style={{ width: "260px;" }}>Full name</th>
          <th style={{ width: "260px;" }}>email</th>
          <th style={{ width: "260px;" }}>gender</th>
          <th style={{ width: "260px;" }}>Phone</th>
          <th style={{ width: "260px;" }}>Birth day</th>
          <th style={{ width: "110px;" }}>Branch</th>
          <th >Role</th>
          <th className="actions" style={{ width: "70px;" }}></th>
        </tr>
      </thead>

      <tbody>
         {data.map((item) => {
          return <tr>
          <td className="code">{item.Staff_code}</td>
          <td className="email">{item.Full_name}</td>
          <td>{item.Email}</td>
          <td> {item.Gender}</td>
          <td>{item.Number_phone}</td>
          <td>{item.Birth_day}</td>
          <td>{item.branchAddress}</td>
          <td>{item.role}</td>
          <td className="actions">
            <div className="action-col">
              <div className="icon-btn" 
                  onClick={()=>{handleUpdate(item)}}
              >
                <img
                  src={iconEdit}
                  alt="icon edit"
                  style={{
                    width: "20px",
                    height: "20px",
                    backgroundColor: "#fff",
                  }}
                />
              </div>
              <div className="icon-btn" 
                  onClick={()=>{handleDelete(item)}}
              >
                <img
                  src={iconDelete}
                  alt="icon delete"
                  style={{
                    width: "20px",
                    height: "20px",
                    backgroundColor: "#fff",
                  }}
                />
              </div>
            </div>
          </td>
        </tr>
         })}
        
      </tbody>
    </table>
  );
};
export default ComponentTableStaff;
