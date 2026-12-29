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

test("Product accepts valid information", async () => {
  const product = new Product(validProduct);
  await assert.doesNotReject(() => product.validate());
});

test("Product rejects a negative price", async () => {
  const product = new Product({
    ...validProduct,
    price: -100
  });

  await assert.rejects(() => product.validate(), err => Boolean(err.errors?.price));
});

test("Product rejects negative stock", async () => {
  const product = new Product({
    ...validProduct,
    stock: -5
  });

  await assert.rejects(() => product.validate(), err => Boolean(err.errors?.stock));
});

test("Product rejects an unsupported category", async () => {
  const product = new Product({
    ...validProduct,
    category: "Invalid Category"
  });

  await assert.rejects(() => product.validate(), err => Boolean(err.errors?.category));
});