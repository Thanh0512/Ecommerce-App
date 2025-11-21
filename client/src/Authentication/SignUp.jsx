import React, { useState } from "react";
import { Link, Redirect } from "react-router-dom";
import UserAPI from "../API/UserAPI";
import "./Auth.css";

function SignUp() {
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [errorEmail, setEmailError] = useState(false);
  const [emailRegex, setEmailRegex] = useState(false);
  const [errorPassword, setPasswordError] = useState(false);
  const [errorFullname, setFullnameError] = useState(false);
  const [errorPhone, setPhoneError] = useState(false);

  const [success, setSuccess] = useState(false);

  const handlerSignUp = async (e) => {
    e.preventDefault();

    if (!fullname) return setFullnameError(true);
    if (!email) return setEmailError(true);
    if (!validateEmail(email)) return setEmailRegex(true);
    if (!password) return setPasswordError(true);
    if (!phone) return setPhoneError(true);

    try {
      const res = await UserAPI.postSignUp({
        fullname,
        email,
        password,
        phone,
      });
      console.log("Register success:", res);
      setSuccess(true);
    } catch (err) {
      console.error("Register failed:", err.response?.data?.message);
    }
  };

  function validateEmail(email) {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  return (
    <div className="limiter">
      <div className="container-login100">
        <div className="wrap-login100 p-l-55 p-r-55 p-t-65 p-b-50">
          <span className="login100-form-title p-b-33">Sign Up</span>

          {/* Hiển thị lỗi */}
          <div className="d-flex justify-content-center pb-5">
            {errorFullname && <span className="text-danger">* Please Check Your Full Name!</span>}
            {errorEmail && <span className="text-danger">* Please Check Your Email!</span>}
            {emailRegex && <span className="text-danger">* Incorrect Email Format</span>}
            {errorPassword && <span className="text-danger">* Please Check Your Password!</span>}
            {errorPhone && <span className="text-danger">* Please Check Your Phone Number!</span>}
          </div>

          {/* Form */}
          <div className="wrap-input100 validate-input">
            <input 
						className="input100" 
						value={fullname} 
						onChange={(e) => {
							setFullName(e.target.value);
							setFullnameError(false);
							}} 
							type="text" 
							placeholder="Full Name" />
          </div>
          <div className="wrap-input100 rs1 validate-input">
            <input 
						className="input100" 
						value={email} 
						onChange={(e) => {
							setEmail(e.target.value);
							setEmailError(false);
							setEmailRegex(false);
						}} 
						type="text" 
						placeholder="Email" />
          </div>
          <div className="wrap-input100 rs1 validate-input">
            <input 
						className="input100" 
						value={password} 
						onChange={(e) => {
							setPassword(e.target.value)
							setPasswordError(false);
						}} 
						type="password" 
						placeholder="Password" />
          </div>
          <div className="wrap-input100 rs1 validate-input">
            <input 
						className="input100" 
						value={phone} 
						onChange={(e) => {
							setPhone(e.target.value);
							setPhoneError(false);
						}} 
						type="text" 
						placeholder="Phone" />
          </div>

          <div className="container-login100-form-btn m-t-20">
            {success && <Redirect to={"/signin"} />}
            <button className="login100-form-btn" onClick={handlerSignUp}>
              Sign Up
            </button>
          </div>

          <div className="text-center p-t-45 p-b-4">
            <span className="txt1">Login?</span>&nbsp;
            <Link to="/signin" className="txt2 hov1">
              Click
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
