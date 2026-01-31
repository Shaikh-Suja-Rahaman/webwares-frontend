import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import Cart from './pages/Cart';
import OrderList from './pages/OrderList';
import Analytics from './pages/Analytics';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<ProductList />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        <Route path="products" element={<ProductList />} />
        <Route path="products/new" element={
          <ProtectedRoute adminOnly><ProductForm /></ProtectedRoute>
        } />
        <Route path="products/:id/edit" element={
          <ProtectedRoute adminOnly><ProductForm /></ProtectedRoute>
        } />

        <Route path="cart" element={
          <ProtectedRoute><Cart /></ProtectedRoute>
        } />

        <Route path="orders" element={
          <ProtectedRoute><OrderList /></ProtectedRoute>
        } />

        <Route path="analytics" element={
          <ProtectedRoute adminOnly><Analytics /></ProtectedRoute>
        } />
      </Route>
    </Routes>
  );
}

export default App;
