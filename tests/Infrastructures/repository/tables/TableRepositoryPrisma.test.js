const TableRepositoryPrisma = require("../../../../src/Features/TableManagement/Repository/TableRepositoryPrisma");
const CreateTable = require("../../../../src/Features/TableManagement/Domain/entities/CreateTable");
const NotFoundError = require("../../../../src/Commons/exceptions/NotFoundError");
const InvariantError = require("../../../../src/Commons/exceptions/InvariantError");

describe("TableRepositoryPrisma", () => {
  let mockPrisma;
  let tableRepository;

  beforeEach(() => {
    mockPrisma = {
      table: {
        create: jest.fn(),
        findFirst: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    tableRepository = new TableRepositoryPrisma(mockPrisma);
  });

  describe("addTable", () => {
    it("should persist create table correctly", async () => {
      // Arrange
      const createTable = new CreateTable({
        code: "T01",
        capacity: 4,
        location: "Main Floor",
      });

      const expectedResult = {
        id: 1,
        code: "T01",
        capacity: 4,
        location: "Main Floor",
        isAvailable: true,
        createdAt: new Date(),
      };

      mockPrisma.table.create.mockImplementation(() =>
        Promise.resolve(expectedResult)
      );

      // Action
      const result = await tableRepository.addTable(createTable);

      // Assert
      expect(mockPrisma.table.create).toBeCalledWith({
        data: {
          code: createTable.code,
          capacity: createTable.capacity,
          location: createTable.location,
          isAvailable: true,
        },
      });
      expect(result).toStrictEqual(expectedResult);
    });
  });

  describe("verifyTableCodeAvailability", () => {
    it("should throw InvariantError when table code not available", async () => {
      // Arrange
      const code = "T01";
      mockPrisma.table.findFirst.mockImplementation(() =>
        Promise.resolve({
          id: 1,
          code: "T01",
        })
      );

      // Action & Assert
      await expect(
        tableRepository.verifyTableCodeAvailability(code)
      ).rejects.toThrowError(InvariantError);

      expect(mockPrisma.table.findFirst).toBeCalledWith({
        where: { code },
      });
    });

    it("should not throw InvariantError when table code available", async () => {
      // Arrange
      const code = "T01";
      mockPrisma.table.findFirst.mockImplementation(() =>
        Promise.resolve(null)
      );

      // Action & Assert
      await expect(
        tableRepository.verifyTableCodeAvailability(code)
      ).resolves.not.toThrowError(InvariantError);

      expect(mockPrisma.table.findFirst).toBeCalledWith({
        where: { code },
      });
    });
  });

  describe("getTableById", () => {
    it("should throw NotFoundError when table not found", async () => {
      // Arrange
      const tableId = 999;
      mockPrisma.table.findUnique.mockImplementation(() =>
        Promise.resolve(null)
      );

      // Action & Assert
      await expect(tableRepository.getTableById(tableId)).rejects.toThrowError(
        NotFoundError
      );

      expect(mockPrisma.table.findUnique).toBeCalledWith({
        where: { id: tableId },
      });
    });

    it("should return table when found", async () => {
      // Arrange
      const tableId = 1;
      const expectedTable = {
        id: 1,
        code: "T01",
        capacity: 4,
        location: "Main Floor",
        isAvailable: true,
      };

      mockPrisma.table.findUnique.mockImplementation(() =>
        Promise.resolve(expectedTable)
      );

      // Action
      const result = await tableRepository.getTableById(tableId);

      // Assert
      expect(mockPrisma.table.findUnique).toBeCalledWith({
        where: { id: tableId },
      });
      expect(result).toStrictEqual(expectedTable);
    });
  });
});
