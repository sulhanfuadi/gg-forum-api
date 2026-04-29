const AddUserUseCase = require("../../../../Applications/use_case/users/AddUserUseCase");
const GetUserUseCase = require("../../../../Applications/use_case/users/GetUserUseCase");
const GetUserByIdUseCase = require("../../../../Applications/use_case/users/GetUserByIdUseCase");

class UsersHandler {
  constructor(container) {
    this._container = container;

    this.postUserHandler = this.postUserHandler.bind(this);
    this.getOwnProfileHandler = this.getOwnProfileHandler.bind(this);
    this.getUserByIdHandler = this.getUserByIdHandler.bind(this);
  }

  // postUserHandler method to handle adding a user
  /**
   * @param {Object} request - The request object containing user data
   * @param {Object} h - The response toolkit
   * @returns {Promise<Object>} The response containing the added user
   */
  async postUserHandler(request, h) {
    const addUserUseCase = this._container.getInstance(AddUserUseCase.name);
    const addedUser = await addUserUseCase.execute(request.payload);

    const response = h.response({
      status: "success",
      data: {
        addedUser,
      },
    });
    response.code(201);
    return response;
  }

  // getOwnProfileHandler method to handle fetching the authenticated user's profile
  /**
   * @param {Object} request - The request object containing authentication credentials
   * @param {Object} h - The response toolkit
   * @returns {Promise<Object>} The response containing the user's profile
   */
  async getOwnProfileHandler(request, h) {
    const { id: userId } = request.auth.credentials;
    const getUserUseCase = this._container.getInstance(GetUserUseCase.name);
    const user = await getUserUseCase.execute(userId);

    const response = h.response({
      status: "success",
      data: {
        user,
      },
    });

    return response;
  }

  // getUserByIdHandler method to handle fetching a user by their ID
  /**
   * @param {Object} request - The request object containing the user ID
   * @param {Object} h - The response toolkit
   * @returns {Promise<Object>} The response containing the user data
   */
  async getUserByIdHandler(request, h) {
    const { userId } = request.params;
    const getUserByIdUseCase = this._container.getInstance(
      GetUserByIdUseCase.name
    );
    const user = await getUserByIdUseCase.execute(userId);

    const response = h.response({
      status: "success",
      data: {
        user,
      },
    });

    return response;
  }
}

module.exports = UsersHandler;
