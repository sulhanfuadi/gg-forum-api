// OwnerValidator is an abstract class that defines the contract for verifying ownership of entities.
// It includes a method `verifyOwner` that must be implemented by any subclass.

class OwnerValidator {
  async verifyOwner(credentialId, ownerId, entityType) {
    throw new Error("OWNER_VALIDATOR.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = OwnerValidator;
