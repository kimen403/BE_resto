const autoBind = require("auto-bind");
const GetOrdersUseCase = require("../UseCase/GetOrdersUseCase");
const GetOrderByIdUseCase = require("../UseCase/GetOrderByIdUseCase");
const CreateOrderUseCase = require("../UseCase/CreateOrderUseCase");
const UpdateOrderStatusUseCase = require("../UseCase/UpdateOrderStatusUseCase");
const CancelOrderUseCase = require("../UseCase/CancelOrderUseCase");
const GetReadyOrderItemsUseCase = require("../UseCase/GetReadyOrderItemsUseCase");
const UpdateOrderItemStateUseCase = require("../UseCase/UpdateOrderItemStateUseCase");

class OrdersHandler {
  constructor(container) {
    this._container = container;

    autoBind(this);
  }

  async getOrdersHandler(request, h) {
    const getOrdersUseCase = this._container.getInstance(GetOrdersUseCase.name);
    const orders = await getOrdersUseCase.execute();

    const response = h.response({
      status: "success",
      data: {
        orders,
      },
    });
    response.code(200);
    return response;
  }

  async getOrderByIdHandler(request, h) {
    const getOrderByIdUseCase = this._container.getInstance(
      GetOrderByIdUseCase.name
    );
    const order = await getOrderByIdUseCase.execute(request.params.id);

    return {
      id: order.id,
      session_id: order.sessionId || order.session_id,
      state: order.state,
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        menu_item_id: item.menuItemId || item.menu_item_id,
        quantity: item.quantity,
        current_state: item.currentState || item.current_state,
        note: item.note,
        menu_item: {
          id: item.menuItemId || item.menu_item_id,
          name: item.menuItemName || item.menu_item_name,
          price: item.priceSnapshot || item.price_snapshot,
        },
      })),
    };
  }

  async getOrdersBySessionHandler(request, h) {
    const getOrdersUseCase = this._container.getInstance(GetOrdersUseCase.name);
    const orders = await getOrdersUseCase.execute();

    // Filter by session ID
    const sessionOrders = orders.filter(
      (order) =>
        order.sessionId === parseInt(request.params.sessionId) ||
        order.session_id === parseInt(request.params.sessionId)
    );

    return sessionOrders.map((order) => ({
      id: order.id,
      session_id: order.sessionId || order.session_id,
      state: order.state,
      items: order.items || [],
    }));
  }

  async getActiveOrdersHandler(request, h) {
    const getOrdersUseCase = this._container.getInstance(GetOrdersUseCase.name);
    const orders = await getOrdersUseCase.execute();

    // Filter active orders (not completed or cancelled)
    const activeOrders = orders.filter(
      (order) =>
        order.state === "pending" ||
        order.state === "in_preparation" ||
        order.state === "ready"
    );

    return activeOrders.map((order) => ({
      id: order.id,
      session_id: order.sessionId || order.session_id,
      state: order.state,
      items: order.items || [],
    }));
  }

  async postOrderHandler(request, h) {
    const createOrderUseCase = this._container.getInstance(
      CreateOrderUseCase.name
    );

    const order = await createOrderUseCase.execute(request.payload);

    const response = h.response({
      id: order.id,
      session_id: order.sessionId || order.session_id,
      state: order.state || "pending",
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        order_id: order.id,
        menu_item_id: item.menuItemId || item.menu_item_id,
        quantity: item.quantity,
        price_snapshot: parseFloat(item.priceSnapshot || item.price_snapshot),
        current_state: item.currentState || item.current_state || "pending",
        note: item.note,
      })),
      created_at: order.createdAt || new Date().toISOString(),
    });
    response.code(201);
    return response;
  }

  async putOrderStateHandler(request, h) {
    const updateOrderStatusUseCase = this._container.getInstance(
      UpdateOrderStatusUseCase.name
    );
    const { new_state } = request.payload;

    await updateOrderStatusUseCase.execute(request.params.id, {
      state: new_state,
    });

    return {
      id: parseInt(request.params.id),
      state: new_state,
      updated_at: new Date().toISOString(),
    };
  }

  async putOrderItemStateHandler(request, h) {
    const updateOrderItemStateUseCase = this._container.getInstance(
      UpdateOrderItemStateUseCase.name
    );

    const { id } = request.params;
    const { new_state } = request.payload;
    const { credentials } = request.auth;

    const payload = {
      state: new_state,
      changedById: credentials.id,
    };

    await updateOrderItemStateUseCase.execute(parseInt(id), payload);

    return {
      id: parseInt(id),
      current_state: new_state,
      updated_at: new Date().toISOString(),
    };
  }

  async deleteOrderHandler(request, h) {
    const cancelOrderUseCase = this._container.getInstance(
      CancelOrderUseCase.name
    );
    await cancelOrderUseCase.execute(request.params.orderId);

    const response = h.response({
      status: "success",
      message: "Order cancelled successfully",
    });
    response.code(200);
    return response;
  }

  async getReadyItemsHandler(request, h) {
    const getReadyOrderItemsUseCase = this._container.getInstance(
      GetReadyOrderItemsUseCase.name
    );

    const items = await getReadyOrderItemsUseCase.execute();

    return items.map((item) => ({
      order_item_id: item.order_item_id,
      menu: item.menu_item_name,
      qty: item.quantity,
      table_code: item.table_code,
    }));
  }

  async getKdsQueueHandler(request, h) {
    const getReadyOrderItemsUseCase = this._container.getInstance(
      GetReadyOrderItemsUseCase.name
    );

    const { state } = request.query;
    const states = state ? state.split(",") : ["queued", "cooking"];

    // For now, return ready items (need to implement state filtering)
    const items = await getReadyOrderItemsUseCase.execute();

    return items.map((item) => ({
      order_item_id: item.order_item_id,
      menu: item.menu_item_name,
      qty: item.quantity,
      table_code: item.table_code,
      state: "queued", // TODO: get actual state
    }));
  }

  async patchOrderItemStateHandler(request, h) {
    const updateOrderItemStateUseCase = this._container.getInstance(
      UpdateOrderItemStateUseCase.name
    );

    const { orderItemId } = request.params;
    const { credentials } = request.auth;

    const payload = {
      ...request.payload,
      changedById: credentials.id,
    };

    const orderItem = await updateOrderItemStateUseCase.execute(
      parseInt(orderItemId),
      payload
    );

    return {
      status: "success",
      message: "Order item state updated successfully",
      data: {
        order_item: orderItem,
      },
    };
  }
}

module.exports = OrdersHandler;
