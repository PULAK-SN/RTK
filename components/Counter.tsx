"use client";
import {
  decrement,
  increment,
  incrementAsync,
  incrementByValue,
} from "@/state/counter/counterSlice";
import { AppDispatch, RootState } from "@/state/store";
import { useDispatch, useSelector } from "react-redux";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  return (
    <>
      <p className="mt-[50px]">Counter</p>
      <p className="mt-[50px] text-4xl fornt-bold">{count}</p>

      <div className="flex items-center justify-center gap-4 mt-10">
        <button
          className="cursor-pointer bg-green-200 rounded-md p-2"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <button
          className="cursor-pointer bg-green-200 rounded-md p-2"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
        <button
          className="cursor-pointer bg-green-200 rounded-md p-2"
          onClick={() => dispatch(incrementByValue(10))}
        >
          Increment By 10
        </button>
        <button
          className="cursor-pointer bg-green-200 rounded-md p-2"
          onClick={() => dispatch(incrementAsync(10))}
        >
          Async Value
        </button>
      </div>
    </>
  );
};

export default Counter;
