class CreateSession {
  constructor(payload) {
    this._validatePayload(payload);

    const { tableNumber, startedById } = payload;

    this.tableNumber = tableNumber;
    this.startedById = startedById;
  }

  _validatePayload(payload) {
    const { tableNumber, startedById } = payload;

    if (!tableNumber || !startedById) {
      throw new Error("CREATE_SESSION.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof tableNumber !== "number" || typeof startedById !== "string") {
      throw new Error("CREATE_SESSION.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (tableNumber <= 0) {
      throw new Error("CREATE_SESSION.TABLE_NUMBER_MUST_BE_POSITIVE");
    }
  }
}

module.exports = CreateSession;
