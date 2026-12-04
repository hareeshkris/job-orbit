import { useCounterStore } from "./counterStore";

const initialCount = useCounterStore.getState().count;
console.log("Initial Count:", initialCount);


useCounterStore.getState().increase()
console.log("After Increase:", useCounterStore.getState().count);


useCounterStore.getState().increase();
console.log("After Increase:", useCounterStore.getState().count);


useCounterStore.getState().decrease()
console.log("After Decrease:", useCounterStore.getState().count);
