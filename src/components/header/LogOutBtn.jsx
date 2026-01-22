import React from "react";
import authservice from "../../appwrite/auth";
import { useDispatch } from "react-redux";
import { logOut } from "../../store/authSlice";

function LogOutBtn() {
  const dispatch = useDispatch();
  const logOutHandler = () => {
    authservice.getAccountLogout().then(() => {
      dispatch(logOut());
    });
  };

  return (
    <button
      className="incline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={logOutHandler}
    >
      Log Out
    </button>
  );
}

export default LogOutBtn;
