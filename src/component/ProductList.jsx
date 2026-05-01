import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios
      .get("http://localhost:3000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  const addProduct = () => {
    if (!name || !price || !image || !desc) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:3000/products", {
        name,
        price: Number(price),
        image,
        description: desc,
      })
      .then(() => {
        setName("");
        setPrice("");
        setImage("");
        setDesc("");
        fetchData();
      })
      .catch((err) => console.log(err));
  };

  const deleteProduct = (id) => {
    axios
      .delete(`http://localhost:3000/products/${id}`)
      .then(() => fetchData())
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h2>Product List</h2>

      {/* FORM */}
      <div className="form">
        <input
          type="text"
          placeholder="Enter Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button className="btn add" onClick={addProduct}>
          Add Product
        </button>
      </div>

     
      <div className="main-layout">

        
       

        
        <div className="center-product">
          {products.length === 0 ? (
            <p>No Products Found</p>
          ) : (
            products.map((item) => (
              <div className="product-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="product-image"
                />

                <div className="product-content">
                  <h3>{item.name}</h3>
                  <p className="price">₹{item.price}</p>
                  <p className="desc">{item.description}</p>

                  <button
                    className="btn delete"
                    onClick={() => deleteProduct(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductList;