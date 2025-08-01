class CancelOrderUseCase {
  constructor({ orderRepository }) {
    this._orderRepository = orderRepository;
  }

  async execute(orderId) {
    // Verify order exists
    await this._orderRepository.getOrderById(orderId);

    return this._orderRepository.cancelOrder(orderId);
  }
}

module.exports = CancelOrderUseCase;
