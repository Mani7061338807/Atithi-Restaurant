export interface MenuItem {
  id: string;
  name: string;
  category: 'Veg' | 'Non-Veg' | 'Starters' | 'Desserts' | 'Drinks';
  price: number;
  image: string;
  description: string;
}

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: '1',
    name: 'Paneer Chilli',
    category: 'Starters',
    price: 195,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    description: 'Fresh paneer cubes tossed in spicy chilli sauce with bell peppers and onions.'
  },
  {
    id: '2',
    name: 'Chicken Lollipop',
    category: 'Starters',
    price: 199,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
    description: 'Juicy chicken wings shaped like lollipops, deep-fried and served with spicy schezwan sauce.'
  },
  {
    id: '3',
    name: 'Veg Manchurian',
    category: 'Starters',
    price: 190,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy veg balls in a thick, spicy, and tangy manchurian gravy.'
  },
  {
    id: '4',
    name: 'Baby Corn Crispy',
    category: 'Starters',
    price: 225,
    image: 'https://lh3.googleusercontent.com/p/AF1QipN6NluHab-NHwjQIVXT2Mc8Lcbaq6Q3jjLsIITU=s1455-k-no',
    description: 'Tender baby corn deep-fried and tossed in a sweet and spicy glaze.'
  },

  // Veg Main Course
  {
    id: '5',
    name: 'Paneer Butter Masala',
    category: 'Veg',
    price: 289,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    description: 'Chunky pieces of paneer in a rich, creamy, and spicy tomato-based gravy.'
  },
  {
    id: '6',
    name: 'Kadhai Paneer',
    category: 'Veg',
    price: 249,
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=800&q=80',
    description: 'Paneer cooked in a traditional kadhai with fresh ground spices and capsicum.'
  },
  {
    id: '7',
    name: 'Dal Tadka',
    category: 'Veg',
    price: 129,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    description: 'Yellow lentils tempered with ghee, cumin, garlic, and red chilies.'
  },
  {
    id: '8',
    name: 'Veg Fried Rice',
    category: 'Veg',
    price: 160,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    description: 'Aromatic basmati rice stir-fried with fresh vegetables and oriental sauces.'
  },

  // Non-Veg Main Course
  {
    id: '9',
    name: 'Chicken Tikka Masala',
    category: 'Non-Veg',
    price: 299,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    description: 'Grilled chicken tikka pieces in a spicy and creamy onion-tomato gravy.'
  },
  {
    id: '10',
    name: 'Mutton Dum Biryani',
    category: 'Non-Veg',
    price: 289,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    description: 'Slow-cooked mutton with aromatic basmati rice and secret blend of spices.'
  },
  {
    id: '11',
    name: 'Chicken Biryani',
    category: 'Non-Veg',
    price: 199,
    image: 'https://lh3.googleusercontent.com/p/AF1QipP2XlqUqd1iCpOexxIgAN3vwA5gU9GSoV7MqN9t=s1240-k-no',
    description: 'Fragrant biryani rice cooked with tender chicken and traditional masalas.'
  },
  {
    id: '12',
    name: 'Mutton Rogan Josh',
    category: 'Non-Veg',
    price: 349,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    description: 'Kashmiri style mutton curry cooked with alkanet root and kashmiri red chilies.'
  },

  // Desserts
  {
    id: '13',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 60,
    image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=800&q=80',
    description: 'Soft milk-solid based balls soaked in sweet cardamom syrup.'
  },
  {
    id: '14',
    name: 'Choco Lava Cake',
    category: 'Desserts',
    price: 149,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    description: 'Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.'
  },

  // Drinks
  {
    id: '15',
    name: 'Chocolate Shake',
    category: 'Drinks',
    price: 149,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    description: 'Rich and creamy milkshake made with premium dark chocolate.'
  },
  {
    id: '16',
    name: 'Strawberry Shake',
    category: 'Drinks',
    price: 129,
    image: 'https://images.unsplash.com/photo-1553177595-4de2bb0842b9?auto=format&fit=crop&w=800&q=80',
    description: 'Refreshing milkshake prepared with fresh strawberries and vanilla cream.'
  },

  // Additional Starters & Main
  {
    id: '17',
    name: 'Crispy Honey Chilli Chicken',
    category: 'Starters',
    price: 240,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    description: 'Deep-fried chicken strips tossed in a honey-chilli glaze with sesame seeds.'
  },
  {
    id: '18',
    name: 'Butter Naan',
    category: 'Veg',
    price: 45,
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80',
    description: 'Soft and fluffy leavened bread cooked in a tandoor, topped with butter.'
  },
  {
    id: '19',
    name: 'Veg Noodles',
    category: 'Veg',
    price: 125,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    description: 'Classic hakka style noodles stir-fried with vegetables and soy sauce.'
  },
  {
    id: '20',
    name: 'Tandoori Chicken',
    category: 'Non-Veg',
    price: 250,
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
    description: 'Whole chicken marinated in yogurt and clay-oven spices, grilled to perfection.'
  }
];
