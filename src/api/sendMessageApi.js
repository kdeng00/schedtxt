import { API_BASE_URL } from '../constants/api';

export class SendInstantMessageRequest {
  contact_ids = [];
  message_id = '';
  user_id = '';
}

export const sendMessageApi = {
  sendInstantMessage: async (requestBody, authBearerToken) => {
    const response = await fetch(`${API_BASE_URL}/api/v1/instant/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authBearerToken,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error('Failed to send instant message');
    } else {
      return response.json();
    }
  },
};
