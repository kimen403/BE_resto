class UpdateOrderStatus {
  constructor(payload) {
    this._verifyPayload(payload);

    const { status } = payload;

    this.status = status;
  }

  _verifyPayload({ status }) {
    if (!status) {
      throw new Error("UPDATE_ORDER_STATUS.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (typeof status !== "string") {
      throw new Error("UPDATE_ORDER_STATUS.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    const validStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "ready",
      "delivered",
      "cancelled",
    ];
    if (!validStatuses.includes(status)) {
      throw new Error("UPDATE_ORDER_STATUS.INVALID_STATUS");
    }
  }
}

module.exports = UpdateOrderStatus;
