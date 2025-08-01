const CreateSessionUseCase = require("../../../../src/Applications/use_case/SessionUseCase/CreateSessionUseCase");
const SessionRepository = require("../../../../src/Domains/sessions/SessionRepository");
const CreateSession = require("../../../../src/Domains/sessions/entities/CreateSession");

describe("CreateSessionUseCase", () => {
  it("should orchestrating the create session action correctly", async () => {
    // Arrange
    const useCasePayload = {
      table_code: "T01",
      startedById: 1,
    };

    const expectedSession = {
      id: 1,
      table_code: "T01",
      table_id: 1,
      started_at: new Date(),
      state: "submitted",
    };

    /** creating dependency of use case */
    const mockSessionRepository = new SessionRepository();

    /** mocking needed function */
    mockSessionRepository.getActiveSessionByTableCode = jest
      .fn()
      .mockImplementation(() => Promise.resolve(null));
    mockSessionRepository.createSession = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedSession));

    /** creating use case instance */
    const createSessionUseCase = new CreateSessionUseCase({
      sessionRepository: mockSessionRepository,
    });

    // Action
    const session = await createSessionUseCase.execute(useCasePayload);

    // Assert
    expect(session).toEqual(expectedSession);
    expect(mockSessionRepository.getActiveSessionByTableCode).toBeCalledWith(
      useCasePayload.table_code
    );
    expect(mockSessionRepository.createSession).toBeCalledWith(
      new CreateSession(useCasePayload)
    );
  });

  it("should throw error when table already has active session", async () => {
    // Arrange
    const useCasePayload = {
      table_code: "T01",
      startedById: 1,
    };

    const existingSession = {
      id: 1,
      table_code: "T01",
      table_id: 1,
      started_at: new Date(),
      state: "submitted",
    };

    /** creating dependency of use case */
    const mockSessionRepository = new SessionRepository();

    /** mocking needed function */
    mockSessionRepository.getActiveSessionByTableCode = jest
      .fn()
      .mockImplementation(() => Promise.resolve(existingSession));

    /** creating use case instance */
    const createSessionUseCase = new CreateSessionUseCase({
      sessionRepository: mockSessionRepository,
    });

    // Action & Assert
    await expect(
      createSessionUseCase.execute(useCasePayload)
    ).rejects.toThrowError("SESSION_ALREADY_ACTIVE_FOR_TABLE");
    expect(mockSessionRepository.getActiveSessionByTableCode).toBeCalledWith(
      useCasePayload.table_code
    );
  });
});
