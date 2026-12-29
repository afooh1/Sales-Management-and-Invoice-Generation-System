const test = require("node:test");
const assert = require("node:assert/strict");
const Customer = require("../models/customer.model");

const validCustomer = {
  customerID: "C001",
  name: "Test Customer",
  email: "customer@example.com",
  phone: "555-0100",
  address: "123 Test Street"
};

test("Customer accepts valid information", async () => {
  const customer = new Customer(validCustomer);
  await assert.doesNotReject(() => customer.validate());
});

test("Customer rejects an invalid email address", async () => {
  const customer = new Customer({
    ...validCustomer,
    email: "invalid-email"
  });

  await assert.rejects(() => customer.validate(), err => Boolean(err.errors?.email));
});

test("Customer requires a name", async () => {
  const customer = new Customer({
    ...validCustomer,
    name: ""
  });

  await assert.rejects(() => customer.validate(), err => Boolean(err.errors?.name));
});

test("Customer starts with zero loyalty points", async () => {
  const customer = new Customer(validCustomer);
  assert.equal(customer.loyaltyPoints, 0);
});