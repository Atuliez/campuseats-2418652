const vendors = [
  {
    id: "Kafe-NaNa",
    name: "Kafe NaNa",
    location: "Mahallah Adawiyah, Block CF",
    openHours: "10.00am - 5.00pm",
    isOpen: true,
    menu: [
      {
        id: "na-1",
        name: "Mi Tarik Tertarik Sungguh Menarik",
        description:
          "Noodles, Dumplings, Chilli Oil, Chicken Slices, Spring Onion",
        price: 5.5,
        available: true,
      },
      {
        id: "na-2",
        name: "Nasi Lemak Pedas Piramid",
        description: "Coconut Rice, Fried Chicken, Sambal, Egg, Anchovies",
        price: 5.0,
        available: false,
      },
      {
        id: "na-3",
        name: "Roti Canai Power Gasing",
        description: "Flaky Flatbread, Curry Sauce, Condensed Milk",
        price: 2.5,
        available: true,
      },
    ],
  },
  {
    id: "Kafe-Yaya",
    name: "Kafe YaYa",
    location: "Mahallah Adawiyah, Block CF",
    openHours: "1.00pm - 6.00pm",
    isOpen: true,
    menu: [
      {
        id: "ya-1",
        name: "Taro Sedap BerTarong",
        description: "Taro, Coconut Milk, Sugar",
        price: 7.5,
        available: true,
      },
      {
        id: "ya-2",
        name: "Teh Tarik Menarik Hati",
        description: "Tea, Milk, Sugar",
        price: 3.0,
        available: false,
      },
      {
        id: "ya-3",
        name: "Teh O Ais Limau Harimau",
        description: "Tea, Ice, Lime",
        price: 2.5,
        available: true,
      },
    ],
  },
  {
    id: "Kafe-YaNa",
    name: "Kafe YaNa",
    location: "Mahallah Adawiyah, Block CF",
    openHours: "8.00am - 12.00pm",
    isOpen: false,
    menu: [
      {
        id: "yn-1",
        name: "Seri Muka Berseri Seri",
        description: "Pandan, Coconut Milk, Glutinous Rice, Palm Sugar",
        price: 0.3,
        available: true,
      },
      {
        id: "yn-2",
        name: "Kuih Lapis Berlapis Kasih",
        description: "Rice Flour, Coconut Milk, Palm Sugar",
        price: 0.5,
        available: true,
      },
      {
        id: "yn-3",
        name: "Kuih Ketayap Menutup Kepala",
        description: "Rice Flour, Coconut Milk, Palm Sugar",
        price: 0.7,
        available: true,
      },
    ],
  },
];

export default vendors;
