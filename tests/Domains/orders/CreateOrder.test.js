const CreateOrder = require("../../../src/Features/OrderManagement/Domain/entities/CreateOrder");

describe("CreateOrder entity", () => {
  test("should create CreateOrder object correctly", () => {
    // Arrange
    const payload = {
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

    // Action
    const { session_id, note, items } = new CreateOrder(payload);

    // Assert
    expect(session_id).toEqual(payload.session_id);
    expect(note).toEqual(payload.note);
    expect(items).toEqual(payload.items);
  });

  test("should throw error when payload not contain needed property", () => {
    // Arrange
    const payload = {
      session_id: "1",
      // missing items
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.NOT_CONTAIN_NEEDED_PROPERTY"
    );
  });

  test("should throw error when payload did not meet data type specification", () => {
    // Arrange
    const payload = {
      session_id: 123, // should be string
      items: [
        {
          menu_item_id: "1",
          qty: 2,
        },
      ],
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.NOT_MEET_DATA_TYPE_SPECIFICATION"
    );
  });

  test("should throw error when items is empty array", () => {
    // Arrange
    const payload = {
      session_id: "1",
      items: [], // empty array
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.ITEMS_CANNOT_BE_EMPTY"
    );
  });

  test("should throw error when items not contain needed property", () => {
    // Arrange
    const payload = {
      session_id: "1",
      items: [
        {
          menu_item_id: "1",
          // missing qty
        },
      ],
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.ITEMS_NOT_CONTAIN_NEEDED_PROPERTY"
    );
  });

  test("should throw error when items did not meet data type specification", () => {
    // Arrange
    const payload = {
      session_id: "1",
      items: [
        {
          menu_item_id: 123, // should be string
          qty: 2,
        },
      ],
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.ITEMS_NOT_MEET_DATA_TYPE_SPECIFICATION"
    );
  });

  test("should throw error when quantity is not positive", () => {
    // Arrange
    const payload = {
      session_id: "1",
      items: [
        {
          menu_item_id: "1",
          qty: 0, // not positive
        },
      ],
    };

    // Action and Assert
    expect(() => new CreateOrder(payload)).toThrowError(
      "CREATE_ORDER.QUANTITY_MUST_BE_POSITIVE"
    );
  });
});
