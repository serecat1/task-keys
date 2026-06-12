import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const sortedItems = [...items].sort((a, b) => {
        return props.sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    const handleSave = (id: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, name: editValue } : item,
            ),
        );
        setEditingId(null);
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return (
        <div>
            <ul>
                {sortedItems.map((item) => (
                    <li key={item.id}>
                        {editingId === item.id ? (
                            <input
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSave(item.id);
                                    } else if (e.key === 'Escape') {
                                        handleCancel();
                                    }
                                }}
                                autoFocus
                            />
                        ) : (
                            <span
                                onClick={() => {
                                    setEditingId(item.id);
                                    setEditValue(item.name);
                                }}
                                style={{ cursor: 'pointer' }}
                            >
                                {item.name}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
