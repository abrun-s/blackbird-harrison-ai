// Senior developer suggested to move validation functions to a separate file for better code organization and reusability.

import * as EmailValidator from "email-validator";

const hasNumber = (str) => {
  return /[0-9]/.test(str);
};

const hasUpperCase = (str) => {
  return str.toLowerCase() !== str;
};

const hasSpecialChar = (str) => {
  return /[!@#$%^&*]/.test(str);
};

const hasLowerCase = (str) => {
  return str.toUpperCase() !== str;
};

function validateEmail(email) {
  return EmailValidator.validate(email);
};

function validatePassword(text) {
  if (text.length < 8) return "Password should be 8 or more characters";
  if (!hasUpperCase(text) || !hasLowerCase(text)) return "Password should contains minimum 1 character for both uppercase and lowercase letter";
  if (!hasNumber(text)) return "Password should contains minimum 1 digit of numeric value";
  if (!hasSpecialChar(text)) return "Password should contains minimum 1 special character";
  return "";
}

export { validateEmail, validatePassword };
