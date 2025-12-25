import './style.css'
import avatarUser from '../../../image/icon-user.png';
const ComponentInfoUser = () => {
  return (
    <div className="info-user">
        <img src={avatarUser} alt='' className="info-user-avatar" />
        <div>Nguyễn Trí Cường</div>
    </div>
  );
};
export default ComponentInfoUser;