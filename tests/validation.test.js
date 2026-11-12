import test from "node:test";
import assert from "node:assert/strict";
import {
  validateRequiredText,
  validateNumberRange,
  validateSignupForm,
} from "../src/pages/formvalidation.js";

// Test 4: Required text and number fields are checked.
test("input validation catches blank and invalid values", () => {
  assert.notEqual(validateRequiredText("", "Name"), "");
  assert.notEqual(validateNumberRange("abc", "Age", 10, 100), "");
  assert.equal(validateNumberRange("19", "Age", 10, 100), "");
});

// Test 5: Signup accepts valid details and rejects an invalid email.
test("signup form validation works", () => {
  const user = {
    name: "Ajay Bansal",
    email: "ajay@example.com",
    password: "secret1",
    confirmPassword: "secret1",
    age: 19,
    height: 175,
    weight: 70,
  };

  assert.equal(validateSignupForm(user), "");
  assert.notEqual(validateSignupForm({ ...user, email: "wrong-email" }), "");
});
