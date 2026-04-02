import React from 'react'
import rochuImg from "../assets/imgs/rochuzzewnatrz.jpg";
const Onas = () => {
  return (
    <section id="o-nas" className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Nagłówki */}
        <span className="block text-center text-sm font-semibold text-blue-600 mb-2">
          Nasza historia
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-black mb-12">
          O nas
        </h2>

        {/* Główna sekcja */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Obraz */}
          <div className="flex justify-center">
            <img
              src={rochuImg}
              alt="Siedziba firmy ROCHU"
              className="rounded-lg shadow-md max-w-full"
            />
          </div>

          {/* Tekst */}
          <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base">
            <p>
              <span className="block text-lg font-semibold text-black mb-2">
                O ROCHU
              </span>
              Przedsiębiorstwo Handlowo-Usługowe ROCHU zostało założone w 1992 roku
              przez obecnego właściciela Ireneusza Kowalskiego.
            </p>

            <p>
              Działalność firmy zapoczątkował handel hurtowy urządzeniami
              opomiarowania wody i ciepła. Każdy kolejny rok był etapem rozwoju
              przedsiębiorstwa.
            </p>

            <p>
              Obecnie jesteśmy autoryzowanym dystrybutorem wielu krajowych i
              zagranicznych producentów w branży instalacyjno-sanitarnej.
              W ofercie posiadamy około 6000 artykułów z zakresu:
            </p>

            <p className="font-medium">
              wyposażenia łazienek, techniki grzewczej, systemów instalacyjnych,
              armatury sanitarnej oraz urządzeń pomiarowych.
            </p>
          </div>
        </div>

        {/* Pełny opis */}
        <div className="mt-12 text-gray-700 leading-relaxed text-sm md:text-base">
          <p>
            Przedsiębiorstwo posiada obszerną ekspozycję oferowanych artykułów oraz
            własną bazę transportową umożliwiającą dowóz towaru do nabywcy.
            Atrakcyjna oferta w połączeniu z dobrą organizacją pracy pozwoliła
            ugruntować silną pozycję firmy na rynku opolskim.
          </p>

          <p className="mt-4">
            Gwarantujemy szybką i sprawną obsługę oraz serwis gwarancyjny i
            pogwarancyjny. Dla firm instalacyjnych i handlowych organizujemy
            liczne szkolenia specjalistyczne.
          </p>

          <p className="mt-4 font-medium">
            Zapraszamy inwestorów, handlowców, projektantów oraz klientów
            indywidualnych do zapoznania się z naszą ofertą.
          </p>
        </div>

        {/* Historia firmy */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-black mb-10 text-center">
            Historia firmy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* 1992 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-black mb-2">
                Założenie firmy ROCHU
              </h3>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Działalność gospodarcza</span>
                <span className="font-semibold">1992</span>
              </div>
            </div>

            {/* 2015 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-black mb-2">
                Powołanie spółki ROCHU
              </h3>
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Rozwój struktury firmy</span>
                <span className="font-semibold">2015</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Onas
