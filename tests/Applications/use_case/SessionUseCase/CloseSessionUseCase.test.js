const CloseSessionUseCase = require("../../../../src/Applications/use_case/SessionUseCase/CloseSessionUseCase");
const SessionRepository = require("../../../../src/Domains/sessions/SessionRepository");

describe("CloseSessionUseCase", () => {
  it("should orchestrating the close session action correctly", async () => {
    // Arrange
    const sessionId = 1;

    const expectedSession = {
      id: 1,
      table_code: "T01",
      ended_at: new Date(),
    };

    /** creating dependency of use case */
    const mockSessionRepository = new SessionRepository();

    /** mocking needed function */
    mockSessionRepository.verifySessionExists = jest
      .fn()
      .mockImplementation(() => Promise.resolve());
    mockSessionRepository.closeSession = jest
      .fn()
      .mockImplementation(() => Promise.resolve(expectedSession));

    /** creating use case instance */
    const closeSessionUseCase = new CloseSessionUseCase({
      sessionRepository: mockSessionRepository,
    });

    // Action
    const session = await closeSessionUseCase.execute(sessionId);

    // Assert
    expect(session).toEqual(expectedSession);
    expect(mockSessionRepository.verifySessionExists).toBeCalledWith(sessionId);
    expect(mockSessionRepository.closeSession).toBeCalledWith(sessionId);
  });

  it("should throw error when sessionId is invalid", async () => {
    // Arrange
    const invalidSessionId = "invalid";

    /** creating dependency of use case */
    const mockSessionRepository = new SessionRepository();

    /** creating use case instance */
    const closeSessionUseCase = new CloseSessionUseCase({
      sessionRepository: mockSessionRepository,
    });

    // Action & Assert
    await expect(
      closeSessionUseCase.execute(invalidSessionId)
    ).rejects.toThrowError("CLOSE_SESSION.INVALID_SESSION_ID");
  });
});
