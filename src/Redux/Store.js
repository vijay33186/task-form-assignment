import { createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import { composeWithDevTools } from "@redux-devtools/extension"; // ✅ new import
import reducer from "./Reducer";
import rootSaga from "./Saga";

// Create saga middleware
const sagaMiddleware = createSagaMiddleware();

console.log("hello")
// Add saga middleware to store
const store = createStore(reducer,composeWithDevTools(applyMiddleware(sagaMiddleware)));


sagaMiddleware.run(rootSaga);

export default store;
