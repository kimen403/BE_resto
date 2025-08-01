class UserLogin {
  constructor(payload) {
    this._verifyPayload(payload);

    // Support both email and username for backward compatibility
    this.email = payload.email || payload.username;
    this.username = payload.username || payload.email; // for backward compatibility
    this.password = payload.password;
  }

  _verifyPayload(payload) {
    const { username, password, email } = payload;

    // Must have either username or email, and password
    if ((!username && !email) || !password) {
      throw new Error("USER_LOGIN.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    const identifier = email || username;
    if (typeof identifier !== "string" || typeof password !== "string") {
      throw new Error("USER_LOGIN.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }
  }
}

module.exports = UserLogin;
