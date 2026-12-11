import { useCallback, useEffect, useState } from 'react';

function createShuffledOrder(length, avoidFirst) {
  const order = Array.from({ length }, (_, index) => index);

  for (let index = order.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
  }

  if (order.length > 1 && order[0] === avoidFirst) {
    [order[0], order[1]] = [order[1], order[0]];
  }

  return order;
}

export default function useShuffledCarousel(itemCount, intervalMs) {
  const [carousel, setCarousel] = useState(() => ({
    order: createShuffledOrder(itemCount),
    position: 0,
  }));

  const showNext = useCallback(() => {
    setCarousel(({ order, position }) => {
      if (position + 1 < order.length) {
        return { order, position: position + 1 };
      }

      return {
        order: createShuffledOrder(itemCount, order[position]),
        position: 0,
      };
    });
  }, [itemCount]);

  const showPrevious = useCallback(() => {
    setCarousel(({ order, position }) => ({
      order,
      position: (position - 1 + order.length) % order.length,
    }));
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(showNext, intervalMs);
    return () => window.clearInterval(intervalId);
  }, [intervalMs, showNext]);

  return {
    currentIndex: carousel.order[carousel.position],
    showPrevious,
    showNext,
  };
}
