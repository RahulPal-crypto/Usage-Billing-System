import { useEffect, useState } from 'react';
import {
    addService,
    createResource,
    createUser,
    deleteResource,
    getActiveSessions,
    getBills,
    getResources,
    getUsers,
    startUsage,
    stopUsage,
} from './api/api';
import StatsBar from './components/StatsBar';
import UserForm from './components/UserForm';
import ResourceForm from './components/ResourceForm';
import ServiceForm from './components/ServiceForm';
import StartUsageForm from './components/StartUsageForm';
import ResourceTable from './components/ResourceTable';
import ActiveSessionsTable from './components/ActiveSessionsTable';
import BillsTable from './components/BillsTable';
import BillModal from './components/BillModal';

export default function App() {
    const [users, setUsers] = useState([]);
    const [resources, setResources] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [bills, setBills] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [latestBill, setLatestBill] = useState(null);

    async function loadAll() {
        try {
            const [userData, resData, sessData, billData] = await Promise.all([
                getUsers(),
                getResources(),
                getActiveSessions(),
                getBills(),
            ]);
            setUsers(userData.users || []);
            setResources(resData.resources || []);
            setSessions(sessData.sessions || []);
            setBills(billData.bills || []);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadAll();
    }, []);

    function showSuccess(text) {
        setError('');
        setMessage(text);
    }

    function showError(err) {
        setMessage('');
        setError(err.message);
    }

    async function handleCreateUser(data) {
        try {
            await createUser(data);
            showSuccess('User created successfully');
            loadAll();
            return true;
        } catch (err) {
            showError(err);
            return false;
        }
    }

    async function handleCreateResource(data) {
        try {
            await createResource(data);
            showSuccess('Resource created successfully');
            loadAll();
            return true;
        } catch (err) {
            showError(err);
            return false;
        }
    }

    async function handleDeleteResource(resourceId) {
        try {
            await deleteResource(resourceId);
            showSuccess('Resource deleted');
            loadAll();
        } catch (err) {
            showError(err);
        }
    }

    async function handleAddService(resourceId, data) {
        try {
            await addService(resourceId, data);
            showSuccess('Service added to resource');
            loadAll();
            return true;
        } catch (err) {
            showError(err);
            return false;
        }
    }

    async function handleStartUsage(data) {
        try {
            await startUsage(data);
            showSuccess('Usage session started');
            loadAll();
            return true;
        } catch (err) {
            showError(err);
            return false;
        }
    }

    async function handleStopUsage(sessionId) {
        try {
            const res = await stopUsage(sessionId);
            setLatestBill(res.bill);
            showSuccess(`Usage stopped! Bill generated: ₹${res.bill.totalAmount}`);
            loadAll();
        } catch (err) {
            showError(err);
        }
    }

    return (
        <>
            <header className="navbar">
                <div className="navbar-inner">
                    <div>
                        <h1>Resource Usage &amp; Billing System</h1>
                        <p>Track shared facility capacity, active sessions, and hourly INR billing</p>
                    </div>
                    <span className="pill-currency">Currency: INR (₹)</span>
                </div>
            </header>

            <main className="container">
                {message && (
                    <div className="alert success">
                        <span>{message}</span>
                        <button className="alert-close" onClick={() => setMessage('')}>
                            ×
                        </button>
                    </div>
                )}
                {error && (
                    <div className="alert error">
                        <span>{error}</span>
                        <button className="alert-close" onClick={() => setError('')}>
                            ×
                        </button>
                    </div>
                )}

                <StatsBar resources={resources} sessions={sessions} bills={bills} />

                <div className="grid">
                    <UserForm onCreate={handleCreateUser} />
                    <ResourceForm onCreate={handleCreateResource} />
                    <ServiceForm resources={resources} onAddService={handleAddService} />
                    <StartUsageForm users={users} resources={resources} onStart={handleStartUsage} />
                </div>

                <ResourceTable resources={resources} onDelete={handleDeleteResource} />
                <ActiveSessionsTable sessions={sessions} onStop={handleStopUsage} />
                <BillsTable bills={bills} />
            </main>

            <BillModal bill={latestBill} onClose={() => setLatestBill(null)} />
        </>
    );
}
