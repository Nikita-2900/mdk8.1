const products = [
  { id: 101, title: 'Блокнот', stock: 4 },
  { id: 102, title: 'Ручка', stock: 0 },
  { id: 103, title: 'Папка', stock: 2 },
];
const inStock = products.filter((product) => {
  return product.stock > 0;
});

console.log(inStock); // Два объекта. Блокнот и папка.
// ---------------------------------------------
const found = products.find((product) => {
  return product.id === 102;
});
console.log(found)
if (found === undefined) {
  console.log('Товар не найден');
} else {
  console.log(found.title); // Ручка
}
// ---------------------------------------------
const titles = products.map((product) => {
  return product.title;
});

console.log(titles); // ['Блокнот', 'Ручка', 'Папка']
const availableTitles = inStock.map((product) => {
  return product.title;
});

console.log(availableTitles.join(', ')); // Блокнот, Папка