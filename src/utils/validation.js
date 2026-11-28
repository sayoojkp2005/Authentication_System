export const validateRegister = (data) => {
  let errors = {};

  if (data.username.trim().length < 3 ||
      data.username.trim().length > 20) {
    errors.username = "Username must be 3-20 characters";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email)) {
    errors.email = "Enter a valid email";
  }

  if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  if (data.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters";
  }

  return errors;
};

export const validateLogin = (data) => {
  let errors = {};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email)) {
    errors.email = "Enter a valid email";
  }

  if (!data.password) {
    errors.password = "Password is required";
  }

  return errors;
};