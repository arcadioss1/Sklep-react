import React from 'react'
import ProductGrid from '../assets/components/ProductGrid'
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory } from '../assets/features/product/productSlice';
 import { setSearchTerm } from "../assets/features/product/productSlice";

 const categories = [
"Wszystkie produkty",
"Złącza mosiężne",
"Kanalizacja wewnętrzna",
"Węże przyłączeniowe",
"Złącza miedziane"
];
function Home() {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.product.searchTerm);
  return (
    <div>
              <div className="bg min-h-screen flex items-center ">
  <div className="container mx-auto px-4 -mt-20 sm:px-6 lg:px-20 flex flex-col justify-center text-center md:text-left mb-60">
    <div className="font-extrabold text-4xl sm:text-5xl md:text-6xl   py-4 text-blue-800">
      ROCHU
    </div>
    <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold py-2">
      Hurtownia hydrauliczna
    </h1>
    <p className="text-lg sm:text-xl md:text-2xl py-2 text-gray-700">
      Artykuły instalacyjno-sanitarne
    </p>
    <div className="py-6">
      <a
        href="tel:774742010"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-6 py-3 text-lg sm:text-xl transition duration-300"
      >
        Kliknij, żeby zadzwonić
      </a>
    </div>
  </div>
</div>
 
               
               
      
      <div className="container mx-auto my-10 px-4">
        <div className="py-6">
          <input
                    type="text"
                    className="w-full px-3 py-2 border border-zinc-200 rounded bg-zinc-100 focus:outline-none mt-4"
                    placeholder="Wyszukaj produkt"
                    value={searchTerm}
                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                  />
        </div>
        
        <div className="flex gap-4 flex-wrap">
          {categories.map((cat) => {
            return(          
            <button className="bg-gray-300 py-2 px-4 rounded-md text-black active:scale-105
             hover:bg-zinc-400 transition-all ease-in" key={cat} onClick={()=>dispatch(setSelectedCategory(cat))}>
              {cat} 
              </button>
            );
          })}
        </div>
        
        
          
        <ProductGrid/>
        <h2 className="text-lg font-bold text-center sm:text-xl md:text-2xl py-2 text-blue-600">Kanalizacja wewnętrzna i zewnętrzna – trwałe systemy od sprawdzonych producentów</h2>
        <h3 className="text-sm sm:text-l md:text-xl py-2 text-black">Nasza hurtownia hydrauliczna oferuje kompleksowe rozwiązania z zakresu kanalizacji wewnętrznej i zewnętrznej, przeznaczone zarówno dla budownictwa mieszkaniowego, jak i przemysłowego. W asortymencie znajdują się rury kanalizacyjne PVC i PP, kształtki, kolana, trójniki oraz akcesoria montażowe, które gwarantują szczelność i długą żywotność instalacji. Kanalizacja wewnętrzna dostępna w naszej ofercie spełnia obowiązujące normy budowlane i jest odporna na działanie wysokich temperatur oraz środków chemicznych.

Dla inwestycji zewnętrznych proponujemy wytrzymałe systemy kanalizacji zewnętrznej, odporne na obciążenia gruntu, wilgoć i zmienne warunki atmosferyczne. Produkty te doskonale sprawdzają się przy odprowadzaniu ścieków i wód opadowych. Dzięki szerokiemu wyborowi średnic i elementów uzupełniających, możliwe jest precyzyjne dopasowanie systemu do konkretnego projektu. Hurtownia hydrauliczna zapewnia fachowe doradztwo oraz stałą dostępność towaru, co pozwala na sprawną realizację nawet dużych inwestycji.</h3>

        <h2 className="text-lg font-bold text-center sm:text-xl md:text-2xl py-2 text-blue-600">Rury miedziane i złączki miedziane oraz mosiężne – niezawodne instalacje wodne i grzewcze</h2>
          <h3 className="text-sm sm:text-l md:text-xl py-2 text-black">Rury miedziane to jeden z najbardziej cenionych materiałów stosowanych w instalacjach wodnych i grzewczych. W naszej hurtowni hydraulicznej oferujemy rury miedziane o różnych średnicach, przeznaczone do instalacji ciepłej i zimnej wody, centralnego ogrzewania oraz instalacji gazowych. Miedź charakteryzuje się wysoką odpornością na korozję, działanie bakterii oraz długą żywotnością, co przekłada się na bezpieczeństwo użytkowania.

Uzupełnieniem oferty są złączki miedziane i mosiężne, które umożliwiają szybki i trwały montaż instalacji. Oferujemy kolanka, mufy, trójniki oraz redukcje, kompatybilne z popularnymi systemami instalacyjnymi. Złączki mosiężne wyróżniają się dużą wytrzymałością mechaniczną i odpornością na wysokie ciśnienie. Dzięki szerokiemu asortymentowi nasi klienci mogą kompleksowo zaopatrzyć się w jednym miejscu. Hurtownia hydrauliczna to gwarancja jakości, konkurencyjnych cen oraz profesjonalnego wsparcia technicznego.</h3>


          <h2 className="text-lg font-bold text-center sm:text-xl md:text-2xl py-2 text-blue-600">Grzejniki do domu i firmy – efektywne ogrzewanie na lata</h2>
          <h3 className="text-sm sm:text-l md:text-xl py-2 text-black">W ofercie naszej hurtowni hydraulicznej znajdują się nowoczesne grzejniki, które łączą wysoką wydajność cieplną z estetycznym wyglądem. Proponujemy grzejniki stalowe, aluminiowe oraz łazienkowe drabinkowe, idealne do domów jednorodzinnych, mieszkań oraz obiektów komercyjnych. Odpowiednio dobrany grzejnik zapewnia komfort cieplny oraz oszczędność energii, co ma szczególne znaczenie przy rosnących kosztach ogrzewania.

Nasze grzejniki współpracują z różnymi źródłami ciepła, w tym z kotłami gazowymi, pompami ciepła oraz instalacjami centralnego ogrzewania. Dostępne są modele o różnych wymiarach i mocach, co pozwala na precyzyjne dopasowanie do każdego pomieszczenia. Hurtownia hydrauliczna oferuje także akcesoria montażowe, zawory i głowice termostatyczne, które zwiększają funkcjonalność systemu grzewczego. Stawiamy na produkty renomowanych producentów, gwarantujące niezawodność i wieloletnie użytkowanie.</h3>


          <h2 className="text-lg font-bold text-center sm:text-xl md:text-2xl py-2 text-blue-600">Kabiny prysznicowe i umywalki – funkcjonalne wyposażenie nowoczesnej łazienki</h2>
          <h3 className="text-sm sm:text-l md:text-xl py-2 text-black">Nowoczesna łazienka wymaga solidnego i estetycznego wyposażenia, dlatego w naszej hurtowni hydraulicznej oferujemy szeroki wybór kabin prysznicowych oraz umywalek. Dostępne są kabiny narożne, półokrągłe i walk-in, które doskonale sprawdzają się zarówno w małych, jak i przestronnych łazienkach. Oferowane modele wykonane są z hartowanego szkła i trwałych profili, co zapewnia bezpieczeństwo oraz komfort użytkowania.

Uzupełnieniem oferty są umywalki ceramiczne, nablatowe i wiszące, które można dopasować do różnych aranżacji wnętrz. Produkty te łączą nowoczesny design z wysoką odpornością na uszkodzenia i łatwością utrzymania w czystości. Hurtownia hydrauliczna zapewnia dostęp do sprawdzonych marek oraz atrakcyjne ceny dla klientów indywidualnych i firm wykonawczych. Dzięki kompleksowej ofercie wyposażenia łazienek możliwe jest stworzenie funkcjonalnej i estetycznej przestrzeni.</h3>

          <h2 className="text-lg font-bold text-center sm:text-xl md:text-2xl py-2 text-blue-600">Baterie łazienkowe – komfort, oszczędność i nowoczesny design</h2>
          <h3 className="text-sm sm:text-l md:text-xl py-2 text-black">Baterie łazienkowe to kluczowy element każdej instalacji sanitarnej, dlatego w naszej hurtowni hydraulicznej oferujemy produkty, które łączą trwałość, funkcjonalność i estetykę. W asortymencie znajdują się baterie umywalkowe, prysznicowe oraz wannowe, dostępne w różnych stylach – od klasycznych po nowoczesne. Oferowane modele wyposażone są w głowice ceramiczne, które zapewniają płynną regulację strumienia wody oraz długą żywotność.

Nowoczesne baterie łazienkowe pozwalają na oszczędność wody i energii, co ma znaczenie zarówno dla domowego budżetu, jak i środowiska. Produkty dostępne w naszej hurtowni hydraulicznej cechują się wysoką odpornością na osadzanie kamienia oraz uszkodzenia mechaniczne. Dzięki szerokiemu wyborowi każdy klient znajdzie rozwiązanie dopasowane do swoich potrzeb. Zapewniamy fachowe doradztwo oraz stałą dostępność towaru, co czyni nas zaufanym partnerem w realizacji instalacji hydraulicznych i wyposażenia łazienek.</h3>

      </div>
      
      
      
    </div>
  )
}

export default Home
