import React from 'react'

const Regulamin = () => {
  return (
      <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Tytuł */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-black mb-10">
          Regulamin
        </h2>

        {/* Treść */}
        <div className="space-y-8 text-gray-700 leading-relaxed text-sm md:text-base">
          
          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              1. Postanowienia ogólne
            </h3>
            <p>
              Niniejszy Regulamin określa zasady korzystania ze strony internetowej
              hurtowniarochu.pl oraz warunki składania i realizacji zamówień.
            </p>
            <p className="mt-2">
              Właścicielem serwisu jest:<br />
              Przedsiębiorstwo wielobranżowe "ROCHU"  Spółka z ograniczoną odpowiedzialnością<br />
              ul. Wrocławska 107, 45-837 Opole<br />
              NIP: 7543116153 <br />
              KRS: 0000608192 <br />
              Kapitał zakładowy: 300 000,00 zł
            </p>
            <p className="mt-2">
              Kontakt z Administratorem możliwy jest za pośrednictwem formularza
              kontaktowego, telefonicznie lub drogą e-mail.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              2. Definicje
            </h3>
            <p><strong>Klient</strong> – osoba fizyczna, prawna lub jednostka organizacyjna korzystająca z serwisu.</p>
            <p><strong>Konsument</strong> – osoba fizyczna dokonująca zakupu niezwiązanego z działalnością gospodarczą.</p>
            <p><strong>Sprzedawca</strong> – Przedsiębiorstwo wielobranżowe "ROCHU"  Spółka z ograniczoną odpowiedzialnością</p>
            <p><strong>Serwis</strong> – strona internetowa www.sklep.hurtowniarochu.pl</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              3. Warunki korzystania ze strony
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Dostęp do internetu i przeglądarki</li>
              <li>Podanie prawdziwych danych osobowych</li>
              <li>Dane niezbędne do realizacji zamówienia</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              4. Składanie i realizacja zamówień
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Zamówienia przyjmowane są 24/7</li>
              <li>Potwierdzenie zamówienia wysyłane jest e-mailem</li>
              <li>Sprzedawca może odmówić realizacji zamówienia</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              5. Ceny i płatności
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Ceny są cenami brutto</li>
              <li>Koszt dostawy doliczany jest do zamówienia</li>
              <li>Dostępne formy płatności: przelew, online</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              6. Dostawa
            </h3>
            <p>
              Dostawa realizowana jest przez firmy kurierskie lub odbiór osobisty.
              Termin realizacji wynosi od 1 do 7 dni roboczych.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              7. Prawo odstąpienia od umowy
            </h3>
            <p>
              Konsument ma prawo odstąpić od umowy w terminie 14 dni od otrzymania towaru.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              8. Reklamacje i gwarancje
            </h3>
            <p>
              Reklamacje rozpatrywane są w terminie 14 dni od ich otrzymania.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              9. Ochrona danych osobowych
            </h3>
            <p>
              Dane osobowe przetwarzane są zgodnie z Polityką Prywatności.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-black mb-2">
              10. Postanowienia końcowe
            </h3>
            <p>
              Regulamin podlega prawu polskiemu i obowiązuje od momentu publikacji.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Regulamin
