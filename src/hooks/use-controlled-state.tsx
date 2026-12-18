import * as React from 'react';

interface CommonControlledStateProps<T> {
  value?: T;
  defaultValue?: T;
}

// Controlled/uncontrolled state without syncing effects: the prop wins when present.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useControlledState<T, Rest extends any[] = []>(
  props: CommonControlledStateProps<T> & {
    onChange?: (value: T, ...args: Rest) => void;
  },
): readonly [T, (next: T, ...args: Rest) => void] {
  const { value, defaultValue, onChange } = props;

  const [internalState, setInternalState] = React.useState<T>(
    value !== undefined ? value : (defaultValue as T),
  );

  const controlled = value !== undefined;
  const state = (controlled ? value : internalState) as T;

  const setState = React.useCallback(
    (next: T, ...args: Rest) => {
      if (!controlled) setInternalState(next);
      onChange?.(next, ...args);
    },
    [controlled, onChange],
  );

  return [state, setState] as const;
}
