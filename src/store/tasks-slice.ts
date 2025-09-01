import { createAppSlice } from '@utils/thunks';
import { v1 } from 'uuid';

export type TasksType = {
	id: string;
	name: string;
	checked: boolean;
};

const initialState: TasksType[] = [];

export const tasksSlice = createAppSlice({
	name: 'tasks',
	initialState,
	reducers: (create) => ({
		addTaskAC: create.reducer<{ newTaskName: string }>((state, action) => {
			const newTask: TasksType = {
				id: v1(),
				name: action.payload.newTaskName,
				checked: false,
			};

			state.push(newTask);
		}),
		changeTaskStatusAC: create.reducer<{ taskId: string; newStatus: boolean }>((state, action) => {
			const task = state.find((t) => t.id === action.payload.taskId);
			if (task) {
				task.checked = action.payload.newStatus;
			}
		}),
		removeTaskAC: create.reducer<{ taskId: string }>((state, action) => {
			return state.filter((t) => t.id !== action.payload.taskId);
		}),
		removeCompletedTasksAC: create.reducer((state) => {
			return state.filter((t) => !t.checked);
		}),
	}),
	selectors: {
		tasks: (state) => state,
	},
});

export const { addTaskAC, changeTaskStatusAC, removeTaskAC, removeCompletedTasksAC } = tasksSlice.actions;
