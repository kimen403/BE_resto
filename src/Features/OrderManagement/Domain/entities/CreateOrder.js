class CreateOrder {
  constructor(payload) {
    this._validatePayload(payload);

    const { session_id, note, items } = payload;

    this.session_id = session_id;
    this.note = note;
    this.items = items;
  }

  _validatePayload(payload) {
    const { session_id, items } = payload;

    if (!session_id || !items) {
      throw new Error("CREATE_ORDER.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof session_id !== "string" || !Array.isArray(items)) {
      throw new Error("CREATE_ORDER.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (items.length === 0) {
      throw new Error("CREATE_ORDER.ITEMS_CANNOT_BE_EMPTY");
    }

    items.forEach((item) => {
      if (!item.menu_item_id || !item.qty) {
        throw new Error("CREATE_ORDER.ITEMS_NOT_CONTAIN_NEEDED_PROPERTY");
      }

      if (
        typeof item.menu_item_id !== "string" ||
        typeof item.qty !== "number"
      ) {
        throw new Error("CREATE_ORDER.ITEMS_NOT_MEET_DATA_TYPE_SPECIFICATION");
      }

      if (item.qty <= 0) {
        throw new Error("CREATE_ORDER.QUANTITY_MUST_BE_POSITIVE");
      }
    });
  }
}

module.exports = CreateOrder;
