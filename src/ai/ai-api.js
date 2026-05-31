/**
 * Send message to the backend API and get a reply
 * @param {string} message - User message
 * @param {function} onSuccess - Callback with reply
 * @param {function} onError - Callback with error
 */
async function sendMessageToAPI(message, onSuccess, onError) {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: message
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    if (onSuccess) {
      onSuccess(data.reply);
    }
  } catch (error) {
    console.error('API Error:', error);
    if (onError) {
      onError(error.message);
    } else {
      // Fallback error message
      if (onSuccess) {
        onSuccess(`I'm having trouble connecting to the server. Please try again later. (Error: ${error.message})`);
      }
    }
  }
}
