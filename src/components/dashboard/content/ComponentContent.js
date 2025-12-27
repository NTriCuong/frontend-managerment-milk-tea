import "./style.css";

import {
  apiBranch,
  apiCategory,
  apiProduct,
  apiStaff,
  apiTopping,
  refreshToken,
} from "../../axios/api";
// import { useEffect } from "react";
import ComponentTableProduct from "./table/ComponentTableProduct";
import { useDispatch, useSelector } from "react-redux";
import { setDataTable } from "../../reducers/dataTableSlice";
import { selectStatusPage } from "../../reducers/store";
import ComponentTableStaff from "./table/ComponentTableStaff";
import { setBranch } from "../../reducers/branchSlice";
import ComponentTableBranchOrCategory from "./table/ComponentTableBranchOrCategory";
import ComponentTableTopping from'./table/ComponentTableTopping';
import { setToppings } from "../../reducers/toppingSlice";
const ComponentContent = () => {
  const dispatch = useDispatch();
  const statusPage = useSelector(selectStatusPage);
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
  // product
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
  const api = async () => {
    try {
      const res = await apiProduct.get("/get-product-attach-size", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      const dataConvert = groupProductsWithSizes(res.data);
      dispatch(setDataTable(dataConvert));
    } catch (error) {
      if (error.response?.status === 401) {
        apiRefresh();
      }
    }
  };
  // staff
  const apiStaffConnect = async () => {
    try {
      const res = await apiStaff.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setDataTable(res.data));
    } catch (error) {
      if (error.response?.status === 401) {
        apiRefresh();
      }
    }
  };
  // branch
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
  // categories
  const apiGetAllCategory = async () => {
    try {
      const res = await apiCategory.get("", {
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
  // topping
  const apiGetAllTopping = async () => {
    try {
      const res = await apiTopping.get("", {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        },
      });
      dispatch(setToppings(res.data));
    } catch (error) {
      console.log(error);
      apiRefresh();
    }
  };
  if (statusPage === "Products") {
    api();
    return <ComponentTableProduct />;
  } else if (statusPage === "Staffs") {
    apiGetAllBranch();
    apiStaffConnect();
    return <ComponentTableStaff />;
  } else if (statusPage === "Branch") {
    apiGetAllBranch();
    return <ComponentTableBranchOrCategory />;
  } else if (statusPage === "Categories") {
    apiGetAllCategory();
    return <ComponentTableBranchOrCategory />;
  } else if (statusPage === "Toppings") {
    apiGetAllTopping();
    return <ComponentTableTopping />;
  }
};
export default ComponentContent;
