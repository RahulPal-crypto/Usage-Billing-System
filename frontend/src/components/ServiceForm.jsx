import { useState } from 'react';

export default function ServiceForm({ resources, onAddService }) {
    const [resourceId, setResourceId] = useState('');
    const [name, setName] = useState('');
    const [firstHourRate, setFirstHourRate] = useState(30);
    const [additionalHourRate, setAdditionalHourRate] = useState(10);

    async function handleSubmit(e) {
        e.preventDefault();
        const ok = await onAddService(resourceId, {
            name,
            firstHourRate: Number(firstHourRate),
            additionalHourRate: Number(additionalHourRate),
        });
        if (ok) {
            setName('');
        }
    }

    return (
        <section className="card">
            <h2>3. Add Service (INR ₹)</h2>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label className="field-label">Resource</label>
                    <select value={resourceId} onChange={(e) => setResourceId(e.target.value)} required>
                        <option value="">Select Resource</option>
                        {resources.map((r) => (
                            <option key={r._id} value={r._id}>
                                {r.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="field">
                    <label className="field-label">Service Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Hourly Usage"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="field">
                    <label className="field-label">First Hour Cost (₹)</label>
                    <input
                        type="number"
                        min="0"
                        placeholder="e.g. 30"
                        value={firstHourRate}
                        onChange={(e) => setFirstHourRate(e.target.value)}
                        required
                    />
                </div>
                <div className="field">
                    <label className="field-label">Additional Hour Cost (₹)</label>
                    <input
                        type="number"
                        min="0"
                        placeholder="e.g. 10"
                        value={additionalHourRate}
                        onChange={(e) => setAdditionalHourRate(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Add Service</button>
            </form>
        </section>
    );
}
