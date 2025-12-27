import iconDelete from "../../../../image/icon-delete.jpg";
import iconEdit from "../../../../image/icon-edit.png";
import { useSelector, useDispatch } from "react-redux";
import { selectDataTable } from "../../../reducers/store";
import {apiProduct, refreshToken} from '../../../axios/api'
import { removeDataTable } from "../../../reducers/dataTableSlice";
import { setDataUpdate } from "../../../reducers/dataUpdateSlice";
import { useNavigate } from "react-router-dom";
import { setStatusForm } from "../../../reducers/statusFormSlice";
// import {  useState } from "react";

const ComponentTableProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const data = useSelector(selectDataTable);

  const handleUpdate = (data) => {
    dispatch(setStatusForm('update'));
    dispatch(setDataUpdate(data));
    navigate('/form')
  };
  const handleDelete = (productCode) => {
    apiDeleteProduct(productCode);
  };

  const apiDeleteProduct = async (productCode) => {
    try {
      const res = await apiProduct.delete(`/${productCode}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(removeDataTable({ field: "Product_code", value: productCode }));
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
    <table>
      <thead>
        <th style={{ textAlign: "center",textAlign:'left', width: "140px;" }}>Product Code</th>
        <th style={{ textAlign: "center",textAlign:'left', width: "160px;" }}>Product Name</th>
        <th style={{ textAlign: "center",textAlign:'left', width: "160px;" }}>Category</th>
        <th style={{ textAlign: "center",textAlign:'left', width: "160px;" }}>Size</th>
        <th style={{ textAlign: "center",textAlign:'left', width: "70px;" }}></th>
      </thead>

      <tbody>
        {data.map((item) => {
          return (
            <tr>
              <td className="code">{item.Product_code}</td>
              <td className="email">{item.product_name}</td>
              <td className="email">{item.category_name}</td>
              <td className="email">
                <div >
                {(item.sizes ?? []).map((s) => (
                  <div style={{marginRight:"20px"}} key={s.Size_product_id} className="size-chip">
                    {s.size_name} - {Number(s.Price).toLocaleString("vi-VN")}đ
                  </div>
                ))}
                </div>
              </td>
              <td className="actions">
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
                  <div className="icon-btn" onClick={()=>{handleDelete(item.Product_code)}}>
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
          );
        })}
      </tbody>
    </table>
  );
};
export default ComponentTableProduct;
