export type MenuItem = {
  name: string;
  price?: string;
  variants?: { label: string; price: string }[];
  note?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const MENU: MenuSection[] = [
  {
    id: "special",
    title: "Khaala's Special",
    items: [
      { name: "Premium Lemon Glazed Cake", price: "1,350" },
      {
        name: "Khaala's Special Chicken Taco Pizza",
        variants: [
          { label: "Large", price: "2,150" },
          { label: "Medium", price: "1,550" },
          { label: "Small", price: "850" },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    title: "Pizzas",
    items: [
      { name: "Mini Pizza", price: "430" },
      { name: "Pizza Pin Wheel", price: "300" },
      {
        name: "Creamy Chicken Tikka Pizza",
        variants: [
          { label: "Large", price: "2,050" },
          { label: "Medium", price: "1,450" },
          { label: "Small", price: "750" },
        ],
      },
    ],
  },
  {
    id: "bread",
    title: "Bread & Buns",
    items: [
      { name: "Large Chicken Bread", price: "550" },
      { name: "Stuffed Chicken Buns", price: "300" },
      {
        name: "Stuffed Chicken Cheese Bread Roll",
        variants: [
          { label: "Large", price: "400" },
          { label: "Regular", price: "300" },
        ],
      },
    ],
  },
  {
    id: "brownies",
    title: "Brownies",
    items: [
      {
        name: "Mini Choco Chip Brownies",
        variants: [
          { label: "Pack of 6", price: "950" },
          { label: "Pack of 12", price: "1,750" },
        ],
      },
      {
        name: "Regular Choco Chip Brownies",
        variants: [
          { label: "Pack of 4", price: "1,350" },
          { label: "Pack of 6", price: "1,910" },
        ],
      },
    ],
  },
  {
    id: "muffins",
    title: "Muffins",
    items: [
      {
        name: "Mini Vanilla Muffins",
        variants: [
          { label: "Pack of 6", price: "250" },
          { label: "Pack of 12", price: "450" },
          { label: "Pack of 24", price: "850" },
        ],
      },
      {
        name: "Regular Vanilla Muffins",
        variants: [
          { label: "Pack of 4", price: "310" },
          { label: "Pack of 6", price: "450" },
          { label: "Pack of 12", price: "850" },
        ],
      },
      {
        name: "Mini Choco Chip Muffins",
        variants: [
          { label: "Pack of 6", price: "450" },
          { label: "Pack of 12", price: "850" },
          { label: "Pack of 24", price: "1,650" },
        ],
      },
      {
        name: "Regular Choco Chip Muffins",
        variants: [
          { label: "Pack of 4", price: "650" },
          { label: "Pack of 6", price: "950" },
          { label: "Pack of 12", price: "1,850" },
        ],
      },
    ],
  },
  {
    id: "cakes",
    title: "Cakes & Donuts",
    items: [
      {
        name: "Donuts",
        variants: [
          { label: "Pack of 4", price: "650" },
          { label: "Pack of 6", price: "900" },
        ],
        note: "Choose from 2 flavours — Chocolate or Glazed",
      },
      { name: "Red Velvet Cheese Cake", price: "2,750" },
    ],
  },
];
