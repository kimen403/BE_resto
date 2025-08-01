const UpdateOrderStatus = require("../Domain/entities/UpdateOrderStatus");

class UpdateOrderStatusUseCase {
  constructor({ orderRepository }) {
    this._orderRepository = orderRepository;
  }

  async execute(orderId, useCasePayload) {
    const updateOrderStatus = new UpdateOrderStatus(useCasePayload);

    // Verify order exists
    await this._orderRepository.getOrderById(orderId);

    return this._orderRepository.updateOrderStatus(orderId, updateOrderStatus);
  }
}

module.exports = UpdateOrderStatusUseCase;
