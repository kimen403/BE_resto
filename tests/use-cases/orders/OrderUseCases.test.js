const CreateOrderUseCase = require("../../../src/Features/OrderManagement/UseCase/CreateOrderUseCase");
const CreateOrder = require("../../../src/Features/OrderManagement/Domain/entities/CreateOrder");
const OrderRepository = require("../../../src/Features/OrderManagement/Domain/OrderRepository");

describe("CreateOrderUseCase", () => {
  test("should orchestrating the create order action correctly", async () => {
    // Arrange
    const useCasePayload = {
      session_id: "1",
      note: "Test order",
      items: [
        {
          menu_item_id: "1",
          qty: 2,
        },
        {
          menu_item_id: "2",
          qty: 1,
        },
      ],
    };

    const expectedCreatedOrder = new CreateOrder(useCasePayload);

    const mockMenuItems = [
      {
        id: 1,
        name: "Menu Item 1",
        price: 25000,
      },
      {
        id: 2,
        name: "Menu Item 2",
        price: 15000,
      },
    ];

    const expectedOrderData = {
      session_id: useCasePayload.session_id,
      note: useCasePayload.note,
      items: [
        {
          menu_item_id: "1",
          quantity: 2,
          priceSnapshot: 25000,
        },
        {
          menu_item_id: "2",
          quantity: 1,
          priceSnapshot: 15000,
        },
      ],
    };

    const expectedCreatedOrderResult = {
      id: 1,
      sessionId: 1,
      state: "submitted",
      note: "Test order",
      items: [
        {
          id: 1,
          menuItemId: 1,
          quantity: 2,
          priceSnapshot: 25000,
          currentState: "queued",
        },
        {
          id: 2,
          menuItemId: 2,
          quantity: 1,
          priceSnapshot: 15000,
          currentState: "queued",
        },
      ],
    };

    // Creating dependency of use case
    const mockOrderRepository = new OrderRepository();
    const mockSessionRepository = {
      verifySessionExists: jest
        .fn()
        .mockImplementation(() => Promise.resolve()),
    };
    const mockMenuItemRepository = {
      getMenuItemById: jest
        .fn()
        .mockImplementationOnce(() => Promise.resolve(mockMenuItems[0]))
        .mockImplementationOnce(() => Promise.resolve(mockMenuItems[1])),
    };

    // Mocking needed function
    mockOrderRepository.createOrder = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedCreatedOrderResult));

    // Creating use case instance
    const createOrderUseCase = new CreateOrderUseCase({
      orderRepository: mockOrderRepository,
      sessionRepository: mockSessionRepository,
      menuItemRepository: mockMenuItemRepository,
    });

    // Action
    const createdOrder = await createOrderUseCase.execute(useCasePayload);

    // Assert
    expect(createdOrder).toStrictEqual(expectedCreatedOrderResult);
    expect(mockSessionRepository.verifySessionExists).toBeCalledWith(
      expectedCreatedOrder.session_id
    );
    expect(mockMenuItemRepository.getMenuItemById).toBeCalledWith("1");
    expect(mockMenuItemRepository.getMenuItemById).toBeCalledWith("2");
    expect(mockOrderRepository.createOrder).toBeCalledWith(expectedOrderData);
  });
});

describe("GetOrdersUseCase", () => {
  test("should orchestrating the get orders action correctly", async () => {
    // Arrange
    const expectedOrders = [
      {
        id: 1,
        sessionId: 1,
        state: "submitted",
        note: "Order 1",
        items: [],
      },
      {
        id: 2,
        sessionId: 2,
        state: "confirmed",
        note: "Order 2",
        items: [],
      },
    ];

    // Creating dependency of use case
    const mockOrderRepository = new OrderRepository();

    // Mocking needed function
    mockOrderRepository.getOrders = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedOrders));

    // Creating use case instance
    const GetOrdersUseCase = require("../../../src/Features/OrderManagement/UseCase/GetOrdersUseCase");
    const getOrdersUseCase = new GetOrdersUseCase({
      orderRepository: mockOrderRepository,
    });

    // Action
    const orders = await getOrdersUseCase.execute();

    // Assert
    expect(orders).toStrictEqual(expectedOrders);
    expect(mockOrderRepository.getOrders).toBeCalled();
  });
});
