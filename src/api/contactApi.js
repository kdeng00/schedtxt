import { API_BASE_URL } from '../constants/api';

export class CreateContactRequest {
  firstname = '';
  lastname = '';
  nickname = '';
  phone_number = '';
  user_id = '';
}

export class UpdateContactNamesRequest {
  firstname = '';
  lastname = '';
  nickname = '';
  id = '';
  user_id = '';
}

export const contactApi = {
  getContactsWithUserId: async (userId, authBearerToken) => {
    console.log('Fetching contacts');
    const response = await fetch(
      `${API_BASE_URL}/api/v1/contact?user_id=${userId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authBearerToken,
        },
      }
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Session expired. Please log in again.');
      } else if (response.status === 404) {
        console.log('No contacts associated with user');
        throw new Error('No contacts associated with user');
      } else {
        throw new Error(`Failed to fetch contacts: ${response.status}`);
      }
    } else {
      return response.json();
    }
  },

  createContact: async (contact, authBearerToken) => {
    const response = await fetch(`${API_BASE_URL}/api/v1/contact/new`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authBearerToken,
      },
      body: JSON.stringify(contact),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message ||
          `Failed to create contact. Status: ${response.status}`
      );
    } else {
      return response.json();
    }
  },

  updateContactNames: async (reqBody, authBearerToken) => {
    const response = await fetch(`${API_BASE_URL}/api/v1/contact/update`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authBearerToken,
      },
      body: JSON.stringify(reqBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Failed to update contact names.`);
    } else {
      return response.json();
    }
  },
};
