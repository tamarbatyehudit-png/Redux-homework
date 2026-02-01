import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterslice";

const Counter = () => {
  const dispatch = useDispatch();
 
  const count = useSelector((state: any) => state.counter);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>The Count is {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
};

export default Counter;