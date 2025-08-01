const OrderRepository = require("../Domain/OrderRepository");
const NotFoundError = require("../../../Commons/exceptions/NotFoundError");

class OrderRepositoryPrisma extends OrderRepository {
  constructor(prisma) {
    super();
    this._db = prisma;
  }

  async createOrder({ session_id, note, items }) {
    const order = await this._db.order.create({
      data: {
        sessionId: parseInt(session_id),
        note: note,
        state: "submitted",
        items: {
          create: items.map((item) => ({
            menuItemId: parseInt(item.menu_item_id),
            quantity: item.quantity,
            priceSnapshot: item.priceSnapshot,
            currentState: "queued",
          })),
        },
      },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    return {
      id: order.id,
      sessionId: order.sessionId,
      createdAt: order.createdAt,
      state: order.state,
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        menuItemId: item.menuItemId,
        menuItemName: item.menuItem.name,
        quantity: item.quantity,
        priceSnapshot: item.priceSnapshot,
        currentState: item.currentState,
      })),
    };
  }

  async getOrderById(orderId) {
    const order = await this._db.order.findUnique({
      where: { id: parseInt(orderId) },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundError("ORDER_NOT_FOUND");
    }

    return {
      id: order.id,
      sessionId: order.sessionId,
      createdAt: order.createdAt,
      state: order.state,
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        menuItemId: item.menuItemId,
        menuItemName: item.menuItem.name,
        quantity: item.quantity,
        priceSnapshot: item.priceSnapshot,
        currentState: item.currentState,
      })),
    };
  }

  async getOrdersBySessionId(sessionId) {
    const orders = await this._db.order.findMany({
      where: { sessionId: sessionId },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return orders.map((order) => ({
      id: order.id,
      sessionId: order.sessionId,
      createdAt: order.createdAt,
      state: order.state,
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        menuItemId: item.menuItemId,
        menuItemName: item.menuItem.name,
        quantity: item.quantity,
        priceSnapshot: item.priceSnapshot,
        currentState: item.currentState,
      })),
    }));
  }

  async getOrders() {
    const orders = await this._db.order.findMany({
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return orders.map((order) => ({
      id: order.id,
      sessionId: order.sessionId,
      createdAt: order.createdAt,
      state: order.state,
      note: order.note,
      items: order.items.map((item) => ({
        id: item.id,
        menuItemId: item.menuItemId,
        menuItemName: item.menuItem.name,
        quantity: item.quantity,
        priceSnapshot: item.priceSnapshot,
        currentState: item.currentState,
      })),
    }));
  }

  async getReadyOrderItems() {
    const orderItems = await this._db.orderItem.findMany({
      where: { currentState: "ready" },
      include: {
        menuItem: true,
        order: {
          include: {
            session: {
              include: {
                table: true,
              },
            },
          },
        },
      },
      orderBy: { id: "asc" },
    });

    return orderItems.map((item) => ({
      order_item_id: item.id,
      menu_item_name: item.menuItem.name,
      quantity: item.quantity,
      table_code: item.order.session.table.code,
      order_id: item.orderId,
      session_id: item.order.sessionId,
    }));
  }

  async updateOrderItemState(orderItemId, newState, changedById) {
    // Get current state first
    const currentItem = await this._db.orderItem.findUnique({
      where: { id: orderItemId },
    });

    if (!currentItem) {
      throw new NotFoundError("ORDER_ITEM_NOT_FOUND");
    }

    // Update item state and create history
    const updatedItem = await this._db.$transaction(async (tx) => {
      // Update the order item
      const item = await tx.orderItem.update({
        where: { id: orderItemId },
        data: { currentState: newState },
        include: {
          menuItem: true,
          order: {
            include: {
              session: {
                include: {
                  table: true,
                },
              },
            },
          },
        },
      });

      // Create history record
      await tx.orderItemStatusHistory.create({
        data: {
          orderItemId: orderItemId,
          oldState: currentItem.currentState,
          newState: newState,
          changedById: changedById,
        },
      });

      return item;
    });

    return {
      order_item_id: updatedItem.id,
      menu_item_name: updatedItem.menuItem.name,
      quantity: updatedItem.quantity,
      current_state: updatedItem.currentState,
      table_code: updatedItem.order.session.table.code,
    };
  }

  async getOrderItemById(orderItemId) {
    const orderItem = await this._db.orderItem.findUnique({
      where: { id: orderItemId },
      include: {
        menuItem: true,
        order: {
          include: {
            session: {
              include: {
                table: true,
              },
            },
          },
        },
      },
    });

    if (!orderItem) {
      throw new NotFoundError("ORDER_ITEM_NOT_FOUND");
    }

    return {
      id: orderItem.id,
      menu_item_name: orderItem.menuItem.name,
      quantity: orderItem.quantity,
      current_state: orderItem.currentState,
      table_code: orderItem.order.session.table.code,
      order_id: orderItem.orderId,
    };
  }
}

module.exports = OrderRepositoryPrisma;
