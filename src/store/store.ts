import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { todoListSlice } from '@store/todo-slice';
import { tasksSlice } from '@store/tasks-slice';
import { loadState, saveState } from '@utils/storage';

const reducer = {
	[todoListSlice.name]: todoListSlice.reducer,
	[tasksSlice.name]: tasksSlice.reducer,
} as const;

const PERSIST_KEY = 'appState:v1';

const preloadedState = loadState(PERSIST_KEY) ?? undefined;

export const store = configureStore({
	reducer,
	preloadedState,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const selectPersisted = (state: RootState) =>
	({
		[todoListSlice.name]: {
			id: state[todoListSlice.name].id,
			filter: state[todoListSlice.name].filter,
		},
		[tasksSlice.name]: state[tasksSlice.name],
	}) satisfies Partial<RootState>;

store.subscribe(() => {
	saveState(PERSIST_KEY, selectPersisted(store.getState()));
});

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
