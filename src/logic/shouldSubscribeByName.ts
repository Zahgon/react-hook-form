import convertToArrayPayload from '../utils/convertToArrayPayload';

export default <T extends string | readonly string[] | undefined>(
  name?: T,
  signalName?: string,
  exact?: boolean,
) =>
  { throw new Error("STUB"); };
