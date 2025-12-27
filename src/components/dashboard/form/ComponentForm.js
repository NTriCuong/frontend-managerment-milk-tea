import { useEffect, useState } from "react";
import "./style.css";
import { Link, useNavigate } from "react-router-dom";
import { apiCategory, apiProduct, refreshToken } from "../../axios/api";
import { useSelector, useDispatch } from "react-redux";
import { selectCategories, selectDataUpdate, selectStatusForm } from "../../reducers/store";
import { setCategories } from "../../reducers/categoriesSlice";
export default function ProductForm() {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(1);
  const [priceM, setPriceM] = useState("");
  const [priceL, setPriceL] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const listCategories = useSelector(selectCategories);
  const dataForm = useSelector(selectDataUpdate);
  const statusForm = useSelector(selectStatusForm);

  const apiGetCategory = async () => {
    try {
      const res = await apiCategory.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setCategories(res.data));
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

  const apiAddProduct = async () => {
    try {
      const res = await apiProduct.post("",{
      name,
      categoryId: Number(categoryId),
      sizes: [
        { sizeId: 1, price: Number(priceM) }, // ví dụ M=2
        { sizeId: 2, price: Number(priceL) }, // ví dụ L=3
      ],
    }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      alert(res.data.message);
      navigate('/dashboard');
    } catch (error) {
      console.log(error);
        apiRefresh()
    }
  };

  const apiUpdateProduct = async () => {
    try {
      const res = await apiProduct.put(`/${dataForm.Product_code}`,{
      name,
      categoryId: Number(categoryId),
      sizes: [
        { sizeId: 1, price: Number(priceM) }, // ví dụ M=2
        { sizeId: 2, price: Number(priceL) }, // ví dụ L=3
      ],
    }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      alert(res.data.message);
      navigate('/dashboard');
    } catch (error) {
      console.log(error);
        apiRefresh()
    }
  };

  const apiFindProductByCode = async (producCode) => {
    try {
      const res = await apiProduct.get(`/${producCode}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const [row1, row2] = res.data;
      setName(dataForm.product_name);
      if(row1.size_name == "M"){
        setPriceM(row1.Price);
        setPriceL(row2.Price);
      }else{
        setPriceM(row2.Price);
        setPriceL(row1.Price);
      }
    } catch (error) {
      console.log(error);
        apiRefresh();
    }
  };

  useEffect(() => {
    apiFindProductByCode(dataForm.Product_code);
    apiGetCategory();
    const idCategory = listCategories??[].filter(item => item.Name === dataForm.category_name);
    setCategoryId(idCategory[0].Category_id); //filter return về 1 mảng
  }, [statusForm, dataForm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(statusForm == 'Add')
      apiAddProduct();
    else 
      apiUpdateProduct();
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
              <td style={{ textAlign: "start" }}>Tên Sản Phẩm</td>
              <td>
                <input
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Loại Sản Phẩm</td>
              <td>
                <select
                  className="form-control"
                  value={categoryId}
                  onChange={(e) => setCategoryId(Number(e.target.value))}
                >
                  {listCategories.map((item) => {
                    return (
                      <option key={item.Category_id} value={item.Category_id}>
                        {item.Name}
                      </option>
                    );
                  })}
                </select>
              </td>
            </tr>

            <tr className="form-section">
              <td style={{ textAlign: "start" }}>Giá bán</td>
              <td></td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Size M</td>
              <td>
                <input
                  className="form-control"
                  type="number"
                  value={priceM}
                  onChange={(e) => setPriceM(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "start" }}>Size L</td>
              <td>
                <input
                  className="form-control"
                  type="number"
                  value={priceL}
                  onChange={(e) => setPriceL(e.target.value)}
                />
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
