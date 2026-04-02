// Mojekonto.jsx
import React, { useState } from 'react';

const Mojekonto = () => {
  // Przykładowe dane
  const [zamowienia] = useState([
    { id: 1, produkt: 'Koszulka React', data: '2025-12-15', status: 'Wysłane', szczegoly: 'Rozmiar: M, Kolor: Niebieski' },
    { id: 2, produkt: 'Buty Tailwind', data: '2025-12-20', status: 'W realizacji', szczegoly: 'Rozmiar: 42, Kolor: Czarny' },
  ]);

  const [adresRozliczeniowy, setAdresRozliczeniowy] = useState({
    imie: 'Jan',
    nazwisko: 'Kowalski',
    ulica: 'ul. Przykładowa 10',
    miasto: 'Warszawa',
    kod: '00-001',
    kraj: 'Polska',
  });

  const [adresDostawy, setAdresDostawy] = useState({
    imie: 'Jan',
    nazwisko: 'Kowalski',
    ulica: 'ul. Dostawa 5',
    miasto: 'Warszawa',
    kod: '00-002',
    kraj: 'Polska',
  });

  const [edytujAdresRozliczeniowy, setEdytujAdresRozliczeniowy] = useState(false);
  const [edytujAdresDostawy, setEdytujAdresDostawy] = useState(false);

  const [szczegolyZamowienia, setSzczegolyZamowienia] = useState(null);

  const handleAdresRozliczeniowyChange = (e) => {
    const { name, value } = e.target;
    setAdresRozliczeniowy({ ...adresRozliczeniowy, [name]: value });
  };

  const handleAdresDostawyChange = (e) => {
    const { name, value } = e.target;
    setAdresDostawy({ ...adresDostawy, [name]: value });
  };

  const toggleSzczegoly = (id) => {
    setSzczegolyZamowienia(szczegolyZamowienia === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-6">Moje konto</h1>

        {/* Sekcja zamówień */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Twoje zamówienia</h2>
          {zamowienia.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2 px-4">ID</th>
                  <th className="py-2 px-4">Produkt</th>
                  <th className="py-2 px-4">Data</th>
                  <th className="py-2 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {zamowienia.map((z) => (
                  <React.Fragment key={z.id}>
                    <tr
                      className="border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => toggleSzczegoly(z.id)}
                    >
                      <td className="py-2 px-4">{z.id}</td>
                      <td className="py-2 px-4">{z.produkt}</td>
                      <td className="py-2 px-4">{z.data}</td>
                      <td className="py-2 px-4">{z.status}</td>
                    </tr>
                    {szczegolyZamowienia === z.id && (
                      <tr className="bg-gray-100">
                        <td colSpan="4" className="py-2 px-4">
                          <strong>Szczegóły:</strong> {z.szczegoly}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Nie masz jeszcze żadnych zamówień.</p>
          )}
        </section>

        {/* Sekcja adresu rozliczeniowego */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex justify-between items-center">
            Adres rozliczeniowy
            <button
              onClick={() => setEdytujAdresRozliczeniowy(!edytujAdresRozliczeniowy)}
              className="text-blue-500 hover:underline text-sm"
            >
              {edytujAdresRozliczeniowy ? 'Anuluj' : 'Edytuj'}
            </button>
          </h2>
          {edytujAdresRozliczeniowy ? (
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              {['imie', 'nazwisko', 'ulica', 'miasto', 'kod', 'kraj'].map((field) => (
                <input
                  key={field}
                  type="text"
                  name={field}
                  value={adresRozliczeniowy[field]}
                  onChange={handleAdresRozliczeniowyChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                />
              ))}
              <button
                onClick={() => setEdytujAdresRozliczeniowy(false)}
                className="mt-2 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Zapisz
              </button>
            </div>
          ) : (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p>{adresRozliczeniowy.imie} {adresRozliczeniowy.nazwisko}</p>
              <p>{adresRozliczeniowy.ulica}</p>
              <p>{adresRozliczeniowy.miasto} {adresRozliczeniowy.kod}</p>
              <p>{adresRozliczeniowy.kraj}</p>
            </div>
          )}
        </section>

        {/* Sekcja adresu dostawy */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex justify-between items-center">
            Adres dostawy
            <button
              onClick={() => setEdytujAdresDostawy(!edytujAdresDostawy)}
              className="text-blue-500 hover:underline text-sm"
            >
              {edytujAdresDostawy ? 'Anuluj' : 'Edytuj'}
            </button>
          </h2>
          {edytujAdresDostawy ? (
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              {['imie', 'nazwisko', 'ulica', 'miasto', 'kod', 'kraj'].map((field) => (
                <input
                  key={field}
                  type="text"
                  name={field}
                  value={adresDostawy[field]}
                  onChange={handleAdresDostawyChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                />
              ))}
              <button
                onClick={() => setEdytujAdresDostawy(false)}
                className="mt-2 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Zapisz
              </button>
            </div>
          ) : (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p>{adresDostawy.imie} {adresDostawy.nazwisko}</p>
              <p>{adresDostawy.ulica}</p>
              <p>{adresDostawy.miasto} {adresDostawy.kod}</p>
              <p>{adresDostawy.kraj}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Mojekonto;
