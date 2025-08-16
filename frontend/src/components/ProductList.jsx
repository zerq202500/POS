import React from 'react';

const ProductList = () => {
  // This would normally fetch and display products
  const products = [
    { id: 1, name: 'منتج تجريبي 1', price: '100.00', stock_quantity: 50 },
    { id: 2, name: 'منتج تجريبي 2', price: '250.50', stock_quantity: 30 },
  ];

  return (
    <div>
      <h3>قائمة المنتجات</h3>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>المعرف</th>
            <th>الاسم</th>
            <th>السعر</th>
            <th>الكمية</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.stock_quantity}</td>
              <td>
                <button>تعديل</button>
                <button>حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
