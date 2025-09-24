import React, { useState } from "react";

function Cart() {
  const products = [
    { id: 1, name: "Sách", price: 10000 },
    { id: 2, name: "Bút", price: 5000 },
    { id: 3, name: "Vở", price: 7000 },
  ];

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setTotal(total + product.price);
  };

  return (
    <div>
      <h2>Bài 3: Giỏ hàng</h2>

      <h3>Sản phẩm</h3>
      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "6px" }}>
          {p.name} - {p.price}₫{" "}
          <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}

      <h3>Giỏ hàng</h3>
      <p>Tổng tiền: {total}₫</p>
    </div>
  );
}

export default Cart;
