import { useCounterStore } from "../counterStore";

const Display = () => {
  const count = useCounterStore((state) => state.count);

  return (
    <div>
      <span> {count}</span>
    </div>
  );
};

export default Display;
