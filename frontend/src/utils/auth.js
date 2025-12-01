export const getToken = () => localStorage.getItem("token");
export const setToken = (token) => localStorage.setItem("token", token);
export const removeToken = () => localStorage.removeItem("token");

// decode JWT payload (no verification) to get user info
export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    // atob decodes base64 strings
    // and jwt is base64 encoded
    return payload;
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};
