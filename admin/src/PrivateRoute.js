import React, { useContext } from 'react';
import { Route, Redirect } from 'react-router-dom';
import { AuthContext } from './Context/AuthContext';

const PrivateRoute = ({ component: Component, ...rest }) => {
  const { user } = useContext(AuthContext);

  return (
    <Route
      {...rest}
      render={(props) => {
        if (!user) {
          
          return <Redirect to="/login" />;
        }

       
        if (user.role === "consultant") {
          
          if (rest.path === "/chat") {
            return <Component {...props} />;
          } else {
            alert("Không đủ quyền truy cập");
            return <Redirect to="/chat" />;
          }
        }

        
        return <Component {...props} />;
      }}
    />
  );
};

export default PrivateRoute;
