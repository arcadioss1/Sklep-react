import React from "react";
import { useLocation, Link } from "react-router-dom";

const Dziekujemy = () => {
  const location = useLocation();
  const order = location.state;

  if (!order) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Brak danych zamówienia</h1>
        <Link to="/" className="text-blue-600 mt-4 inline-block">
          Wróć do sklepu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dziękujemy za zamówienie!</h1>

      <h2 className="text-lg font-semibold mt-4">Dane klienta:</h2>
      <p>{order.name}</p>
      <p>{order.email}</p>
      <p>{order.address}</p>

      <h2 className="text-lg font-semibold mt-4">Szczegóły zamówienia:</h2>
      <ul className="list-disc pl-5">
        {order.cart.map((item, i) => (
          <li key={i}>
            {item.title} x{item.quantity} – {item.price} zł
          </li>
        ))}
      </ul>

      <h3 className="mt-2 font-bold">Łącznie: {order.total} zł</h3>
      <p className="mt-2">Metoda płatności: {order.paymentMethod}</p>

      <Link
        to="/"
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded"
      >
        Wróć do sklepu
      </Link>
    </div>
  );
};

export default Dziekujemy;
