// productContent.js
// Jeśli będziesz miał różne obrazki, importuj je osobno
import id1 from'../assets/imgs/id1.webp';
import id2 from'../assets/imgs/id2.webp';
import id3 from'../assets/imgs/id3.webp';
import id4 from'../assets/imgs/id4.webp';
import id5 from'../assets/imgs/id5.webp';
import id6 from'../assets/imgs/id6.webp';
import id7 from'../assets/imgs/id7.webp';
import id8 from'../assets/imgs/id8.webp';
import id9 from'../assets/imgs/id9.webp';
import id10 from'../assets/imgs/id10.webp';
import id11 from'../assets/imgs/id11.webp';
import id12 from'../assets/imgs/id12.webp';
import id13 from'../assets/imgs/id13.webp';
import id14 from'../assets/imgs/id14.webp';
import id15 from'../assets/imgs/id15.webp';
import id16 from'../assets/imgs/id16.webp';
import id17 from'../assets/imgs/id17.jpg';
import id18 from'../assets/imgs/id18.jpg';
import id19 from'../assets/imgs/id19.jpg';
import id20 from'../assets/imgs/id20.jpg';
import id21 from'../assets/imgs/id21.jpg';
import id22 from'../assets/imgs/id22.jpg';
import id23 from'../assets/imgs/id23.jpg';
import id24 from'../assets/imgs/id24.jpg';
import id25 from'../assets/imgs/id25.jpg';
import id26 from'../assets/imgs/id26.jpg';
import id27 from'../assets/imgs/id27.jpg';
import id28 from'../assets/imgs/id28.jpg';
import id29 from'../assets/imgs/id29.jpg';
import id30 from'../assets/imgs/id30.webp';
const products = [
  { id: 1,
    title: "Czwórnik kolankowy PP",
    description: "110/50/87,5/87,5",
    image: id1,
    price: 20.87,
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 2,
    title: "Trójnik kolankowy PP",
    description: "TR KL 110+50/87,5/87,5 LEWY",
    image: id2,
    price: "20.87",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"

  },
  { id: 3,
    title: "Trójnik kolankowy PP",
    description: "TR KL 110+50/87,5/87,5 PRAWY",
    image: id3,
    price: "20.87",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 4,
    title: "Trójnik kolankowy PP",
    description: "TR KL 115+50/45/90",
    image: id4,
    price: "9.94",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"

  },
  { id: 5,
    title: "Trójnik kolankowy PP",
    description: "KL PP 110+50/87,5/87,5",
    image: id5,
    price: "10.55",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 6,
    title: "Trójnik kolankowy PP",
    description: "TR KL PP 110+50/45/135",
    image: id6,
    price: "9.94",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 7,
    title: "Trójnik kolankowy",
    description: "TR KL PP 110+50/87,5/180",
    image: id7,
    price: "10.55",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 8,
    title: "Czwórnik dwupłaszczyznowy",
    description: "110/50/110 Prawy",
    image: id8,
    price: "38.66",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 9,
    title: "Czwórnik dwupłaszczyznowy",
    description: "110/50/110 Lewy",
    image: id9,
    price: "38.66",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 10,
    title: "Czwórnik jednopłaszczyznowy 45 st.",
    description: "50/50/50",
    image: id10,
    price: "10.66",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 11,
    title: "Czwórnik jednopłaszczyznowy 90 st.",
    description: "50/50/50",
    image: id11,
    price: "10.66",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 12,
    title: "Czwórnik jednopłaszczyznowy 45 st.",
    description: "110/50/50",
    image: id12,
    price: "16.21",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 13,
    title: "Czwórnik jednopłaszczyznowy 90 st.",
    description: "110/50/50",
    image: id13,
    price: "16.21",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 14,
    title: "Czwórnik jednopłaszczyznowy 90 st.",
    description: "110/50/50",
    image: id14,
    price: "16.97",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 15,
    title: "Czwórnik jednopłaszczyznowy 45 st.",
    description: "110/110/110",
    image: id15,
    price: "24.33",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 16,
    title: "Czwórnik jednopłaszczyznowy 90 st.",
    description: "110/110/110",
    image: id16,
    price: "19.78",
    category: "Kanalizacja wewnętrzna",
    producer:"Armakan"
  },
  { id: 17,
    title: "Mosiężna mufa",
    description: "3/4",
    image: id17,
    price: "8.44",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
  { id: 18,
    title: "Mosiężna przedłużka redukcyjna",
    description: "Możliwe warianty: 1/2x3/4  za 5,90 oraz 1x3/4 za 16,09",
    image: id18,
    variants: [
      {
        id: "small",
        name: "1/2x3/4",
        price: 5.90
      },
      {
        id: "large",
        name: "1x3/4",
        price: 16.09
      }
    ],
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
  { id: 19,
    title: "Mosiężny trójnik nakrętny",
    description: "3/4",
    image: id19,
    price: "15.58",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
  { id: 20,
    title: "Mosiężna mufa redukcyjna",
    description: "Dostępne warianty: 3/4 x 1/2 za 7.17 oraz 1 x 3/4 za 10.46",
    image: id20,
    price: "10.46",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 21,
    title: "Mosiężny nypel",
    description: "3/4",
    image: id21,
    price: "6.36",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 22,
    title: "Mosiężny nypel redukcyjny",
    description: "Dostępne warianty 3/4 x 1/2 za 6.05 oraz 1 x 3/4 za 10.02",
    image: id22,
    variants: [
      {
        id: "small",
        name: "3/4 x 1/2",
        price: 6.05
      },
      {
        id: "large",
        name: "1 x 3/4",
        price: 10.02
      }
    ],
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 23,
    title: "Mosiężna zaślepka",
    description: "3/4",
    image: id23,
    price: "5.38",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 24,
    title: "Mosiężna redukcja",
    description: "Dostępne warianty 3/4 x 1/2 za 3.97 1 x 3/4 za 6.80 oraz 5/4 x 3/4 za 17.07",
    image: id24,
    variants: [
      {
        id: "small",
        name: "3/4 x 1/2",
        price: 3.97
      },
      {
        id: "large",
        name: "1 x 3/4",
        price: 6.80
      },
      {
        id: "xlarge",
        name: "5/4 x 3/4",
        price: 17.07
      }
    ],
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 25,
    title: "Mosiężny korek",
    description: "3/4",
    image: id25,
    price: "5.23",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 26,
    title: "Mosiężny śrubunek kątowy z oringiem",
    description: "3/4",
    image: id26,
    price: "22.91",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 27,
    title: "Mosiężny śrubunek prosty z oringiem",
    description: "3/4",
    image: id27,
    price: "15.44",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 28,
    title: "Mosiężne kolano K6 N/N",
    description: "3/4 Nakrętno - nakrętne",
    image: id28,
    price: "13.78",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
   { id: 29,
    title: "Mosiężne kolano K7 N/W",
    description: "3/4 Nakrętno - wkrętne",
    image: id29,
    price: "14.45",
    category: "Złącza mosiężne",
    producer:"Diamond"
  },
  { id: 30,
    title: "Wąż przyłączeniowy do wody 1/2",
    description: "Dostępne warianty 40 i 50cm",
    image: id30,
    variants: [
      {
        id: "small",
        name: "1/2 40cm" ,
        price: 9.10
      },
      {
        id: "large",
        name: "1/2 50cm",
        price: 11.80
      },
     
    ],
    category: "Węże przyłączeniowe",
    producer:"Diamond"
  },
  //  { id: 30,
  //   title: "Produkt testowy",
  //   description: "3/4 Nakrętno - wkrętne",
  //   image: id29,
  //   price: "1.00",
  //   category: "Złącza mosiężne",
  //   producer:"Diamond"
  // }
];

export default products;
