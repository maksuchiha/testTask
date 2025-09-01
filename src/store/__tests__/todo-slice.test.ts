import { changeFilterAC, todoListSlice, TodoListType } from '@store/todo-slice';

describe('todoListSlice', () => {
	let initialState: TodoListType;

	beforeEach(() => {
		initialState = {
			id: 'test-id',
			filter: 'all',
			tasks: [],
		};
	});

	it('должен вернуть initial state, если action неизвестен', () => {
		const newState = todoListSlice.reducer(undefined, { type: 'unknown' });
		expect(newState.filter).toBe('all');
		expect(newState.id).toBeDefined();
	});

	it('должен менять фильтр при changeFilterAC', () => {
		const action = changeFilterAC({ newFilterValue: 'completed' });
		const newState = todoListSlice.reducer(initialState, action);
		expect(newState.filter).toBe('completed');
	});
});
