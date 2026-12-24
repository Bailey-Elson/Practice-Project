'use client';

import { useState, useTransition } from 'react';
import { updateClassificationAction } from './../../lib/actions';

export default function BooleanCell({
  level,
  lesson,
  cadet_id,
  column,
  value,
}: {
  level: string;
  lesson: string;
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
        const updatedValue = await updateClassificationAction(
          level,
          lesson,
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