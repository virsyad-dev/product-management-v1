let products = [
  {
    id: 1,
    name: "Laptop",
    price: 10000000,
    stock: 5,
  },
  {
    id: 2,
    name: "Mouse",
    price: 200000,
    stock: 15,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 500000,
    stock: 8,
  },
];

function displayProduct(allProduct) {
  allProduct.forEach((product) => {
    console.log("=========================");
    console.log("id             :" + product.id);
    console.log("name           :" + product.name);
    console.log("price          :" + product.price);
    console.log("stock          :" + product.stock);
  });
}

function addProduct(newProduct) {
  products = [...products, ...newProduct];
}

function findProductById(idProducts) {
  const findId = products.find((product) => product.id === idProducts)

  if (findId) {
    console.log(`data dengan id ${idProducts} telah ditemukan`);
    console.log(findId);
    return;
  } else {
    console.log("data tidak ditemukan");
  }
}


function getTotalStock () {
    totalStock = products.reduce((sum, product) => {
        return (sum += product.stock)
    }, 0)

    console.log(`Total Stock: ${totalStock}`);
}

function getMostExpensiveProduct () {
    productPrice = products.reduce((highest, product) => {
        return product.price > highest.price ? product : highest;
    })

    console.log(`product dengan harga tertiggi: ${productPrice.name} dengan harga ${productPrice.price}`);
}
// Testing

const inputNewProducts = [
  { id: 4, name: "Mousepad", price: 200000, stock: 15 },
  { id: 5, name: "Monitor 24 Inch", price: 1800000, stock: 3 },
  { id: 6, name: "Headset Bluetooth", price: 450000, stock: 2 },
  { id: 7, name: "Webcam HD", price: 600000, stock: 5 }, // Ini akan ditolak karena ID 2 sudah milik Mouse
  { id: 8, name: "Speaker Aktif", price: 850000, stock: 12 }, // Ini akan ditolak karena ID 4 duplikat di antrean (Mousepad)
];

addProduct(inputNewProducts);
displayProduct(products);
findProductById(2);
getMostExpensiveProduct();
getTotalStock();
