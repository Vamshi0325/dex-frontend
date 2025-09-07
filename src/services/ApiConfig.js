const BASE_URL = import.meta.env.VITE_API_URL;
console.log("BASE_URL", BASE_URL);

const auth = `${BASE_URL}/api/auth`;

export const API_CONFIG = {
  // Auth endpoints
  SIGNUP: `${auth}/signup`,
  LOGIN: `${auth}/login`,
  LOGOUT: `${auth}/logout`,
  FORGOT_PASSWORD: `${auth}/forgot-password`,
  RESET_PASSWORD: `${auth}/reset-password`,
};
