// Description: This module provides helper functions to facilitate server injection tests in a Node.js application using Hapi.js or similar frameworks.

const ServerInjectionFunctionHelper = {
  // Function to inject a request into the server
  /**
   * @param {Object} server - The server instance to inject the request into
   * @param {Object} options - The options for the request, including method, url, and payload
   * @returns {Promise<Object>} The response from the server after injection
   */
  async injection(server, options) {
    return await server.inject(options);
  },

  // Functions to create request options for various endpoints
  /**
   * @param {Object} payload - The data to be sent in the request body
   * @returns {Object} The options for the request to add a user
   */
  addUserOption(payload) {
    return {
      method: "POST",
      url: "/users",
      payload: payload,
    };
  },

  // Function to create request options for user authentication
  /**
   * @param {Object} payload - The data to be sent in the request body for authentication
   * @returns {Object} The options for the request to authenticate a user
   */
  addAuthOption(payload) {
    return {
      method: "POST",
      url: "/authentications",
      payload: payload,
    };
  },

  // Function to create request options for refreshing authentication
  /**
   * @param {Object} payload - The data to be sent in the request body for refreshing authentication
   * @returns {Object} The options for the request to refresh authentication
   */
  addThreadOption(payload, auth) {
    return {
      method: "POST",
      url: "/threads",
      payload: payload,
      headers: {
        Authorization: `Bearer ${auth}`,
      },
    };
  },

  // Function to create request options for getting all threads
  /**
   * @returns {Object} The options for the request to get all threads
   */
  addCommentOption(payload, auth, threadId) {
    return {
      method: "POST",
      url: `/threads/${threadId}/comments`,
      payload: payload,
      headers: {
        Authorization: `Bearer ${auth}`,
      },
    };
  },

  // Function to create request options for getting a specific thread by ID
  /**
   * @param {string} threadId - The ID of the thread to get details for
   * @returns {Object} The options for the request to get thread details
   */
  addCommentReplyOption(payload, auth, threadId, commentId) {
    return {
      method: "POST",
      url: `/threads/${threadId}/comments/${commentId}/replies`,
      payload: payload,
      headers: {
        Authorization: `Bearer ${auth}`,
      },
    };
  },
};

module.exports = ServerInjectionFunctionHelper;
