/* eslint-disable no-unused-vars */
class OrderRepository {
  async addOrder(order) {
    throw new Error("ORDER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getOrderById(id) {
    throw new Error("ORDER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getReadyOrderItems() {
    throw new Error("ORDER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async updateOrderItemState(orderItemId, state) {
    throw new Error("ORDER_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}

module.exports = OrderRepository;
