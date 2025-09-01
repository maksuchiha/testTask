import { createSelector } from '@reduxjs/toolkit';
import { tasksSlice } from '@store/tasks-slice';
import { todoListSlice } from '@store/todo-slice';

export const selectTasks = tasksSlice.selectors.tasks;
export const selectFilter = todoListSlice.selectors.filter;

export const selectFilteredTasks = createSelector([selectTasks, selectFilter], (tasks, filter) => {
	switch (filter) {
		case 'completed':
			return tasks.filter((t) => t.checked);
		case 'active':
			return tasks.filter((t) => !t.checked);
		default:
			return tasks;
	}
});

export const selectActiveCount = createSelector([selectTasks], (tasks) =>
	tasks.reduce((acc, t) => acc + (t.checked ? 0 : 1), 0),
);
