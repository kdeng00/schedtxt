import { DATA_KEY_ACCESS_TOKEN, DATA_KEY_USER_ID } from '../constants/app';

class TokenService {
  getToken() {
    return localStorage.getItem(DATA_KEY_ACCESS_TOKEN);
  }

  setToken(token) {
    localStorage.setItem(DATA_KEY_ACCESS_TOKEN, token);
  }

  getUserId() {
    return localStorage.getItem(DATA_KEY_USER_ID);
  }

  setUserId(userId) {
    localStorage.setItem(DATA_KEY_USER_ID, userId);
  }

  bearerToken() {
    return `Bearer ${this.getToken()}`;
  }
}

export const tokenService = new TokenService();
