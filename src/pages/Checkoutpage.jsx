import React, { useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../assets/features/cart/cartSlice";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const lockRef = useRef(false);

  const { items: cartItems, deliveryCost, deliveryMethod } = useSelector(
    (state) => state.cart
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "bank_transfer",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const productsTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const finalTotal = productsTotal + deliveryCost;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cartItems.length || isSubmitting || lockRef.current) return;

    lockRef.current = true;
    setIsSubmitting(true);

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      data.append(key, value)
    );

    data.append("deliveryMethod", deliveryMethod);
    data.append("deliveryCost", deliveryCost);
    data.append("total", finalTotal);
    data.append("cart", JSON.stringify(cartItems));

    try {
      const response = await fetch(
        "https://sklep.hurtowniarochu.pl/send-order.php",
        {
          method: "POST",
          body: data,
        }
      );

      const text = await response.text();
      let result;

      try {
        result = JSON.parse(text);
      } catch {
        console.error("Nieprawidłowa odpowiedź serwera:", text);
        alert("Błąd serwera. Skontaktuj się z obsługą.");
        return;
      }

      if (result.status !== "ok") {
        alert(result.message || "Błąd składania zamówienia");
        return;
      }

      dispatch(clearCart());
      window.location.href = result.redirectUri;

    } catch (err) {
      console.error("Błąd fetch:", err);
      alert("Nie można połączyć się z serwerem");
    } finally {
      setIsSubmitting(false);
      lockRef.current = false;
    }
  };

  if (!cartItems.length) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2>Twój koszyk jest pusty</h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8 text-center">Płatność</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORMULARZ */}
        <div className="lg:col-span-2 bg-white p-6 rounded shadow">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Imię i nazwisko"
              required
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              name="phone"
              type="tel"
              placeholder="Numer telefonu"
              required
              value={formData.phone}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              name="address"
              placeholder="Adres"
              required
              value={formData.address}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                name="city"
                placeholder="Miasto"
                required
                value={formData.city}
                onChange={handleChange}
                className="border p-3 rounded w-full"
              />
              <input
                name="postalCode"
                placeholder="Kod pocztowy"
                required
                value={formData.postalCode}
                onChange={handleChange}
                className="border p-3 rounded w-full"
              />
            </div>

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            >
              <option value="bank_transfer">Przelew tradycyjny</option>
              <option value="payu">PayU / BLIK</option>
            </select>

            {/* ✅ PRZYWRÓCONE DANE DO PRZELEWU */}
            {formData.paymentMethod === "bank_transfer" && (
              <div className="p-4 bg-gray-100 rounded text-sm">
                <p className="font-bold mb-2">Dane do przelewu:</p>
                <p>
                  PRZEDSIĘBIORSTWO WIELOBRANŻOWE „ROCHU”
                  <br />
                  SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ
                </p>
                <p className="mt-2">
                  <strong>Numer konta:</strong>
                  <br />
                  29 1020 3668 0000 5402 0437 9384
                </p>
                <p className="mt-2">
                  <strong>Tytuł przelewu:</strong> Numer zamówienia
                </p>
              </div>
            )}

            <button
              disabled={isSubmitting}
              className="bg-blue-600 text-white py-3 w-full rounded disabled:bg-gray-400"
            >
              Zamawiam i płacę {finalTotal.toFixed(2)} zł
            </button>
          </form>
        </div>

        {/* PODSUMOWANIE */}
        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-4">Podsumowanie zamówienia</h3>

          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.variant?.id ?? "simple"}`}
              className="mb-2"
            >
              <div className="flex justify-between">
                <span>
                  {item.title} x{item.quantity}
                </span>
                <span>
                  {(item.price * item.quantity).toFixed(2)} zł
                </span>
              </div>
              {item.variant && (
                <p className="text-sm text-gray-500">
                  Wariant: {item.variant.name}
                </p>
              )}
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between mb-2">
            <span>Suma produktów</span>
            <span>{productsTotal.toFixed(2)} zł</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>
              Dostawa ({deliveryMethod === "courier" ? "Kurier" : "Odbiór własny"})
            </span>
            <span>{deliveryCost.toFixed(2)} zł</span>
          </div>

          <div className="flex justify-between font-bold border-t pt-2">
            <span>Razem</span>
            <span>{finalTotal.toFixed(2)} zł</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
