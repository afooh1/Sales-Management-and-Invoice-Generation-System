const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const Sale = require("../models/sale.model");

const validSale = {
  saleID: "S001",
  customer: new mongoose.Types.ObjectId(),
  items: [
    {
      product: new mongoose.Types.ObjectId(),
      quantity: 2,
      price: 100,
      subtotal: 200
    }
  ],
  totalAmount: 200,
  paymentMethod: "Cash",
  status: "Completed"
};

test("Sale accepts valid information", () => {
  const sale = new Sale(validSale);
  assert.equal(sale.validateSync(), undefined);
});

test("Sale rejects a negative total", () => {
  const sale = new Sale({
    ...validSale,
    totalAmount: -200
  });

  assert.ok(sale.validateSync()?.errors.totalAmount);
});

test("Sale rejects an invalid payment method", () => {
  const sale = new Sale({
    ...validSale,
    paymentMethod: "Invalid Payment"
  });

  assert.ok(sale.validateSync()?.errors.paymentMethod);
});

test("Sale rejects a quantity below one", () => {
  const sale = new Sale({
    ...validSale,
    items: [
      {
        ...validSale.items[0],
        quantity: 0
      }
    ]
  });

  assert.ok(sale.validateSync()?.errors["items.0.quantity"]);
});