class AddMenu {
  constructor(payload) {
    this._verifyPayload(payload);

    const {
      name,
      description,
      price,
      category_id,
      image_url,
      is_available = true,
    } = payload;

    this.name = name;
    this.description = description;
    this.price = price;
    this.category_id = category_id;
    this.image_url = image_url;
    this.is_available = is_available;
  }

  _verifyPayload({ name, description, price, category_id }) {
    if (!name || !description || price === undefined || !category_id) {
      throw new Error("ADD_MENU.NOT_CONTAIN_NEEDED_PROPERTY");
    }

    if (
      typeof name !== "string" ||
      typeof description !== "string" ||
      typeof price !== "number" ||
      typeof category_id !== "number"
    ) {
      throw new Error("ADD_MENU.NOT_MEET_DATA_TYPE_SPECIFICATION");
    }

    if (price < 0) {
      throw new Error("ADD_MENU.PRICE_MUST_BE_POSITIVE");
    }

    if (name.length > 100) {
      throw new Error("ADD_MENU.NAME_LIMIT_CHAR");
    }

    if (description.length > 500) {
      throw new Error("ADD_MENU.DESCRIPTION_LIMIT_CHAR");
    }
  }
}

module.exports = AddMenu;
