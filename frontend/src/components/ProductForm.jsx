import React from 'react';

const ProductForm = () => {
  return (
    <div>
      <h3>إضافة/تعديل منتج</h3>
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>اسم المنتج: </label>
          <input type="text" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>السعر: </label>
          <input type="number" step="0.01" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>الكمية: </label>
          <input type="number" />
        </div>
        <button type="submit">حفظ المنتج</button>
      </form>
    </div>
  );
};

export default ProductForm;
