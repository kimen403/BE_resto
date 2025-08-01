const CreateOrderUseCase = require("../../../../src/Applications/use_case/OrderUseCase/CreateOrderUseCase");
const OrderRepository = require("../../../../src/Domains/orders/OrderRepository");
const SessionRepository = require("../../../../src/Domains/sessions/SessionRepository");
const MenuItemRepository = require("../../../../src/Domains/menuItem/MenuItemRepository");
const CreateOrder = require("../../../../src/Domains/orders/entities/CreateOrder");

describe("CreateOrderUseCase", () => {
  it("should orchestrating the create order action correctly", async () => {
    // Arrange
    const useCasePayload = {
      session_id: 1,
      note: "Test note",
      items: [
        {
          menu_item_id: 1,
          qty: 2,
        },
        {
          menu_item_id: 2,
          qty: 1,
        },
      ],
    };

    const mockMenuItem1 = {
      id: 1,
      name: "Test Item 1",
      price: 25000,
    };

    const mockMenuItem2 = {
      id: 2,
      name: "Test Item 2",
      price: 30000,
    };

    const expectedOrder = {
      order_id: 1,
      session_id: 1,
      created_at: new Date(),
      state: "submitted",
      note: "Test note",
      items: [
        {
          id: 1,
          menu_item_id: 1,
          menu_item_name: "Test Item 1",
          quantity: 2,
          price_snapshot: 25000,
          current_state: "queued",
        },
        {
          id: 2,
          menu_item_id: 2,
          menu_item_name: "Test Item 2",
          quantity: 1,
          price_snapshot: 30000,
          current_state: "queued",
        },
      ],
    };

    /** creating dependency of use case */
    const mockOrderRepository = new OrderRepository();
    const mockSessionRepository = new SessionRepository();
    const mockMenuItemRepository = new MenuItemRepository();

    /** mocking needed function */
    mockSessionRepository.verifySessionExists = jest
      .fn()
      .mockImplementation(() => Promise.resolve());
    mockMenuItemRepository.getMenuItemById = jest
      .fn()
      .mockImplementation((id) => {
        if (id === 1) return Promise.resolve(mockMenuItem1);
        if (id === 2) return Promise.resolve(mockMenuItem2);
      });
    mockOrderRepository.createOrder = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedOrder));

    /** creating use case instance */
    const createOrderUseCase = new CreateOrderUseCase({
      orderRepository: mockOrderRepository,
      sessionRepository: mockSessionRepository,
      menuItemRepository: mockMenuItemRepository,
    });

    // Action
    const order = await createOrderUseCase.execute(useCasePayload);

    // Assert
    expect(order).toEqual(expectedOrder);
    expect(mockSessionRepository.verifySessionExists).toBeCalledWith(
      useCasePayload.session_id
    );
    expect(mockMenuItemRepository.getMenuItemById).toBeCalledWith(1);
    expect(mockMenuItemRepository.getMenuItemById).toBeCalledWith(2);
    expect(mockOrderRepository.createOrder).toBeCalledWith({
      session_id: useCasePayload.session_id,
      note: useCasePayload.note,
      items: [
        {
          menu_item_id: 1,
          quantity: 2,
          priceSnapshot: 25000,
        },
        {
          menu_item_id: 2,
          quantity: 1,
          priceSnapshot: 30000,
        },
      ],
    });
  });
});
