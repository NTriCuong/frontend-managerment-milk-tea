import './style.css';


const ComponentLogin = () => {
    return <div className="card">
    <h1>Đăng nhập</h1>
    <form className="form" action="#" method="post">
      <div className="row">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Nhập email" autocomplete="email" required />
      </div>

      <div className="row">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" placeholder="Nhập mật khẩu" autocomplete="current-password" required />
      </div>

      <a className="forgot" href="#">Đổi mật khẩu</a>

      <div className="actions">
        <button type="submit">Đăng nhập</button>
      </div>
    </form>
  </div>;
}
export default ComponentLogin;