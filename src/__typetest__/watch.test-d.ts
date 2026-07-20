import { useForm } from '../useForm';
import { Watch } from '../watch';

import type { Equal, Expect } from './__fixtures__';

type FormData = {
  foo: string;
  bar: string;
  baz: {
    qux: string;
  };
  quux: number;
  fie: null;
  foe: { qux: number[] };
};

/** {@link Watch} */ {
  /** it should have correct types for render function parameter when names is passed as array */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      names: ['foo', 'fie', 'quux', 'baz', 'baz.qux'],
      render: (values) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should have correct types for render function parameter when names is passed as string */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      names: 'baz.qux',
      render: (value) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should have correct types for render function parameter when names omitted */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      render: (value) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should have correct types for render function parameter when compute is used */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      names: 'baz.qux',
      compute: (val) => { throw new Error("STUB"); },
      render: (value) => {
          throw new Error("STUB");
      },
    });
  }

  /** it should have correct types for compute function parameter when names is passed as string */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      names: 'baz.qux',
      compute: (val) => {
          throw new Error("STUB");
      },
      render: () => { throw new Error("STUB"); },
    });
  }

  /** it should have correct types for compute function parameter when names is passed as array */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      names: ['baz.qux', 'fie', 'quux'],
      compute: (val) => {
          throw new Error("STUB");
      },
      render: () => { throw new Error("STUB"); },
    });
  }

  /** it should have correct types for compute function parameter when name is omitted */ {
    /* eslint-disable react-hooks/rules-of-hooks */
    const { control } = useForm<FormData>();

    void Watch({
      control,
      compute: (val) => {
          throw new Error("STUB");
      },
      render: () => { throw new Error("STUB"); },
    });
  }
}
