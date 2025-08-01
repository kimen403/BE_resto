class UpdateOrderItemState {
  constructor(payload) {
    this._validatePayload(payload);

    const { orderItemId, state } = payload;

    this.orderItemId = orderItemId;
    this.state = state;
  }

  _validatePayload(payload) {
    const { orderItemId, state } = payload;

    if (!orderItemId || !state) {
      throw new Error("UPDATE_ORDER_ITEM_STATE.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof orderItemId !== "string" || typeof state !== "string") {
      throw new Error(
        "UPDATE_ORDER_ITEM_STATE.NOT_MEET_DATA_TYPE_SPECIFICATION"
      );
    }

    const validStates = ["COOKING", "READY", "SERVED"];
    if (!validStates.includes(state)) {
      throw new Error("UPDATE_ORDER_ITEM_STATE.INVALID_STATE");
    }
  }
}

module.exports = UpdateOrderItemState;
