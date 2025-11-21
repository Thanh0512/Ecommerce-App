import React, { useState, useContext } from 'react';
import AdminAPI from '../API/UserAPI';
import { AuthContext } from '../Context/AuthContext';
import { useHistory } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { dispatch } = useContext(AuthContext);
	const history  = useHistory()
  const handleSubmit = async () => {
  try {
    const response = await AdminAPI.postLogin({ email, password });
    const user = response.user; 

    
    localStorage.setItem("adminUser", JSON.stringify(user));

    dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    history.push("/");
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div className='page-wrapper'>
      <div className='page-breadcrumb'>
        <div className='row'>
          <div className='login'>
            <div className='heading'>
              <h2>Sign in</h2>
              <form>
                <div className='input-group input-group-lg'>
                  <span className='input-group-addon'>
                    <i className='fa fa-user'></i>
                  </span>
                  <input
                    type='text'
                    className='form-control'
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className='input-group input-group-lg'>
                  <span className='input-group-addon'>
                    <i className='fa fa-lock'></i>
                  </span>
                  <input
                    type='password'
                    className='form-control'
                    placeholder='Password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button
                  type='button'
                  className='float'
                  onClick={handleSubmit}>
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
