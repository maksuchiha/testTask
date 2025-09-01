import { ChangeEvent, FC, FormEvent, memo, useCallback, useState } from 'react';
import s from './AddInput.module.scss';

type AddInputPropsType = {
	placeholder: string;
	addItem: (value: string) => void;
};

export const AddInput: FC<AddInputPropsType> = memo(({ placeholder, addItem }) => {
	const [value, setValue] = useState('');
	const [error, setError] = useState(false);

	const onChangeValueHandler = useCallback(
		(e: ChangeEvent<HTMLInputElement>) => {
			if (error) setError(false);
			setValue(e.currentTarget.value);
		},
		[error],
	);

	const onSubmitHandler = useCallback(
		(e: FormEvent<HTMLFormElement>) => {
			e.preventDefault();
			if (value.trim().length > 0) {
				addItem(value.trim());
				setValue('');
			} else {
				setError(true);
			}
		},
		[value, addItem],
	);

	return (
		<form className={s.AddInput} onSubmit={onSubmitHandler}>
			<input value={value} placeholder={placeholder} onChange={onChangeValueHandler} type="text" />
			{error && <div className={s.AddInput__error}>Введите корректное название</div>}
		</form>
	);
});
