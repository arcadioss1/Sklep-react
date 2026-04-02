import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from "./App/Store";

import Navbar from './assets/components/Navbar';
import Footer from './assets/components/Footer';

import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";
import Regulamin from "./pages/Regulamin";
import Politykaprywatnosci from "./pages/Politykaprywatnosci";
import Kontakt from './pages/Kontakt';
import Oferta from './pages/Oferta';
import Onas from './pages/Onas';
import Opinie from './pages/Opinie';
import CheckoutPage from './pages/Checkoutpage';
import Logowanie from './pages/Logowanie';
import Mojekonto from './pages/Mojekonto';
import Rejestracja from './pages/Rejestracja';
import Dziekujemy from './pages/dziekujemy';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          {/* Navbar */}
          <Navbar />

          {/* Główna zawartość strony */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/zamowienie" element={<CheckoutPage />} />
              <Route path="/regulamin" element={<Regulamin />} />
              <Route path="/politykaprywatnosci" element={<Politykaprywatnosci />} />
              <Route path="/kontakt" element={<Kontakt />} />
              <Route path="/oferta" element={<Oferta />} />
              <Route path="/o-nas" element={<Onas />} />
              <Route path="/opinie" element={<Opinie />} />
              <Route path="/logowanie" element={<Logowanie />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/moje-konto" element={<Mojekonto />} />
              <Route path="/rejestracja" element={<Rejestracja />} />
              <Route path="/dziekujemy" element={<Dziekujemy />} />
            </Routes>
          </main>

          {/* Footer zawsze na dole */}
          <Footer />
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
