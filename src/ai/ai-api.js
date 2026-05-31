/**
 * Send message to the backend API and get a reply
 * @param {string} message - User message
 * @param {function} onSuccess - Callback with reply
 * @param {function} onError - Callback with error
 */
async function sendMessageToAPI(message, onSuccess, onError) {
  try {
    console.log('AI request:', message);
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
      const text = await response.text();
      throw new Error(`API error: ${response.status} ${text}`);
    }

    const data = await response.json();
    console.log('AI response:', data);
    if (onSuccess) {
      onSuccess(data.reply);
    }
  } catch (error) {
    console.error('AI Error:', error);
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
