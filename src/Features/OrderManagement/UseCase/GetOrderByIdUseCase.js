class GetOrderByIdUseCase {
  constructor({ orderRepository }) {
    this._orderRepository = orderRepository;
  }

  async execute(orderId) {
    return this._orderRepository.getOrderById(orderId);
  }
}

module.exports = GetOrderByIdUseCase;
