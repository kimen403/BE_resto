const CreateTable = require("../../../src/Features/TableManagement/Domain/entities/CreateTable");

describe("CreateTable entity", () => {
  test("should create CreateTable object correctly", () => {
    // Arrange
    const payload = {
      code: "T01",
      capacity: 4,
      location: "Main Floor",
    };

    // Action
    const createTable = new CreateTable(payload);

    // Assert
    expect(createTable.code).toEqual(payload.code);
    expect(createTable.capacity).toEqual(payload.capacity);
    expect(createTable.location).toEqual(payload.location);
  });

  test("should throw error when payload not contain needed property", () => {
    // Arrange
    const payload = {
      code: "T01",
      // missing capacity
    };

    // Action and Assert
    expect(() => new CreateTable(payload)).toThrowError(
      "CREATE_TABLE.NOT_CONTAIN_NEEDED_PROPERTY"
    );
  });

  test("should throw error when payload did not meet data type specification", () => {
    // Arrange
    const payload = {
      code: "T01",
      capacity: "4", // should be number
      location: "Main Floor",
    };

    // Action and Assert
    expect(() => new CreateTable(payload)).toThrowError(
      "CREATE_TABLE.NOT_MEET_DATA_TYPE_SPECIFICATION"
    );
  });

  test("should throw error when table code is empty", () => {
    // Arrange
    const payload = {
      code: "",
      capacity: 4,
      location: "Main Floor",
    };

    // Action and Assert
    expect(() => new CreateTable(payload)).toThrowError(
      "CREATE_TABLE.CODE_CANNOT_BE_EMPTY"
    );
  });

  test("should throw error when capacity is not positive", () => {
    // Arrange
    const payload = {
      code: "T01",
      capacity: 0,
      location: "Main Floor",
    };

    // Action and Assert
    expect(() => new CreateTable(payload)).toThrowError(
      "CREATE_TABLE.CAPACITY_MUST_BE_POSITIVE"
    );
  });
});
