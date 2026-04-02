import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, ShoppingCart, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/product/productSlice";
import logopoziomo from "../imgs/logopoziomo.png";
import logozzaworem from "../imgs/logozzaworem.jpg";

function Navbar() {
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.product.searchTerm);
  const cartItems = useSelector((state) => state.cart.items);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="shadow-md relative z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={logozzaworem} alt="logorochu" className="w-60" />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex gap-8 items-center">
          <li className="px-3 py-2 hover:text-blue-600 transition"><Link to="/">Strona Główna</Link></li>
          <li className="px-3 py-2 hover:text-blue-600 transition"><Link to="/o-nas">O nas</Link></li>
          <li className="px-3 py-2 hover:text-blue-600 transition"><Link to="/oferta">Oferta</Link></li>
          <li className="px-3 py-2 hover:text-blue-600 transition"><Link to="/kontakt">Kontakt</Link></li>
        </ul>

        {/* Search (desktop only) */}
        <div className="hidden lg:block w-1/3">
          
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Link to="/cart">
              <ShoppingCart
                size={55}
                className="cursor-pointer bg-gray-100 px-3 py-2 rounded-full"
              />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-1 w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* <User
            size={32}
            className="cursor-pointer bg-gray-200 p-2 rounded"
            onClick={() => setIsUserOpen(!isUserOpen)}
          /> */}

          {/* Hamburger for mobile */}
          <button
            className="lg:hidden focus:outline-none"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="lg:hidden bg-zinc-50 px-6 py-6 space-y-4 flex flex-col">
          <Link to="/" className="block py-2 text-lg hover:text-blue-600 transition">Strona Główna</Link>
          <Link to="/o-nas" className="block py-2 text-lg hover:text-blue-600 transition">O nas</Link>
          <Link to="/oferta" className="block py-2 text-lg hover:text-blue-600 transition">Oferta</Link>
          <Link to="/kontakt" className="block py-2 text-lg hover:text-blue-600 transition">Kontakt</Link>
          <Link to="/cart" className="block py-2 text-lg hover:text-blue-600 transition">Koszyk ({itemCount})</Link>
          <input
            type="text"
            className="w-full px-3 py-2 border border-zinc-200 rounded bg-zinc-100 focus:outline-none mt-4"
            placeholder="Wyszukaj produkt"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          />
        </div>
      )}

      {/* User dropdown */}
      {/* {isUserOpen && (
        <div className="absolute right-4 top-20 bg-white shadow-md rounded p-4 flex flex-col gap-2 z-50">
          <Link to="/logowanie" className="hover:text-blue-600 transition">Zaloguj się</Link>
          <Link to="/moje-konto" className="hover:text-blue-600 transition">Moje konto</Link>
        </div>
      )} */}
    </header>
  );
}

export default Navbar;
