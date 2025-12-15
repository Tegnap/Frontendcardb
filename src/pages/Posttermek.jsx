import { useNavigate } from "react-router-dom";

export const PostProducts = () => {
  const navigate = useNavigate();

  return (
    <div className="p-5 text-center">
      <h2>Új termék</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          fetch("https://localhost:7242/api/Products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: e.target.name.value,
              price: e.target.price.value,
            }),
          }).then(() => navigate("/"));
        }}
      >
        <input name="name" placeholder="Név" className="form-control mb-2" />
        <input name="price" placeholder="Ár" className="form-control mb-2" />

        <button className="btn btn-success">Mentés</button>
      </form>
    </div>
  );
};
