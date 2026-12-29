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

test("Customer accepts valid information", () => {
  const customer = new Customer(validCustomer);
  assert.equal(customer.validateSync(), undefined);
});

test("Customer rejects an invalid email address", () => {
  const customer = new Customer({
    ...validCustomer,
    email: "invalid-email"
  });

  assert.ok(customer.validateSync()?.errors.email);
});

test("Customer requires a name", () => {
  const customer = new Customer({
    ...validCustomer,
    name: ""
  });

  assert.ok(customer.validateSync()?.errors.name);
});

test("Customer starts with zero loyalty points", () => {
  const customer = new Customer(validCustomer);
  assert.equal(customer.loyaltyPoints, 0);
});