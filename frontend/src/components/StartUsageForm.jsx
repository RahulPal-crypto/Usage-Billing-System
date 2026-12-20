import { useState } from 'react';

export default function StartUsageForm({ users, resources, onStart }) {
    const [userId, setUserId] = useState('');
    const [resourceId, setResourceId] = useState('');
    const [serviceId, setServiceId] = useState('');

    const selectedResource = resources.find((r) => r._id === resourceId);

    async function handleSubmit(e) {
        e.preventDefault();
        const ok = await onStart({ userId, resourceId, serviceId });
        if (ok) {
            setUserId('');
        }
    }

    return (
        <section className="card">
            <h2>4. Start Usage</h2>
            <form onSubmit={handleSubmit}>
                <select value={userId} onChange={(e) => setUserId(e.target.value)} required>
                    <option value="">Select User</option>
                    {users.map((u) => (
                        <option key={u._id} value={u._id}>
                            {u.name} ({u.email})
                        </option>
                    ))}
                </select>
                <select
                    value={resourceId}
                    onChange={(e) => {
                        setResourceId(e.target.value);
                        setServiceId('');
                    }}
                    required
                >
                    <option value="">Select Resource</option>
                    {resources.map((r) => (
                        <option key={r._id} value={r._id}>
                            {r.name} ({r.activeCount}/{r.capacity} used)
                        </option>
                    ))}
                </select>
                <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} required>
                    <option value="">Select Service</option>
                    {(selectedResource?.services || []).map((s) => (
                        <option key={s._id} value={s._id}>
                            {s.name} (₹{s.firstHourRate} + ₹{s.additionalHourRate}/hr)
                        </option>
                    ))}
                </select>
                <button type="submit">Start Usage</button>
            </form>
        </section>
    );
}
