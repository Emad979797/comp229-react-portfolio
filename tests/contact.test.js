import assert from "node:assert/strict";
import test from "node:test";
import { captureContact } from "../client/src/contact.js";

test("contact form trims values while preserving message line breaks", () => {
  const form = new FormData();
  form.set("firstName", " Taylor ");
  form.set("lastName", " Example ");
  form.set("email", " taylor@example.com ");
  form.set("phone", " 416-555-0100 ");
  form.set("message", " Hello!\nI viewed your portfolio. ");
  form.set("ignored", "Unexpected field");

  assert.deepEqual(captureContact(form), {
    firstName: "Taylor",
    lastName: "Example",
    email: "taylor@example.com",
    phone: "416-555-0100",
    message: "Hello!\nI viewed your portfolio.",
  });
});

test("contact form represents absent and blank fields as empty strings", () => {
  const form = new FormData();
  form.set("firstName", "   ");
  assert.deepEqual(captureContact(form), {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
});
