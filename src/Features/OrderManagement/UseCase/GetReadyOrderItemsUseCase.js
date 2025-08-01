class GetReadyOrderItemsUseCase {
  constructor({ orderRepository }) {
    this._orderRepository = orderRepository;
  }

  async execute() {
    return this._orderRepository.getReadyOrderItems();
  }
}

module.exports = GetReadyOrderItemsUseCase;
