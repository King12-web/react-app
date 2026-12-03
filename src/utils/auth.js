// This app has no server, so accounts live in the browser. Hashing keeps readable
// passwords out of localStorage, but it is not a replacement for real server-side
// authentication.

export const hashPassword = async (password) => {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
};

export const cleanDetails = ({ firstname, lastname, email }) => ({
  firstname: firstname.trim(),
  lastname: lastname.trim(),
  email: email.trim().toLowerCase(),
});

export const createUser = async (values) => ({
  id: crypto.randomUUID(),
  ...cleanDetails(values),
  passwordHash: await hashPassword(values.password),
  createdAt: new Date().toISOString(),
});
