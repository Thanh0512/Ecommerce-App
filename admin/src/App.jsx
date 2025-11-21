import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Login from './Login/Login';
import Home from './Home/Home';
import Users from './Users/Users';
import Products from './Products/Products';
import Chat from './Chat/Chat';
import History from './History/History';
import NewProduct from './New/NewProduct';
import Header from './Header/Header';
import Menu from './Menu/Menu';
import { AuthContextProvider } from './Context/AuthContext';
import PrivateRoute from './PrivateRoute';
function App() {
  return (
    <AuthContextProvider>
      <BrowserRouter>
        <div
          id='main-wrapper'
          data-theme='light'
          data-layout='vertical'
          data-navbarbg='skin6'
          data-sidebartype='full'
          data-sidebar-position='fixed'
          data-header-position='fixed'
          data-boxed-layout='full'
        >
          <Switch>
					<Route path="/login" component={Login} />
					<Route>
						<Header />
						<Menu />
   						 <Switch>
                <PrivateRoute exact path="/" component={Home} />
                <PrivateRoute path="/users" component={Users} />
                <PrivateRoute path="/products" component={Products} />
                <PrivateRoute path="/chat" component={Chat} />
                <PrivateRoute path="/history" component={History} />
                <PrivateRoute path="/new" component={NewProduct} />
              </Switch>
						</Route>
					</Switch>

        </div>
      </BrowserRouter>
    </AuthContextProvider>
  );
}

export default App;
