const CreateOrder = require("../Domain/entities/CreateOrder");

class CreateOrderUseCase {
  constructor({ orderRepository, sessionRepository, menuItemRepository }) {
    this._orderRepository = orderRepository;
    this._sessionRepository = sessionRepository;
    this._menuItemRepository = menuItemRepository;
  }

  async execute(useCasePayload) {
    const createOrder = new CreateOrder(useCasePayload);

    // Verify session exists
    await this._sessionRepository.verifySessionExists(createOrder.session_id);

    // Verify all menu items exist and get their prices
    const orderItemsWithPrices = await Promise.all(
      createOrder.items.map(async (item) => {
        const menuItem = await this._menuItemRepository.getMenuItemById(
          item.menu_item_id
        );
        return {
          menu_item_id: item.menu_item_id,
          quantity: item.qty,
          priceSnapshot: menuItem.price,
        };
      })
    );

    const orderData = {
      session_id: createOrder.session_id,
      note: createOrder.note,
      items: orderItemsWithPrices,
    };

    return this._orderRepository.createOrder(orderData);
  }
}

module.exports = CreateOrderUseCase;
