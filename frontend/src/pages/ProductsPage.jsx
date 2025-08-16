import React from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';

const ProductsPage = () => {
  return (
    <div>
      <h2>إدارة المنتجات</h2>
      <hr />
      <ProductForm />
      <hr />
      <ProductList />
    </div>
  );
};

export default ProductsPage;
