import { FC, memo, useCallback } from 'react';
import s from './ControlPanel.module.scss';
import { Button } from '@components/ui/Button';
import { TodoFilterType } from '@store/todo-slice';

type ControlPanelPropsType = {
	tasksCount: number;
	filterValue: TodoFilterType;
	changeFilter: (filterValue: TodoFilterType) => void;
	clearCompleted: () => void;
};

export const ControlPanel: FC<ControlPanelPropsType> = memo(
	({ tasksCount, filterValue, changeFilter, clearCompleted }) => {
		const setAll = useCallback(() => changeFilter('all'), [changeFilter]);
		const setActive = useCallback(() => changeFilter('active'), [changeFilter]);
		const setCompleted = useCallback(() => changeFilter('completed'), [changeFilter]);

		const clearCompletedTaskHandler = useCallback(() => {
			clearCompleted();
		}, [clearCompleted]);

		return (
			<div className={s.ControlPanel}>
				<div className={s.ControlPanel__counter}>{tasksCount} items left</div>
				<div className={s.ControlPanel__buttons}>
					<Button title={'all'} onClick={setAll} active={filterValue === 'all'} />
					<Button title={'active'} onClick={setActive} active={filterValue === 'active'} />
					<Button title={'completed'} onClick={setCompleted} active={filterValue === 'completed'} />
				</div>
				<button className={s.ControlPanel__clear} onClick={clearCompletedTaskHandler}>
					Clear completed
				</button>
			</div>
		);
	},
);
