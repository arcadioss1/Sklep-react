
import React from 'react'

const Politykaprywatnosci = () => {
  return (
     <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Tytuł */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-black mb-10">
          Polityka prywatności
        </h2>

        {/* Treść */}
        <div className="space-y-8 text-gray-700 leading-relaxed text-sm md:text-base">

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              1. Informacje ogólne
            </h3>
            <p>
              Niniejsza Polityka prywatności określa zasady przetwarzania i ochrony
              danych osobowych użytkowników korzystających ze strony
              hurtowniarochu.pl.
            </p>
            <p className="mt-2">
              Administratorem danych osobowych jest:<br />
              Przedsiębiorstwo Handlowo-Usługowe „ROCHU” inż. Ireneusz Kowalski<br />
              ul. Wrocławska 107, 45-837 Opole<br />
              NIP: 7540200769
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              2. Zakres zbieranych danych
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>kontakt przez formularz kontaktowy</li>
              <li>kontakt mailowy lub telefoniczny</li>
              <li>składanie zapytań ofertowych</li>
            </ul>
            <p className="mt-2">
              Przetwarzane mogą być dane takie jak imię i nazwisko, adres e-mail,
              numer telefonu, adres IP oraz inne dane dobrowolnie przekazane przez
              użytkownika.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              3. Cele przetwarzania danych
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>udzielanie odpowiedzi na zapytania</li>
              <li>obsługa klienta i realizacja zamówień</li>
              <li>działania marketingowe (za zgodą użytkownika)</li>
              <li>zapewnienie bezpieczeństwa serwisu</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              4. Podstawa prawna przetwarzania danych
            </h3>
            <p>
              Dane osobowe przetwarzane są zgodnie z RODO
              (Rozporządzenie UE 2016/679).
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>zgoda użytkownika (art. 6 ust. 1 lit. a)</li>
              <li>realizacja umowy (art. 6 ust. 1 lit. b)</li>
              <li>uzasadniony interes Administratora (art. 6 ust. 1 lit. f)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              5. Udostępnianie danych
            </h3>
            <p>
              Dane osobowe nie są sprzedawane ani udostępniane osobom trzecim,
              z wyjątkiem podmiotów współpracujących z Administratorem
              (np. hosting, IT, firmy kurierskie).
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              6. Okres przechowywania danych
            </h3>
            <p>
              Dane przechowywane są przez okres niezbędny do realizacji celów
              przetwarzania lub do momentu cofnięcia zgody.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              7. Prawa użytkowników
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>dostęp do danych i ich kopii</li>
              <li>sprostowanie danych</li>
              <li>usunięcie danych</li>
              <li>ograniczenie przetwarzania</li>
              <li>sprzeciw wobec przetwarzania</li>
              <li>przenoszenie danych</li>
              <li>cofnięcie zgody w dowolnym momencie</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              8. Pliki cookies
            </h3>
            <p>
              Strona korzysta z plików cookies w celu zapewnienia prawidłowego
              działania oraz do celów statystycznych.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              9. Zabezpieczenia
            </h3>
            <p>
              Administrator stosuje odpowiednie środki techniczne i organizacyjne
              w celu ochrony danych osobowych.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              10. Postanowienia końcowe
            </h3>
            <p>
              Administrator zastrzega sobie prawo do zmian Polityki prywatności.
              Nowa treść obowiązuje od momentu publikacji.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Politykaprywatnosci

