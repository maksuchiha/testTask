import { FC, memo, useCallback } from 'react';
import s from './TaskItem.module.scss';
import { Checkbox } from '@components/ui/Checkbox';

type TaskItemPropsType = {
	id: string;
	name: string;
	checked: boolean;
	taskChange: (newStatus: boolean, id: string) => void;
	taskRemove: (id: string) => void;
};

export const TaskItem: FC<TaskItemPropsType> = memo(({ id, name, checked, taskChange, taskRemove }) => {
	const taskChangeHandler = useCallback(
		(status: boolean) => {
			taskChange(status, id);
		},
		[taskChange, id],
	);

	const taskRemoveHandler = useCallback(() => {
		taskRemove(id);
	}, [taskRemove, id]);

	return (
		<li key={id} className={s.TasksItem}>
			<label className={s.TasksItem__info}>
				<Checkbox checked={checked} onChange={(status) => taskChangeHandler(status)} />
				<span className={s.TasksItem__name}>{name}</span>
			</label>
			<button className={s.TasksItem__remove} onClick={taskRemoveHandler}>
				x
			</button>
		</li>
	);
});
