import iconDelete from "../../../../image/icon-delete.jpg";
import iconEdit from "../../../../image/icon-edit.png";
import { useSelector, useDispatch } from "react-redux";
import { selectDataBranch, selectOpenForm, selectStatusPage } from "../../../reducers/store";
import {apiBranch, apiCategory, refreshToken} from '../../../axios/api'
import { setDataUpdate } from "../../../reducers/dataUpdateSlice";
import { useNavigate } from "react-router-dom";
import { setOpenForm, setStatusForm } from "../../../reducers/statusFormSlice";
import { removeBranch } from "../../../reducers/branchSlice";
import { useEffect } from "react";
// import {  useState } from "react";

const ComponentTableBranchOrCategory = () => { // branch hoặc categories
  const dispatch = useDispatch();
  // const navigate = useNavigate();
  const data = useSelector(selectDataBranch);
  const statusPage = useSelector(selectStatusPage);

  const handleUpdate = (data) => {
    console.log(data);
    dispatch(setStatusForm('Update'));
    dispatch(setOpenForm(true));
    dispatch(setDataUpdate(data));
  };
  const handleDelete = (id) => {
    if(statusPage === 'Branch')
      apiDeleteBranch(id);
    else 
      apiDeleteCategory(id)

  };
  // delete branch
  const apiDeleteBranch = async (branchId) => {
    try {
      const res = await apiBranch.delete(`/${branchId}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(removeBranch(branchId ));
      alert(res.data.message);
    } catch (error) {
      console.log(error);
        apiRefresh()
    }
  };
  // delete categories
  const apiDeleteCategory = async (categoryId) => {

    try {
      const res = await apiCategory.delete(`/${categoryId}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const {id, message}= res.data;
      dispatch(removeBranch(id));
      alert(message);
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
        <th className="sticky">{statusPage==='Branch'?'Branch id':'Categories id'}</th>
        <th className="sticky">{statusPage==='Branch'?'Address':'name'}</th>
        <th className="sticky"></th>
      </tr>
    </thead>

    <tbody>
      {data.map((item) => (
        <tr key={item.Branch_id ?? item.Category_id}>
          <td>{item.Branch_id ?? item.Category_id}</td>
          <td>{item.Adress ?? item.Name}</td>
          <td>
            <div className="action-col">
                              <div className="icon-btn" onClick={()=>{handleUpdate(item)}}>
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
                              <div className="icon-btn" onClick={()=>{handleDelete(item.Branch_id ?? item.Category_id)}}>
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
