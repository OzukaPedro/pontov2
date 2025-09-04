'use client';

import { Card, CardFooter } from '@/components/ui/card';
import { useEffect, useState } from 'react';

export default function TimerCard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="border-gray-200 shadow-md shadow-gray-100">
      <p>{time.toLocaleTimeString()}</p>

      <CardFooter></CardFooter>
    </Card>
  );
}
