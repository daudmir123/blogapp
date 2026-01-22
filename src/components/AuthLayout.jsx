import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Protected({ children, authentication = true }) {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);

  // Convert string boolean to actual boolean
  const requiredAuth = authentication === true || authentication === "true";

  useEffect(() => {
    if (requiredAuth && authStatus !== true) {
      navigate("/login");
    } else if (!requiredAuth && authStatus === true) {
      navigate("/");
    }
    setLoading(false);
  }, [authStatus, requiredAuth, navigate]);
  return loading ? <div>loading...</div> : <> {children}</>;
}

export default Protected;

// import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// function Protected({ children, authentication = true }) {
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const authStatus = useSelector((state) => state.auth.status);

//   useEffect(() => {
//     if (authentication && authStatus !== authentication) {
//       navigate("/login");
//     } else if (!authentication && authStatus !== authentication) {
//       navigate("/");
//     }
//     setLoading(false);
//   }, [authStatus, authentication, navigate]);
//   return loading ? <div>loading...</div> : <> {children}</>;
// }

// export default Protected;
