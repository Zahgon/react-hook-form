import type { ValidationModeFlags } from '../types';

export default (
  isBlurEvent: boolean,
  isTouched: boolean,
  isSubmitted: boolean,
  reValidateMode: Pick<ValidationModeFlags, 'isOnBlur' | 'isOnChange'>,
  mode: Partial<ValidationModeFlags>,
) => {
    throw new Error("STUB");
};
