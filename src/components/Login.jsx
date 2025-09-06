import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { isLoggedIn, login, logout } = useContext(AuthContext);

  return (
    <div className="login-box">
      {isLoggedIn ? (
        <>
          <p>✅ Logged in</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <p>❌ Not logged in</p>
          <button onClick={login}>Login</button>
        </>
      )}
    </div>
  );
};

export default Login;
