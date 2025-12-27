import { useState } from "react";
import { useDispatch } from "react-redux";
import "./style.css";
import { setStatusPage } from "../../reducers/statusPageSlice";

const ComponentSideBar = () => {
  const dispatch = useDispatch();
  const menu = [
    // {
    //   name: "Users",
    //   icon: "M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4v2h16v-2c0-2-3.58-4-8-4Z",
    // },
    {
      name: "Staffs",
      icon: "M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3ZM8 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-3.31 0-6 1.34-6 3v2h12v-2c0-1.66-2.69-3-6-3Zm8 0c-.37 0-.72 0-1.06.06A4.67 4.67 0 0 1 18 16v2h4v-2c0-1.66-2.69-3-6-3Z",
    },
    {
      name: "Products",
      icon: "M21 8l-9-5-9 5v10l9 5 9-5ZM12 5.2 18.6 9 12 12.8 5.4 9ZM5 10.3l6 3.4v6.7L5 17ZM13 20.4v-6.7l6-3.4V17Z",
    },
    {
      name: "Toppings",
      icon: "M21 8l-9-5-9 5v10l9 5 9-5ZM12 5.2 18.6 9 12 12.8 5.4 9ZM5 10.3l6 3.4v6.7L5 17ZM13 20.4v-6.7l6-3.4V17Z",
    },
    {
      name: "Categories",
      icon: "M10 3H3v7h7ZM21 3h-7v7h7ZM10 14H3v7h7ZM21 14h-7v7h7Z",
    },
    {
      name: "Branch",
      icon: "M10 3H3v7h7ZM21 3h-7v7h7ZM10 14H3v7h7ZM21 14h-7v7h7Z",
    },
    {
      name: "Report",
      icon: "M10 3H3v7h7ZM21 3h-7v7h7ZM10 14H3v7h7ZM21 14h-7v7h7Z",
    },
  ];
  const [statusActive, setStatusActive] = useState("Staffs");
  const handleActive = (name) => {
    setStatusActive(name);
    dispatch(setStatusPage(name));
  };
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <span>LANH</span>
        </div>
        <div className="brand-name">
          LANH
          <small>TAKE AWAY</small>
        </div>
      </div>

      <nav className="nav">
        {menu.map((item) => {
          return (
            <a
              className={item.name === statusActive ? "active" : ""}
              href="#"
              onClick={() => {
                handleActive(item.name);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d={item.icon} />
              </svg>
              {item.name}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};
export default ComponentSideBar;
