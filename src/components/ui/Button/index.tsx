import { FC, memo } from 'react';
import s from './Button.module.scss';

type ButtonPropsType = {
	title: string;
	onClick: () => void;
	active?: boolean;
};

export const Button: FC<ButtonPropsType> = memo(({ title, active, onClick }) => {
	return (
		<button className={active ? `${s.button} ${s.button_active}` : `${s.button}`} onClick={onClick}>
			<span className={s.button__content}>{title}</span>
		</button>
	);
});
