import iconDelete from "../../../../image/icon-delete.jpg";
import iconEdit from "../../../../image/icon-edit.png";
import { useSelector, useDispatch } from "react-redux";
import { selectDataBranch, selectOpenForm, selectStatusPage, selectTopping } from "../../../reducers/store";
import {apiBranch, apiCategory, apiTopping, refreshToken} from '../../../axios/api'
import { setDataUpdate } from "../../../reducers/dataUpdateSlice";
import { useNavigate } from "react-router-dom";
import { setOpenForm, setStatusForm } from "../../../reducers/statusFormSlice";
import { removeBranch } from "../../../reducers/branchSlice";
import { useEffect } from "react";
import { removeTopping } from "../../../reducers/toppingSlice";
// import {  useState } from "react";

const ComponentTableBranchOrCategory = () => { // branch hoặc categories
  const dispatch = useDispatch();
  // const navigate = useNavigate();
  const data = useSelector(selectTopping);
  const statusPage = useSelector(selectStatusPage);

  const handleUpdate = (data) => {
    console.log(data);
    dispatch(setStatusForm('Update'));
    dispatch(setOpenForm(true));
    dispatch(setDataUpdate(data));
  };
  const handleDelete = (id) => {
    apiDeleteTopping(id);
  };
  // delete topping
  const apiDeleteTopping = async (id) => {
    try {
      const res = await apiTopping.delete(`/${id}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(removeTopping(id));
      alert(res.data.message);
    } catch (error) {
      console.log(error);
        apiRefresh()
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
  
  return (
   <div className="table-scroll">
  <table className="tbl">
    <thead>
      <tr>
        <th className="sticky">Topping id</th>
        <th className="sticky">Topping name</th>
        <th className="sticky">Price</th>
        <th className="sticky"></th>
      </tr>
    </thead>

    <tbody>
      {data.map((item) => (
        <tr key={item.Topping_id}>
          <td>{item.Topping_id}</td>
          <td>{item.topping_name}</td>
          <td>{item.Price}</td>
          <td>
            <div className="action-col">
              <div className="icon-btn" onClick={() => handleUpdate(item)}>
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

              <div
                className="icon-btn"
                onClick={() => handleDelete(item.Topping_id)}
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
      ))}
    </tbody>
  </table>
</div>

  );
};
export default ComponentTableBranchOrCategory;
