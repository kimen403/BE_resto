const CreateTableUseCase = require("../../../src/Features/TableManagement/UseCase/CreateTableUseCase");
const CreateTable = require("../../../src/Features/TableManagement/Domain/entities/CreateTable");

describe("CreateTableUseCase", () => {
  /** creating dependency of use case */
  let mockTableRepository;

  beforeEach(() => {
    // create dependency of use case
    mockTableRepository = {
      addTable: jest.fn(),
      verifyTableCodeAvailability: jest.fn(),
    };
  });

  it("should orchestrating the create table action correctly", async () => {
    // Arrange
    const useCasePayload = {
      code: "T01",
      capacity: 4,
      location: "Main Floor",
    };

    const expectedCreatedTable = new CreateTable(useCasePayload);

    /** mocking needed function */
    mockTableRepository.verifyTableCodeAvailability = jest
      .fn()
      .mockImplementation(() => Promise.resolve());
    mockTableRepository.addTable = jest.fn().mockImplementation(() =>
      Promise.resolve({
        id: 1,
        code: useCasePayload.code,
        capacity: useCasePayload.capacity,
        location: useCasePayload.location,
        isAvailable: true,
        createdAt: new Date(),
      })
    );

    /** creating use case instance */
    const createTableUseCase = new CreateTableUseCase({
      tableRepository: mockTableRepository,
    });

    // Action
    const createdTable = await createTableUseCase.execute(useCasePayload);

    // Assert
    expect(createdTable).toStrictEqual({
      id: 1,
      code: useCasePayload.code,
      capacity: useCasePayload.capacity,
      location: useCasePayload.location,
      isAvailable: true,
      createdAt: expect.any(Date),
    });

    expect(mockTableRepository.verifyTableCodeAvailability).toBeCalledWith(
      useCasePayload.code
    );
    expect(mockTableRepository.addTable).toBeCalledWith(expectedCreatedTable);
  });

  it("should throw error if table code already exists", async () => {
    // Arrange
    const useCasePayload = {
      code: "T01",
      capacity: 4,
      location: "Main Floor",
    };

    /** mocking needed function */
    mockTableRepository.verifyTableCodeAvailability = jest
      .fn()
      .mockImplementation(() =>
        Promise.reject(new Error("TABLE_CODE_NOT_AVAILABLE"))
      );

    /** creating use case instance */
    const createTableUseCase = new CreateTableUseCase({
      tableRepository: mockTableRepository,
    });

    // Action & Assert
    await expect(
      createTableUseCase.execute(useCasePayload)
    ).rejects.toThrowError("TABLE_CODE_NOT_AVAILABLE");

    expect(mockTableRepository.verifyTableCodeAvailability).toBeCalledWith(
      useCasePayload.code
    );
    expect(mockTableRepository.addTable).not.toBeCalled();
  });
});
