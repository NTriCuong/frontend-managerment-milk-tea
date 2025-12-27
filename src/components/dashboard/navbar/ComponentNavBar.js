import "./style.css";
import iconDownSmall from "../../../image/icon-down-small.png";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCategories,
  selectDataBranch,
  selectDataFillter,
  selectDataUpdate,
  selectOpenForm,
  selectStatusForm,
  selectStatusPage,
} from "../../reducers/store";
import { useEffect, useRef, useState } from "react";
import {
  apiBranch,
  apiCategory,
  apiProduct,
  apiStaff,
  apiTopping,
  refreshToken,
} from "../../axios/api";
import { setCategories } from "../../reducers/categoriesSlice";
import { setDataTable } from "../../reducers/dataTableSlice";
import { setDataGetAllFillter } from "../../reducers/dataGetAllFillterSlice";
import { addBranch, updateBranch } from "../../reducers/branchSlice";
import { setStatusForm } from "../../reducers/statusFormSlice";
import { setDataUpdate } from "../../reducers/dataUpdateSlice";
import { addTopping } from "../../reducers/toppingSlice";

const ComponentNavBar = () => {
  const [selectFilter, setSelectFilter] = useState(0); // luôn giữ kiểu number
  const [keySearch, setKeySearch] = useState("");

  const statusPage = useSelector(selectStatusPage);
  const listCategories = useSelector(selectCategories);
  const listBranch = useSelector(selectDataBranch);
  const dataGetAllFilter = useSelector(selectDataFillter); // data getall dành cho filter

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCreate = () => {
    console.log(listCategories);
    dispatch(setStatusForm("Add"));
    dispatch(setDataUpdate({}));
    navigate("/form");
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
      sessionStorage.setItem("accessToken", accessToken);
      sessionStorage.setItem("refreshToken", newRefreshToken);
    } catch (error) {
      console.log(error);
    }
  };

  const apiGetCategory = async () => {
    try {
      const res = await apiCategory.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setCategories(res.data ?? []));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  };

  useEffect(() => {
    apiGetCategory();
  }, []);

  // get all staff (để filter)
  const apiGetAllStaff = async () => {
    try {
      const res = await apiStaff.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setDataGetAllFillter(res.data ?? []));
    } catch (error) {
      if (error.response?.status === 401) apiRefresh();
      else console.log(error);
    }
  };
  // get all product
  // gom nhóm sản phẩm theo mã
  const groupProductsWithSizes = (rows = []) => {
    const map = new Map();

    for (const r of rows) {
      const code = r.Product_code;

      if (!map.has(code)) {
        map.set(code, {
          Product_code: r.Product_code,
          product_name: r.product_name,
          category_name: r.category_name,
          sizes: [],
        });
      }

      map.get(code).sizes.push({
        Size_product_id: r.Size_product_id,
        Size_id: r.Size_id,
        size_name: r.size_name,
        Volume: r.Volume,
        Price: Number(r.Price), // nếu muốn number
      });
    }

    // nếu muốn sort size (M trước L) theo Size_id
    return Array.from(map.values()).map((p) => ({
      ...p,
      sizes: p.sizes.sort((a, b) => a.Size_id - b.Size_id),
    }));
  };
  const apiGetAllProduct = async () => {
    try {
      const res = await apiProduct.get("/get-product-attach-size", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const dataConvert = groupProductsWithSizes(res.data);
      dispatch(setDataGetAllFillter(dataConvert ?? []));
    } catch (error) {
      if (error.response?.status === 401) apiRefresh();
      else console.log(error);
    }
  };

  // Khi chuyển trang sang Staffs -> fetch all staff 1 lần để có data filter
  useEffect(() => {
    if (statusPage === "Staffs") {
      apiGetAllStaff();
      // Nếu bạn muốn mỗi lần qua Staffs reset filter về all:
      // setSelectFilter(0);
    }
    if (statusPage === "Products") {
      apiGetAllProduct();
    }
  }, [statusPage]);

  // FILTER CHUẨN: chạy khi selectFilter hoặc dataGetAllFilter đổi
  useEffect(() => {
    const all = Array.isArray(dataGetAllFilter) ? dataGetAllFilter : [];

    // ALL
    if (
      selectFilter === 0 ||
      selectFilter === "0" ||
      selectFilter === "" ||
      selectFilter == null
    ) {
      dispatch(setDataTable(all));
      return;
    }

    // STAFFS: filter theo Branch_id (number)
    if (statusPage === "Staffs") {
      const v = Number(selectFilter);
      const filtered = all.filter((item) => Number(item.Branch_id) === v);
      dispatch(setDataTable(filtered));
      return;
    }

    // PRODUCTS: filter theo category_name (string)
    if (statusPage === "Products") {
      const v = String(selectFilter).trim();
      const filtered = all.filter(
        (item) => String(item.category_name ?? "").trim() === v
      );
      dispatch(setDataTable(filtered));
      return;
    }
  }, [statusPage, selectFilter, dataGetAllFilter, dispatch]);

  // tìm product
  const apiFindProductByCode = async () => {
    try {
      const res = await apiProduct.get(`/${keySearch}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });

      // đảm bảo luôn là mảng
      const dataArr = Array.isArray(res.data) ? res.data : [res.data];
      const dataConvert = groupProductsWithSizes(dataArr);
      dispatch(setDataTable(dataConvert));
    } catch (error) {
      if (error.response?.status === 401) apiRefresh();
      else console.log(error);
    }
  };

  // tìm staff
  const apiFindStafftByCode = async () => {
    try {
      const res = await apiStaff.get(`/${keySearch}`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });

      // đảm bảo luôn là mảng
      const dataArr = Array.isArray(res.data) ? res.data : [res.data];
      dispatch(setDataTable(dataArr));
    } catch (error) {
      if (error.response?.status === 401) apiRefresh();
      else console.log(error);
    }
  };

  const handleSearch = () => {
    switch (statusPage) {
      case "Staffs":
        apiFindStafftByCode();
        break;
      case "Products":
        apiFindProductByCode();
        break;
      default:
        break;
    }
  };

  // options filter
  const options = (() => {
    switch (statusPage) {
      case "Staffs":
        return (listBranch ?? []).map((b) => ({
          key: b.Branch_id,
          value: b.Branch_id,
          label: b.Adress,
        }));

      case "Products":
        return (listCategories ?? []).map((c) => ({
          key: c.Name,
          value: c.Name,
          label: c.Name,
        }));

      default:
        return [];
    }
  })();

  //===== xử lý from và button của branch, category==
  const [openForm, setOpenForm] = useState(false);
  const [name, setName] = useState("");
  const statusForm = useSelector(selectStatusForm);
  const stateOpenForm = useSelector(selectOpenForm);
  const dataUpdate = useSelector(selectDataUpdate);
  // ======= xử lý topping=======
    const [price, setPrice] = useState('');
     
  //========
  // add branch
  const apiAddBranch = async()=>{
     try {
      const res = await apiBranch.post("",{
        adress: name
      }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const {branchId, message}=res.data;
      alert(message);
      dispatch(addBranch({Branch_id:branchId, Adress:name}));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  }
  // add category
  const apiAddCategory = async()=>{
     try {
      const res = await apiCategory.post("",{
        name: name
      }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const {id, message}=res.data; // tái xử dụng state branch id để hiển thị
      alert(message);
      dispatch(addBranch({Branch_id:id, Adress:name}));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  }
  // updare branch
  const apiUpdateBranch = async(id)=>{
     try {
      const res = await apiBranch.put(`${id}`,{
        adress: name
      }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const {message}=res.data;
      alert(message);
      dispatch(updateBranch({ Branch_id: id, Adress: name }));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  }
  // update category
  const apiUpdateCategory = async(id)=>{
     try {
      const res = await apiCategory.put(`${id}`,{
        name: name
      }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const {message}=res.data; // tái xử dụng state branch id để hiển thị
      dispatch(updateBranch({ Category_id: id, Name: name })); // sửa ở redux
      alert(message);
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  }
  const handleOpenForm = () => {
    setOpenForm(true);
  };
  // add topping
  const apiAddTopping = async()=>{
     try {
      const res = await apiTopping.post("",{
        name: name,
        price: price 
      }, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      console.log(res.data);
      
      const {topping,message} = res.data;
      alert(message);
      dispatch(addTopping({Topping_id:topping.Topping_id,
          topping_name: topping.Name,
          Price: topping.Price}));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  }

  const handleSave = (e) => {
    e.preventDefault();
    if(statusForm === "Add"){
      if(statusPage === 'Branch')
        apiAddBranch();
      else if(statusPage === "Toppings")
        apiAddTopping();
      else
        apiAddCategory();
    }else {
      if(statusPage === 'Branch')
        apiUpdateBranch(dataUpdate.Branch_id);
      else
        apiUpdateCategory(dataUpdate.Category_id)
    }
    setOpenForm(false);
    setName("");
  };

  useEffect(()=>{
   if(stateOpenForm) {
    setOpenForm(true);
    setName(dataUpdate.Name??dataUpdate.Adress);
  }
  },[stateOpenForm, statusForm, dataUpdate])

  //=======
  
  if (statusPage === "Staffs" || statusPage === "Products")
    return (
      <div className="toolbar-wrap">
        <div className="toolbar">
          {/* Filter */}
          <select
            className="tool tool-filter select-no-arrow"
            style={
              statusPage === "Staffs"
                ? { width: "250px", fontSize: "18px" }
                : {}
            }
            value={selectFilter}
            onChange={(e) => {
              const val = e.target.value;
              setSelectFilter(statusPage === "Staffs" ? Number(val) : val);
            }}
          >
            <option value={0}>-- all --</option>
            {options.map((opt) => (
              <option key={opt.key} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <img
            src={iconDownSmall}
            alt=""
            className="tool-filter-icon-down-small"
            style={statusPage === "Staffs" ? { left: "200px" } : {}}
          />

          {/* Search */}
          <div className="tool tool-search" role="search">
            <input
              type="text"
              placeholder="Search"
              aria-label="Search"
              value={keySearch}
              onChange={(e) => setKeySearch(e.target.value)}
            />
            <div
              className="icon-btn"
              aria-label="Search"
              onClick={handleSearch}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 2a8 8 0 1 0 4.9 14.32l4.39 4.39 1.41-1.41-4.39-4.39A8 8 0 0 0 10 2Zm0 2a6 6 0 1 1-6 6 6 6 0 0 1 6-6Z" />
              </svg>
            </div>
          </div>

          {/* New */}
          <button className="btn-new" type="button" onClick={handleCreate}>
            New
          </button>
        </div>
      </div>
    );
  else if(statusPage === "Toppings"){
    return (
      <div style={{ position: "relative" }}>
        <div className="toolbar-wrap" style={{ position: "absolute" }}>
          <div className="toolbar">
            <button className="btn-new" type="button" onClick={()=>{
              dispatch(setStatusForm("Add"));
              setName("");
              handleOpenForm()}}>
              New
            </button>
          </div>
        </div>

        {/* FORM POPUP */}
        {openForm && (
          <div
            onClick={() => setOpenForm(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.25)",
              display: "grid",
              placeItems: "center",
              zIndex: 9999,
            }}
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSave}
              style={{
                width: 360,
                background: "#fff",
                borderRadius: 12,
                padding: 16,
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              }}
            >
              <div style={{ display: "grid", gap: 8 }}>
                <label style={{ fontWeight: 700 }}>{statusForm}</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder= "Nhập tên"
                  style={{
                    height: 38,
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    padding: "0 12px",
                    outline: "none",
                  }}
                />
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Nhập giá"
                  style={{
                    height: 38,
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    padding: "0 12px",
                    outline: "none",
                  }}
                />

                <button
                  type="submit"
                  disabled={!name.trim()}
                  style={{
                    justifySelf: "center", // quan trọng: chống grid stretch
                    width: "fit-content",
                    height: 30,
                    padding: "0 14px",
                    borderRadius: 10,
                    border: 0,
                    background: "#111827",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    lineHeight: 1,
                  }}
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }
  else {
    return (
      <div style={{ position: "relative" }}>
        <div className="toolbar-wrap" style={{ position: "absolute" }}>
          <div className="toolbar">
            <button className="btn-new" type="button" onClick={()=>{
              dispatch(setStatusForm("Add"));
              setName("");
              handleOpenForm()}}>
              New
            </button>
          </div>
        </div>

        {/* FORM POPUP */}
        {openForm && (
          <div
            onClick={() => setOpenForm(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.25)",
              display: "grid",
              placeItems: "center",
              zIndex: 9999,
            }}
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSave}
              style={{
                width: 360,
                background: "#fff",
                borderRadius: 12,
                padding: 16,
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              }}
            >
              <div style={{ display: "grid", gap: 8 }}>
                <label style={{ fontWeight: 700 }}>{statusForm}</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    statusPage === "Branch" ? "Nhập địa chỉ" : "Nhập name..."
                  }
                  style={{
                    height: 38,
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    padding: "0 12px",
                    outline: "none",
                  }}
                />

                <button
                  type="submit"
                  disabled={!name.trim()}
                  style={{
                    justifySelf: "center", // quan trọng: chống grid stretch
                    width: "fit-content",
                    height: 30,
                    padding: "0 14px",
                    borderRadius: 10,
                    border: 0,
                    background: "#111827",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    lineHeight: 1,
                  }}
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }
};

export default ComponentNavBar;
