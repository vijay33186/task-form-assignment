import { takeLatest, call, put } from "redux-saga/effects";
import { ADD_TASK_REQUEST, addTaskSuccess, addTaskFailure } from "./Action";
import { createTask } from "../Api/tasksApi";

function* addTaskSaga(action) {
  try {
    if (Array.isArray(action.payload)) {
      // handle mock data directly
      yield put(addTaskSuccess(action.payload));
    } else {
      const task = yield call(createTask, action.payload);
      yield put(addTaskSuccess(task));
    }
  } catch (error) {
    yield put(addTaskFailure(error.message));
  }
}


export default function* rootSaga() {
  yield takeLatest(ADD_TASK_REQUEST, addTaskSaga);
}
