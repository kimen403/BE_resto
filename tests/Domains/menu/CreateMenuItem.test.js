const CreateMenuItem = require("../../../src/Features/MenuManagement/Domain/entities/CreateMenuItem");

describe("CreateMenuItem entity", () => {
  test("should create CreateMenuItem object correctly", () => {
    // Arrange
    const payload = {
      name: "Test Menu Item",
      description: "Test description",
      price: 15000,
      category_id: "1",
      is_available: true,
    };

    // Action
    const { name, description, price, category_id, is_available } =
      new CreateMenuItem(payload);

    // Assert
    expect(name).toEqual(payload.name);
    expect(description).toEqual(payload.description);
    expect(price).toEqual(payload.price);
    expect(category_id).toEqual(payload.category_id);
    expect(is_available).toEqual(payload.is_available);
  });

  test("should throw error when payload not contain needed property", () => {
    // Arrange
    const payload = {
      name: "Test Menu Item",
      description: "Test description",
      // missing price, category_id, is_available
    };

    // Action and Assert
    expect(() => new CreateMenuItem(payload)).toThrowError(
      "CREATE_MENU_ITEM.NOT_CONTAIN_NEEDED_PROPERTY"
    );
  });

  test("should throw error when payload did not meet data type specification", () => {
    // Arrange
    const payload = {
      name: 123, // should be string
      description: "Test description",
      price: 15000,
      category_id: "1",
      is_available: true,
    };

    // Action and Assert
    expect(() => new CreateMenuItem(payload)).toThrowError(
      "CREATE_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION"
    );
  });

  test("should throw error when price is not positive", () => {
    // Arrange
    const payload = {
      name: "Test Menu Item",
      description: "Test description",
      price: 0, // not positive
      category_id: "1",
      is_available: true,
    };

    // Action and Assert
    expect(() => new CreateMenuItem(payload)).toThrowError(
      "CREATE_MENU_ITEM.PRICE_MUST_BE_POSITIVE"
    );
  });

  test("should throw error when name is too long", () => {
    // Arrange
    const payload = {
      name: "Very long menu item name that exceeds the maximum allowed length for menu item names which is 100 characters long", // more than 100 chars
      description: "Test description",
      price: 15000,
      category_id: "1",
      is_available: true,
    };

    // Action and Assert
    expect(() => new CreateMenuItem(payload)).toThrowError(
      "CREATE_MENU_ITEM.NAME_LIMIT_CHAR"
    );
  });
});
