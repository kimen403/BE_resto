class CreateTable {
  constructor(payload) {
    this._validatePayload(payload);

    const { code, capacity, location } = payload;

    this.code = code;
    this.capacity = capacity;
    this.location = location;
  }

  _validatePayload(payload) {
    const { code, capacity, location } = payload;

    if (code === undefined || capacity === undefined) {
      throw new Error("CREATE_TABLE.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof code !== "string" || typeof capacity !== "number") {
      throw new Error("CREATE_TABLE.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (code.trim() === "") {
      throw new Error("CREATE_TABLE.CODE_CANNOT_BE_EMPTY");
    }

    if (capacity <= 0) {
      throw new Error("CREATE_TABLE.CAPACITY_MUST_BE_POSITIVE");
    }
  }
}

module.exports = CreateTable;
