// // import axios from 'axios';

// // Mock API service
// export const fetchProducts = async () => {
//   // Simulating API call with mock data
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve([
//         {
//           id: 1,
//           name: "Apples",
//           price: 1.60,
//           originalPrice: 1.93,
//           discount: 17,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Apples",
//           unit: "1 kg"
//         },
//         {
//           id: 2,
//           name: "Cart",
//           price: 0.60,
//           originalPrice: 0.72,
//           discount: 17,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/4ECDC4/FFFFFF?text=Cart",
//           unit: "1 pc"
//         },
//         {
//           id: 3,
//           name: "Baby Spinach",
//           price: 2.00,
//           originalPrice: 2.41,
//           discount: 17,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/45B7D1/FFFFFF?text=Spinach",
//           unit: "250g"
//         },
//         {
//           id: 4,
//           name: "Blueberries",
//           price: 3.00,
//           originalPrice: 3.61,
//           discount: 17,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/96CEB4/FFFFFF?text=Blueberries",
//           unit: "125g"
//         },
//         {
//           id: 5,
//           name: "Brussels Sprout",
//           price: 5.00,
//           originalPrice: 6.25,
//           discount: 20,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/FFE194/FFFFFF?text=Sprout",
//           unit: "500g"
//         },
//         {
//           id: 6,
//           name: "Cart",
//           price: 3.00,
//           originalPrice: 3.75,
//           discount: 20,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/EBB9B9/FFFFFF?text=Cart",
//           unit: "1 pc"
//         },
//         {
//           id: 7,
//           name: "Organic Bananas",
//           price: 2.50,
//           originalPrice: 3.13,
//           discount: 20,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/FFB347/FFFFFF?text=Bananas",
//           unit: "1 kg"
//         },
//         {
//           id: 8,
//           name: "Strawberries",
//           price: 4.50,
//           originalPrice: 5.63,
//           discount: 20,
//           category: "Fruits & Vegetables",
//           image: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Strawberries",
//           unit: "250g"
//         }
//       ]);
//     }, 500);
//   });
// };

// export const fetchCategories = async () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve([
//         "Fruits & Vegetables",
//         "Meat & Fish",
//         "Snacks",
//         "Pet Care",
//         "Home & Cleaning",
//         "Dairy",
//         "Cooking",
//         "Breakfast",
//         "Beverage",
//         "Health & Beauty"
//       ]);
//     }, 300);
//   });
// };

export const fetchProducts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "Apples",
          price: 1.60,
          originalPrice: 1.93,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/102/200/200", // Random food image
          unit: "1 kg"
        },
        {
          id: 2,
          name: "Cart",
          price: 0.60,
          originalPrice: 0.72,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/103/200/200",
          unit: "1 pc"
        },
        {
          id: 3,
          name: "Baby Spinach",
          price: 2.00,
          originalPrice: 2.41,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/104/200/200",
          unit: "250g"
        },
        {
          id: 4,
          name: "Blueberries",
          price: 3.00,
          originalPrice: 3.61,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/105/200/200",
          unit: "125g"
        },
        {
          id: 5,
          name: "Brussels Sprout",
          price: 5.00,
          originalPrice: 6.25,
          discount: 20,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/106/200/200",
          unit: "500g"
        },
        {
          id: 6,
          name: "Cart",
          price: 3.00,
          originalPrice: 3.75,
          discount: 20,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/107/200/200",
          unit: "1 pc"
        }
      ]);
    }, 500);
  });
};