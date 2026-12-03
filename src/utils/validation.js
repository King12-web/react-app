import * as yup from "yup";

// Same rules as pages/Formikk.jsx
const PASSWORD_RULE =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const PASSWORD_MESSAGE =
  "Password must contain uppercase, lowercase, number, special character and at least 8 characters";

const personName = (label) =>
  yup
    .string()
    .trim()
    .min(3, "Minimum of three characters")
    .required(`${label} is required`);

const email = yup
  .string()
  .trim()
  .lowercase()
  .email("Invalid email address")
  .required("Email is required");

const password = yup.string().matches(PASSWORD_RULE, {
  message: PASSWORD_MESSAGE,
  excludeEmptyString: true,
});

export const userSchema = ({ takenEmails = [], passwordRequired = true } = {}) =>
  yup.object({
    firstname: personName("Firstname"),
    lastname: personName("Lastname"),
    email: email.notOneOf(takenEmails, "An account with this email already exists"),
    password: passwordRequired
      ? password.required("Password is required")
      : password,
  });

export const loginSchema = yup.object({
  email,
  password: yup.string().required("Password is required"),
});
