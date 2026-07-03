import { AUTH_API_BASE_URL } from '../constants/api';

export class LoginRequest {
  username = '';
  password = '';
}

export const loginApi = {
  login: async (request) => {
    const reponse = await fetch(`${AUTH_API_BASE_URL}/api/v1/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (reponse.ok) {
      return reponse.json();
    } else {
      throw new Error('Error logging in');
    }
  },
};

export const userApi = {
  get_user_profile: async (userId) => {
    const reponse = await fetch(
      `${AUTH_API_BASE_URL}/api/v1/user/profile/${userId}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }
    );

    if (reponse.ok) {
      return reponse.json();
    } else {
      throw new Error('Error logging in');
    }
  },

  update_password: async (
    userId,
    currentPassword,
    updatedPassword,
    confirmedPassword
  ) => {
    const request = {
      user_id: userId,
      current_password: currentPassword,
      updated_password: updatedPassword,
      confirmed_password: confirmedPassword,
    };

    const reponse = await fetch(
      `${AUTH_API_BASE_URL}/api/v1/user/password/update`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      }
    );

    if (reponse.ok) {
      return reponse.json();
    } else {
      throw new Error('Error logging in');
    }
  },
};
