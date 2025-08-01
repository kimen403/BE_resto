class UpdateUser {
  constructor(payload) {
    this._verifyPayload(payload);

    const { username, password, fullname, role } = payload;

    this.username = username;
    this.password = password;
    this.fullname = fullname;
    this.role = role;
  }

  _verifyPayload({ username, password, fullname, role }) {
    // At least one field should be provided for update
    if (!username && !password && !fullname && !role) {
      throw new Error("UPDATE_USER.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    // Validate types if provided
    if (username && typeof username !== "string") {
      throw new Error("UPDATE_USER.USERNAME_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (password && typeof password !== "string") {
      throw new Error("UPDATE_USER.PASSWORD_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (fullname && typeof fullname !== "string") {
      throw new Error("UPDATE_USER.FULLNAME_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (role && typeof role !== "string") {
      throw new Error("UPDATE_USER.ROLE_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    // Validate username constraints if provided
    if (username) {
      if (username.length > 50) {
        throw new Error("UPDATE_USER.USERNAME_LIMIT_CHAR");
      }

      if (!username.match(/^[\w]+$/)) {
        throw new Error("UPDATE_USER.USERNAME_CONTAIN_RESTRICTED_CHARACTER");
      }
    }

    // Validate role if provided
    if (role && !["user", "MANAGER", "ADMIN", "OWNER"].includes(role)) {
      throw new Error("UPDATE_USER.INVALID_ROLE");
    }
  }
}

module.exports = UpdateUser;
