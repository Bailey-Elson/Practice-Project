'use client';

import { useState, useTransition } from 'react';
import { updateNewIntakeAction } from '../../lib/actions';

export default function BooleanCell({
  cadet_id,
  column,
  value,
}: {
  cadet_id: number;
  column: string;
  value: boolean | null;
}) {
  const [isChecked, setIsChecked] = useState(value ?? false);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    const newValue = !isChecked;

    startTransition(async () => {
      try {
        const updatedValue = await updateNewIntakeAction(
          cadet_id,
          column,
          newValue,
        );

        setIsChecked(updatedValue);
      } catch (error) {
        console.error('Database update failed:', error);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
    >
      {isChecked ? 'Yes' : 'No'}
    </button>
  );
}