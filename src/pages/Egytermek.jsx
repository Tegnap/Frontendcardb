import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; 

export const EgyTermekKeres = () => {

  const [product, setProduct] = useState(null);
  const location = useLocation(); 

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlId = params.get('id'); 

    fetch(`https://localhost:7242/api/Products/${urlId}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  });

  return (
    <div className="p-5">
      <h2>Termék adatok megjelenítése</h2>
  
      {product && (
        <div className="card" style={{ width: "400px" }}>
          <div className="card-body">
            <h5 className="card-subtitle mb-2 text-muted">ID: {product.id}</h5> 
            <h4 className="card-title">{product.name}</h4>
            <p className="card-text">Ár: {product.price} Ft</p>
          </div>
        </div>
      )}
    
    </div>
  );
};