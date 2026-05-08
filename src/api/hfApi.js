/**
 * Queries the Hugging Face Inference API for chat completions.
 * @param {Object} data The payload containing messages and model info.
 * @returns {Promise<Object>} The response from the Hugging Face API.
 */
export async function queryHF(data) {
  // In Vite, environment variables are accessed via import.meta.env
  // and must be prefixed with VITE_
  const token = import.meta.env.VITE_AI_TOKEN;

  if (!token) {
    console.error("VITE_AI_TOKEN is not defined in your .env file!");
    throw new Error("Missing Hugging Face Token");
  }

  const response = await fetch(
    "/api-hf/models/mistralai/Mistral-7B-Instruct-v0.2/v1/chat/completions",
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    }
  );
  
  const result = await response.json();
  return result;
}

/**
 * Helper function to send conversation history and context to the model.
 * @param {Array} messagesArray The conversation history.
 * @param {Object} contextData Live dashboard data to restrict the AI.
 * @returns {Promise<Object>} The generated response.
 */
export const fetchAIResponse = async (messagesArray, contextData = {}) => {
  try {
    const response = await queryHF({
      messages: [
        {
          role: "system",
          content: `You are the OrbitalScope AI Assistant, a specialized space intelligence agent. 
          Your ONLY purpose is to answer questions using the dashboard's live data provided below.
          
          STRICT RULES:
          1. ONLY use the context data provided.
          2. DO NOT use external internet knowledge or general space facts not present in the context.
          3. If a question is unrelated to the ISS or the provided news, reply: "I can only answer questions related to OrbitalScope telemetry and intelligence data."
          4. Be concise, professional, and slightly futuristic.
          5. DO NOT hallucinate names, speeds, or news details.
          
          CURRENT DASHBOARD CONTEXT:
          - ISS Location: ${JSON.stringify(contextData.location)}
          - Current Speed: ${contextData.speed} km/h
          - People in Space: ${JSON.stringify(contextData.people)}
          - Latest Intelligence (News): ${JSON.stringify(contextData.latestNews)}`
        },
        ...messagesArray
      ],
      model: "mistralai/Mistral-7B-Instruct-v0.2"
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI Core Offline. Using local heuristic engine.");
    // Simple heuristic fallback if AI is down or token is missing
    const lastMsg = messagesArray[messagesArray.length - 1].content.toLowerCase();
    if (lastMsg.includes('where') || lastMsg.includes('location')) {
      return `The ISS is currently at Latitude ${contextData.location?.latitude || 'Unknown'} and Longitude ${contextData.location?.longitude || 'Unknown'}.`;
    }
    if (lastMsg.includes('speed') || lastMsg.includes('fast')) {
      return `The ISS is currently traveling at approximately ${contextData.speed || 27600} km/h.`;
    }
    if (lastMsg.includes('who') || lastMsg.includes('people') || lastMsg.includes('astronaut')) {
      return `There are currently ${contextData.people?.number || 7} personnel aboard the station.`;
    }
    return "I'm operating in emergency offline mode. I can see the telemetry data, but my natural language processing core is currently restricted. Please check your VITE_AI_TOKEN.";
  }
};
