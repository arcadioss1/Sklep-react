import React from 'react'

const Oferta = () => {
  return (
    <section id="oferta" className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">

        <span className="block text-center text-sm font-semibold text-blue-600 mb-2">
          Prowadzimy sprzedaż hurtową i detaliczną
        </span>

        <h2 className="text-3xl md:text-4xl font-semibold text-center text-black mb-12">
          Oferta
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {[
            "Wanny i kabiny prysznicowe",
            "Kanalizacja zewnętrzna i wewnętrzna",
            "Grzejniki",
            "Syfony",
            "Umywalki, zlewozmywaki i baterie łazienkowe",
            "Rury stalowe i miedziane",
          ].map((text, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md
                         min-h-[170px] flex items-center justify-center
                         p-6 text-center
                         hover:-translate-y-2 transition"
            >
              <h3 className="text-lg font-semibold text-black">
                {text}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Oferta
