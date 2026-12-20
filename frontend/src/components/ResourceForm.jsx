import { useState } from 'react';

export default function ResourceForm({ onCreate }) {
    const [name, setName] = useState('');
    const [type, setType] = useState('meeting_room');
    const [capacity, setCapacity] = useState(2);

    async function handleSubmit(e) {
        e.preventDefault();
        const ok = await onCreate({ name, type, capacity: Number(capacity) });
        if (ok) {
            setName('');
            setCapacity(2);
        }
    }

    return (
        <section className="card">
            <h2>2. Add Resource</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Resource name (e.g. Room A)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="meeting_room">Meeting Room</option>
                    <option value="gym_equipment">Gym Equipment</option>
                    <option value="workstation">Workstation</option>
                    <option value="parking">Parking</option>
                </select>
                <input
                    type="number"
                    min="1"
                    placeholder="Capacity"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    required
                />
                <button type="submit">Create Resource</button>
            </form>
        </section>
    );
}
