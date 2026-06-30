import { API_BASE_URL } from '../constants/api';

export const scheduleEventApi = {
  scheduleMessageEvent: async (reqBody, authBearerToken) => {
    console.log('Scheduling message Event');

    const response = await fetch(
      `${API_BASE_URL}/api/v1/schedule/message/event`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authBearerToken,
        },
        body: JSON.stringify(reqBody),
      }
    );

    if (!response.ok) {
      throw new Error('Error scheduling message event');
    } else {
      return response.json();
    }
  },
};
