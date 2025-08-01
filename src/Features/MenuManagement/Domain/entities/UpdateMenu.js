class UpdateMenu {
  constructor(payload) {
    this._verifyPayload(payload);

    const { name, description, price, category_id, image_url, is_available } =
      payload;

    this.name = name;
    this.description = description;
    this.price = price;
    this.category_id = category_id;
    this.image_url = image_url;
    this.is_available = is_available;
  }

  _verifyPayload({
    name,
    description,
    price,
    category_id,
    image_url,
    is_available,
  }) {
    // At least one field should be provided for update
    if (
      !name &&
      !description &&
      price === undefined &&
      !category_id &&
      !image_url &&
      is_available === undefined
    ) {
      throw new Error("UPDATE_MENU.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    // Validate types if provided
    if (name && typeof name !== "string") {
      throw new Error("UPDATE_MENU.NAME_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (description && typeof description !== "string") {
      throw new Error(
        "UPDATE_MENU.DESCRIPTION_NOT_MEET_DATA_TYPE_SPECIFICATION"
      );
    }

    if (price !== undefined && typeof price !== "number") {
      throw new Error("UPDATE_MENU.PRICE_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (category_id && typeof category_id !== "number") {
      throw new Error(
        "UPDATE_MENU.CATEGORY_ID_NOT_MEET_DATA_TYPE_SPECIFICATION"
      );
    }

    if (image_url && typeof image_url !== "string") {
      throw new Error("UPDATE_MENU.IMAGE_URL_NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (is_available !== undefined && typeof is_available !== "boolean") {
      throw new Error(
        "UPDATE_MENU.IS_AVAILABLE_NOT_MEET_DATA_TYPE_SPECIFICATION"
      );
    }

    // Validate constraints if provided
    if (price !== undefined && price < 0) {
      throw new Error("UPDATE_MENU.PRICE_MUST_BE_POSITIVE");
    }

    if (name && name.length > 100) {
      throw new Error("UPDATE_MENU.NAME_LIMIT_CHAR");
    }

    if (description && description.length > 500) {
      throw new Error("UPDATE_MENU.DESCRIPTION_LIMIT_CHAR");
    }
  }
}

module.exports = UpdateMenu;
