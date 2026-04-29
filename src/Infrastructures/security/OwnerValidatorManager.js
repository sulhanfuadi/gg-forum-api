const OwnerValidator = require("../../Applications/security/OwnerValidator");
const AuthorizationError = require("../../Commons/exceptions/AuthorizationError");

class OwnerValidatorManager extends OwnerValidator {
  // verifyOwner function to check if the user is the owner of the entity
  /**
   * @param {string} credentialId - The ID of the credential
   * @param {string} ownerId - The ID of the owner
   * @param {string} entityType - The type of the entity (e.g., 'comment', 'thread')
   * @returns {Promise<void>}
   * @throws {AuthorizationError} If the user is not the owner of the entity
   */
  async verifyOwner(credentialId, ownerId, entityType) {
    if (credentialId !== ownerId) {
      throw new AuthorizationError(`not the owner of ${entityType}`);
    }
  }
}

module.exports = OwnerValidatorManager;
