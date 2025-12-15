import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 

export const GetProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    fetch("https://localhost:7242/api/Products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

 
  const handleDetailsClick = (productId) => {
    
    navigate(`/egytermek?id=${productId}`); 
  };

  return (
    <div className="p-5">
      <h2>Termékek listája</h2>
      <ul className="list-group">
        {products.map(p => (
          <li 
            key={p.id} 
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              {p.name} – {p.price} Ft
            </div>
            
            
            <button 
              className="btn btn-sm btn-info" 
              onClick={() => handleDetailsClick(p.id)}
            >
              Részletek
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};