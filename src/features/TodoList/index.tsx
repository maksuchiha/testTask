import s from './TodoList.module.scss';
import { AddInput } from '@components/ui/AddInput';
import { useAppDispatch, useAppSelector } from '@store/store';
import { addTaskAC, removeCompletedTasksAC } from '@store/tasks-slice';
import { TasksList } from '@features/TodoList/modules/TasksList';
import { ControlPanel } from '@features/TodoList/modules/ControlPanel';
import { changeFilterAC, TodoFilterType } from '@store/todo-slice';
import { useCallback } from 'react';
import { selectActiveCount, selectFilter, selectFilteredTasks } from '@store/selectors';

export const TodoList = () => {
	const tasks = useAppSelector(selectFilteredTasks);
	const filter = useAppSelector(selectFilter);
	const dispatch = useAppDispatch();

	const leftTasksCount = useAppSelector(selectActiveCount);

	const addTask = useCallback(
		(taskName: string) => {
			dispatch(addTaskAC({ newTaskName: taskName }));
		},
		[dispatch],
	);

	const changeFilter = useCallback(
		(filterValue: TodoFilterType) => {
			dispatch(changeFilterAC({ newFilterValue: filterValue }));
		},
		[dispatch],
	);

	const clearCompleted = useCallback(() => {
		dispatch(removeCompletedTasksAC());
	}, [dispatch]);

	return (
		<div className={s.todoList}>
			<h1 className={s.todoList__title}>todolist</h1>
			<AddInput placeholder={'Введите название таски'} addItem={addTask} />
			<TasksList tasks={tasks} />
			<ControlPanel
				filterValue={filter}
				clearCompleted={clearCompleted}
				changeFilter={changeFilter}
				tasksCount={leftTasksCount}
			/>
		</div>
	);
};
