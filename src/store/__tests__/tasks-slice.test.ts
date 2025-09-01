import { describe, it, expect, beforeEach } from 'vitest';
import {
	addTaskAC,
	changeTaskStatusAC,
	removeCompletedTasksAC,
	removeTaskAC,
	tasksSlice,
	TasksType,
} from '@store/tasks-slice';

describe('tasksSlice', () => {
	let initial: TasksType[];

	beforeEach(() => {
		initial = [
			{ id: '1', name: 'A', checked: false },
			{ id: '2', name: 'B', checked: true },
			{ id: '3', name: 'C', checked: false },
		];
	});

	it('возвращает initial state при неизвестном экшене', () => {
		const state = tasksSlice.reducer(undefined, { type: 'unknown' });
		expect(Array.isArray(state)).toBe(true);
		expect(state).toEqual([]);
	});

	it('addTaskAC — добавляет новую задачу с именем и checked=false', () => {
		const action = addTaskAC({ newTaskName: 'New task' });
		const state = tasksSlice.reducer([], action);

		expect(state).toHaveLength(1);
		expect(state[0].name).toBe('New task');
		expect(state[0].checked).toBe(false);
		expect(typeof state[0].id).toBe('string');
		expect(state[0].id.length).toBeGreaterThan(0);
	});

	it('removeTaskAC — удаляет задачу по id', () => {
		const action = removeTaskAC({ taskId: '2' });
		const state = tasksSlice.reducer(initial, action);

		expect(state).toHaveLength(2);
		expect(state.find((t) => t.id === '2')).toBeUndefined();
		expect(state.map((t) => t.id)).toEqual(['1', '3']);
	});

	it('removeCompletedTasksAC — удаляет все выполненные задачи', () => {
		const state = tasksSlice.reducer(initial, removeCompletedTasksAC());

		expect(state).toHaveLength(2);
		expect(state.every((t) => !t.checked)).toBe(true);
		expect(state.map((t) => t.id)).toEqual(['1', '3']);
	});

	it('changeTaskStatusAC — меняет статус задачи по id', () => {
		const action = changeTaskStatusAC({ taskId: '1', newStatus: true });
		const state = tasksSlice.reducer(initial, action);

		const updated = state.find((t) => t.id === '1')!;
		expect(updated.checked).toBe(true);

		const untouched = state.find((t) => t.id === '3')!;
		expect(untouched.checked).toBe(false);
	});
});
