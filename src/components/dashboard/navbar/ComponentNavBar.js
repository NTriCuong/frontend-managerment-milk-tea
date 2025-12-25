import "./style.css";
import iconDownSmall from '../../../image/icon-down-small.png';
const ComponentNavBar = () => {
  return (
    <div className="toolbar-wrap">
      <div className="toolbar">
        {/* <!-- Filter --> */}
        <select className="tool tool-filter select-no-arrow">
          <option>Filter</option>
        </select>
        <img src={iconDownSmall} alt="" className="tool-filter-icon-down-small"/>

        {/* <!-- Search --> */}
        <div className="tool tool-search" role="search">
          <input type="text" placeholder="Search" aria-label="Search" />
          <div className="icon-btn" aria-label="Search">
            {/* <!-- magnify icon --> */}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 2a8 8 0 1 0 4.9 14.32l4.39 4.39 1.41-1.41-4.39-4.39A8 8 0 0 0 10 2Zm0 2a6 6 0 1 1-6 6 6 6 0 0 1 6-6Z" />
            </svg>
          </div>
        </div>

        {/* <!-- New --> */}
        <button className="btn-new" type="button">
          New
        </button>
      </div>
    </div>
  );
};

export default ComponentNavBar;
