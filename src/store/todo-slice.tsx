import { v1 } from 'uuid';
import { createAppSlice } from '@utils/thunks';
import { TasksType } from '@store/tasks-slice';

export type TodoFilterType = 'all' | 'active' | 'completed';
export type TodoListType = {
	id: string;
	filter: TodoFilterType;
	tasks: TasksType[];
};
type TodoListState = { id: string; filter: TodoFilterType };

const initialState: TodoListState = {
	id: v1(),
	filter: 'all',
};

export const todoListSlice = createAppSlice({
	name: 'todoList',
	initialState,
	reducers: (create) => ({
		changeFilterAC: create.reducer<{ newFilterValue: TodoFilterType }>((state, action) => {
			state.filter = action.payload.newFilterValue;
		}),
	}),
	selectors: {
		filter: (state) => state.filter,
	},
});

export const { changeFilterAC } = todoListSlice.actions;
