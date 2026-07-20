// types/__tests__/formState.tsd.ts
import { FormStateSubscribe } from '../formStateSubscribe';
import type { FieldValues } from '../types';
import { type UseFormStateReturn } from '../types';
import { useForm } from '../useForm';

import type { Equal, Expect } from './__fixtures__';

/** {@link FormState} */ {
  type FormType = {
    foo: string;
    bar: string;
    baz: { qux: string };
    quux: number;
    fie: null;
    foe: { qux: number[] };
    items: { myField: string; myOtherField: string }[];
  };

  /** it should type the render function parameter as UseFormStateReturn<TFieldValues> */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormType>();

    void FormStateSubscribe({
      control,
      render: (state) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should accept a single subscribed name and keep the return type */ {
    const { control } = useForm<FormType>();

    void FormStateSubscribe({
      control,
      name: 'baz.qux',
      render: (state) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should accept multiple subscribed names and keep the return type */ {
    const { control } = useForm<FormType>();

    void FormStateSubscribe({
      control,
      name: ['foo', 'bar', 'baz.qux'] as const,
      render: (state) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should allow using context (no control prop) and still infer types when provided upstream */ {
    // This block is purely type-level: we just assert render param type remains UseFormStateReturn<any>
    // when control isn't passed directly. Actual inference comes from provider at runtime.
    void FormStateSubscribe({
      // no control
      render: (state) => {
            throw new Error("STUB");
        },
    });
  }
}
