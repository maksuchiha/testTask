import { useAppDispatch } from '@store/store';
import { changeTaskStatusAC, removeTaskAC, TasksType } from '@store/tasks-slice';
import { FC, memo, useCallback } from 'react';
import { TaskItem } from '@features/TodoList/modules/TasksList/modules/TaskItem';

type TasksListPropsType = {
	tasks: TasksType[];
};

export const TasksList: FC<TasksListPropsType> = memo(({ tasks }) => {
	const dispatch = useAppDispatch();

	const taskOnChangeHandler = useCallback(
		(newStatus: boolean, taskId: string) => {
			dispatch(changeTaskStatusAC({ newStatus, taskId }));
		},
		[dispatch],
	);

	const taskRemoveHandler = useCallback(
		(taskId: string) => {
			dispatch(removeTaskAC({ taskId }));
		},
		[dispatch],
	);

	const getTasks = tasks.map((t) => (
		<TaskItem
			key={t.id}
			id={t.id}
			name={t.name}
			checked={t.checked}
			taskChange={taskOnChangeHandler}
			taskRemove={taskRemoveHandler}
		/>
	));

	return <ul>{getTasks.length > 0 ? getTasks : <li>Тасок нет</li>}</ul>;
});
