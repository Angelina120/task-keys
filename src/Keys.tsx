import { useState, ChangeEvent, KeyboardEvent } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    // Состояние для хранения отредактированных имен (ключ - id элемента)
    const [editedNames, setEditedNames] = useState<Record<number, string>>({});
    // Состояние для хранения id элемента, который сейчас редактируется
    const [editingId, setEditingId] = useState<number | null>(null);
    // Состояние для временного значения в инпуте
    const [inputValue, setInputValue] = useState<string>('');

    // Сортируем данные
    const sortedData = [...initialData].sort((a, b) => {
        if (sorting === 'ASC') return a.id - b.id;
        return b.id - a.id;
    });

    const handleNameClick = (item: IItem) => {
        setEditingId(item.id);
        // Если имя уже редактировали ранее, берем его, иначе берем оригинальное
        setInputValue(editedNames[item.id] ?? item.name);
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            // Сохраняем изменения
            if (editingId !== null) {
                setEditedNames((prev) => ({
                    ...prev,
                    [editingId]: inputValue,
                }));
                setEditingId(null);
            }
        } else if (e.key === 'Escape') {
            // Отменяем изменения
            setEditingId(null);
        }
    };

    return (
        <div>
            {sortedData.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={inputValue}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            autoFocus // Чтобы курсор сразу встал в инпут
                        />
                    ) : (
                        <span
                            onClick={() => handleNameClick(item)}
                            style={{
                                cursor: 'pointer',
                                display: 'inline-block',
                                padding: '5px',
                            }}
                        >
                            {editedNames[item.id] ?? item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
