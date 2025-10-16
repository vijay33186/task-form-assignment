import {ADD_TASK_REQUEST,ADD_TASK_SUCCESS,ADD_TASK_FAILURE} from "./Action";

const initialState = {
  loading: false,
  tasks: [],
  error: null,
};

const taskReducer = (state = initialState, action) => {

  console.log([...state.tasks, action.payload],"action")
  switch (action.type) {
    case ADD_TASK_REQUEST:
      return { ...state, loading: true };

    case ADD_TASK_SUCCESS:
      return {
        ...state,
        loading: false,
        tasks: Array.isArray(action.payload)
          ? action.payload // when setting mock data array
          : [...state.tasks, action.payload], // when adding single task
      };

    case ADD_TASK_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default taskReducer;
