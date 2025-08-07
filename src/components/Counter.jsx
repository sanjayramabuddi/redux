import { useSelector, useDispatch } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "../redux/slices/counter/index";
import { useState } from "react";

export function Counter() {
  const [inpVal, setInpVal] = useState(5);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        <button
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <span>Count is {count}</span>
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
        <input
          type="number"
          value={inpVal}
          onChange={(e) => setInpVal(Number(e.target.value))}
        />
        <button
          aria-label="Custom Add"
          onClick={() => dispatch(incrementByAmount(inpVal))}
        >
          Custom Add
        </button>
      </div>
    </div>
  );
}
