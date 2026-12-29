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

test("Sale accepts valid information", async () => {
  const sale = new Sale(validSale);
  await assert.doesNotReject(() => sale.validate());
});

test("Sale rejects a negative total", async () => {
  const sale = new Sale({
    ...validSale,
    totalAmount: -200
  });

  await assert.rejects(() => sale.validate(), err => Boolean(err.errors?.totalAmount));
});

test("Sale rejects an invalid payment method", async () => {
  const sale = new Sale({
    ...validSale,
    paymentMethod: "Invalid Payment"
  });

  await assert.rejects(() => sale.validate(), err => Boolean(err.errors?.paymentMethod));
});

test("Sale rejects a quantity below one", async () => {
  const sale = new Sale({
    ...validSale,
    items: [
      {
        ...validSale.items[0],
        quantity: 0
      }
    ]
  });

  await assert.rejects(() => sale.validate(), err => Boolean(err.errors?.["items.0.quantity"]));
});