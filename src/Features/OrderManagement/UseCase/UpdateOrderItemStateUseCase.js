const UpdateOrderItemState = require("../Domain/entities/UpdateOrderItemState");

class UpdateOrderItemStateUseCase {
  constructor({ orderRepository }) {
    this._orderRepository = orderRepository;
  }

  async execute(orderItemId, useCasePayload) {
    if (!orderItemId || typeof orderItemId !== "number") {
      throw new Error("UPDATE_ORDER_ITEM_STATE.INVALID_ORDER_ITEM_ID");
    }

    const updateOrderItemState = new UpdateOrderItemState(useCasePayload);

    // Verify order item exists
    await this._orderRepository.getOrderItemById(orderItemId);

    return this._orderRepository.updateOrderItemState(
      orderItemId,
      updateOrderItemState.new_state,
      updateOrderItemState.changedById
    );
  }
}

module.exports = UpdateOrderItemStateUseCase;
