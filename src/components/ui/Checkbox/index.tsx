import { ChangeEvent, FC, memo } from 'react';
import s from './Checkbox.module.scss';

type CheckboxPropsType = {
	checked: boolean;
	onChange: (status: boolean) => void;
};

export const Checkbox: FC<CheckboxPropsType> = memo(({ checked, onChange }) => {
	const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
		onChange(e.currentTarget.checked);
	};

	return (
		<label className={s.Checkbox}>
			<input type={'checkbox'} checked={checked} onChange={onChangeHandler} />
			<span className={s.Checkbox__item}></span>
		</label>
	);
});
