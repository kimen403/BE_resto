class NewMenuItem {
  constructor(payload) {
    this._verifyPayload(payload);

    // Payload Yang Di Terima
    const { name, description, price, categoryId, isActive } = payload;

    this.name = name;
    this.description = description || null;
    this.price = price;
    this.categoryId = categoryId;
    this.isActive = isActive !== undefined ? isActive : true;
  }

  _verifyPayload(payload) {
    // Payload Yang Di Terima
    const { name, description, price, categoryId, isActive } = payload;

    // Verify payload required fields
    if (!name) {
      throw new Error("NEW_MENU_ITEM.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (!price) {
      throw new Error("NEW_MENU_ITEM.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (!categoryId) {
      throw new Error("NEW_MENU_ITEM.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    // Verify payload data types
    if (typeof name !== "string") {
      throw new Error("NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      throw new Error("NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (typeof price !== "number") {
      throw new Error("NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (!Number.isInteger(categoryId)) {
      throw new Error("NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (isActive !== undefined && typeof isActive !== "boolean") {
      throw new Error("NEW_MENU_ITEM.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    // Verify business rules
    if (name.trim().length === 0) {
      throw new Error("NEW_MENU_ITEM.NAME_CANNOT_BE_EMPTY");
    }

    if (name.length > 255) {
      throw new Error("NEW_MENU_ITEM.NAME_TOO_LONG");
    }

    if (price <= 0) {
      throw new Error("NEW_MENU_ITEM.PRICE_MUST_BE_POSITIVE");
    }

    if (categoryId <= 0) {
      throw new Error("NEW_MENU_ITEM.CATEGORY_ID_MUST_BE_POSITIVE");
    }

    // Validate decimal precision (2 decimal places max)
    const decimalPlaces = (price.toString().split(".")[1] || "").length;
    if (decimalPlaces > 2) {
      throw new Error("NEW_MENU_ITEM.PRICE_TOO_MANY_DECIMAL_PLACES");
    }
  }
}

module.exports = NewMenuItem;
