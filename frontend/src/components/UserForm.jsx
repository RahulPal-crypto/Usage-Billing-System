import { useState } from 'react';

export default function UserForm({ onCreate }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        const ok = await onCreate({ name, email, phone });
        if (ok) {
            setName('');
            setEmail('');
            setPhone('');
        }
    }

    return (
        <section className="card">
            <h2>1. Add User</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Phone (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <button type="submit">Create User</button>
            </form>
        </section>
    );
}
