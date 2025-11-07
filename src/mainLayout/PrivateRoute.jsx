import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Navigate, useLocation } from 'react-router-dom';
import Lodaer from '../components/Lodaer';

const PrivateRoute = ({children}) => {
    const location=useLocation()
  
    const { user, loading } = use(AuthContext);
if (loading) {
    return (<Lodaer/>)
}
else if (user) {
    return children
   }else{
    return <Navigate state={location?.pathname} to="/login" />;
   }
};

export default PrivateRoute;