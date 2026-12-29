const test = require("node:test");
const assert = require("node:assert/strict");
const Product = require("../models/product.model");

const validProduct = {
  productID: "P001",
  name: "Test Laptop",
  brand: "Test Brand",
  model: "Model X",
  category: "Laptop",
  price: 999.99,
  stock: 10
};

test("Product accepts valid information", () => {
  const product = new Product(validProduct);
  assert.equal(product.validateSync(), undefined);
});

test("Product rejects a negative price", () => {
  const product = new Product({
    ...validProduct,
    price: -100
  });

  assert.ok(product.validateSync()?.errors.price);
});

test("Product rejects negative stock", () => {
  const product = new Product({
    ...validProduct,
    stock: -5
  });

  assert.ok(product.validateSync()?.errors.stock);
});

test("Product rejects an unsupported category", () => {
  const product = new Product({
    ...validProduct,
    category: "Invalid Category"
  });

  assert.ok(product.validateSync()?.errors.category);
});