import './style.css'
import iconDelete from '../../../image/icon-delete.jpg';
import iconEdit from '../../../image/icon-edit.png';
const ComponentContent = () => {
  return (
    <table>
      <thead >
        <tr>
          <th style={{width:"140px;"}}>User code</th>
          <th style={{width:"260px;"}}>Email</th>
          <th style={{width:"160px;"}}>Name</th>
          <th style={{width:"180px;"}}>Branch</th>
          <th style={{width:"160px;"}}>Phone</th>
          <th style={{width:"110px;"}}>Status</th>
          <th className="actions" style={{width:"70px;"}}></th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td className="code">NVCN101</td>
          <td className="email">B.TranVan@gmail.com</td>
          <td>Trần Văn B</td>
          <td>123 Hồng Bàng</td>
          <td>0353931934</td>
          <td className="status">Active</td>
          <td className="actions">
            <div className="action-col">
              <button className='icon-btn'>
                <img src={iconEdit} alt="icon edit" style={{width:'20px',height:'20px', backgroundColor:'#fff'}} />
              </button>
              <button className='icon-btn'>
                <img src={iconDelete} alt="icon delete" style={{width:'20px',height:'20px', backgroundColor:'#fff'}}/>
              </button>
            </div>
          </td>
        </tr>

        <tr>
          <td className="code">NVCN101</td>
          <td className="email">B.TranVan@gmail.com</td>
          <td>Trần Văn B</td>
          <td>123 Hồng Bàng</td>
          <td>0353931934</td>
          <td className="status">Active</td>
          <td className="actions">
            <div className="action-col">
              <button className='icon-btn'>
                <img src={iconEdit} alt="icon edit" style={{width:'20px',height:'20px', backgroundColor:'#fff'}} />
              </button>
              <button className='icon-btn'>
                <img src={iconDelete} alt="icon delete" style={{width:'20px',height:'20px', backgroundColor:'#fff'}}/>
              </button>
            </div>
          </td>
        </tr>

        <tr>
          <td className="code">NVCN101</td>
          <td className="email">B.TranVan@gmail.com</td>
          <td>Trần Văn B</td>
          <td>123 Hồng Bàng</td>
          <td>0353931934</td>
          <td className="status">Active</td>
          <td className="actions">
            <div className="action-col">
              <button className='icon-btn'>
                <img src={iconEdit} alt="icon edit" style={{width:'20px',height:'20px', backgroundColor:'#fff'}} />
              </button>
              <button className='icon-btn'>
                <img src={iconDelete} alt="icon delete" style={{width:'20px',height:'20px', backgroundColor:'#fff'}}/>
              </button>
            </div>
          </td>
        </tr>

        <tr>
          <td className="code">NVCN101</td>
          <td className="email">B.TranVan@gmail.com</td>
          <td>Trần Văn B</td>
          <td>123 Hồng Bàng</td>
          <td>0353931934</td>
          <td className="status">Active</td>
          <td className="actions">
            <div className="action-col">
              <button className='icon-btn'>
                <img src={iconEdit} alt="icon edit" style={{width:'20px',height:'20px', backgroundColor:'#fff'}} />
              </button>
              <button className='icon-btn'>
                <img src={iconDelete} alt="icon delete" style={{width:'20px',height:'20px', backgroundColor:'#fff'}}/>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
export default ComponentContent;