import { z } from 'zod';

import type { FieldError, FieldValues, Resolver } from '../types';
import { useForm } from '../useForm';

import type { Equal, Expect } from './__fixtures__';

/** {@link UseFormHandleSubmit} */ {
  /** it should infer the correct defaultValues from useForm */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { handleSubmit } = useForm({
      defaultValues: {
        test: '',
        test1: 2,
      },
    });

    handleSubmit((data) => {
        throw new Error("STUB");
    });
  }

  /** it should infer the correct defaultValues from useForm generic */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { handleSubmit } = useForm<{
      test: string;
      test1: number;
    }>();

    handleSubmit((data) => {
        throw new Error("STUB");
    });
  }
}

/** it should infer the correct TTransformedValues from useForm resolver */ {
  /* eslint-disable react-hooks/rules-of-hooks */
  const { handleSubmit } = useForm({
    resolver: mockZodResolver(
      z.object({
        test: z.string(),
        test1: z.number(),
      }),
    ),
  });

  handleSubmit((data) => {
      throw new Error("STUB");
  });
}

const schema = z.object({
  id: z.number(),
});

/** it should correctly infer the output type from a schema */ {
  /* eslint-disable react-hooks/rules-of-hooks */
  const form = useForm({
    resolver: mockZodResolver(schema),
  });

  const watchedId = form.watch('id');
  type _t1 = Expect<Equal<typeof watchedId, number>>;

  form.handleSubmit((data) => {
      throw new Error("STUB");
  });
}

/** it should correctly infer the output type from a zod schema with a transform */ {
  /* eslint-disable react-hooks/rules-of-hooks */
  const form = useForm({
    resolver: mockZodResolver(
      z.object({ id: z.number().transform((val) => { throw new Error("STUB"); }) }),
    ),
  });

  form.handleSubmit((data) => {
      throw new Error("STUB");
  });
}

/** it should infer the correct TTransformedValues from useForm generic */ {
  /* eslint-disable react-hooks/rules-of-hooks */
  const { handleSubmit } = useForm<
    { test: string },
    unknown,
    { test: string } | { test1: number }
  >();

  handleSubmit((data) => {
      throw new Error("STUB");
  });
}

/** {@link UseFormGetFieldState} */ {
  /** it should return associated field state */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { getFieldState } = useForm({
      defaultValues: {
        test: '',
      },
    });

    const state = getFieldState('test');
    type _t = Expect<
      Equal<
        typeof state,
        {
          invalid: boolean;
          isDirty: boolean;
          isTouched: boolean;
          isValidating: boolean;
          error?: FieldError;
        }
      >
    >;
  }

  /** it should return associated field state when formState is supplied */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { getFieldState, formState } = useForm({
      defaultValues: {
        test: '',
      },
    });

    const state = getFieldState('test', formState);
    type _t = Expect<
      Equal<
        typeof state,
        {
          invalid: boolean;
          isDirty: boolean;
          isTouched: boolean;
          isValidating: boolean;
          error?: FieldError;
        }
      >
    >;
  }
}

/** {@link UseFormSubscribe} */ {
  /** it should allow subscribing to submit state fields */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { subscribe } = useForm<{
      test: string;
    }>();

    subscribe({
      formState: {
        isSubmitted: true,
        submitCount: true,
      },
      callback: (state) => {
          throw new Error("STUB");
      },
    });
  }
}

export function mockZodResolver<Input extends FieldValues, Context, Output>(
  schema: z.ZodSchema<Output, any, Input>,
  schemaOptions?: Partial<z.ParseParams>,
  resolverOptions?: {
    mode?: 'async' | 'sync';
    raw?: false;
  },
): Resolver<Input, Context, Output>;
// passing `resolverOptions.raw: true` you get back the input type
export function mockZodResolver<Input extends FieldValues, Context, Output>(
  schema: z.ZodSchema<Output, any, Input>,
  schemaOptions: Partial<z.ParseParams> | undefined,
  resolverOptions: {
    mode?: 'async' | 'sync';
    raw: true;
  },
): Resolver<Input, Context, Input>;

export function mockZodResolver<
  Input extends FieldValues,
  Context,
  Output,
>(): Resolver<Input, Context, Output | Input> {
    throw new Error("STUB");
}
