import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { PartyWithDetails, Guest } from '../types';
import { partyApi } from '../utils/partyApi';
import { guestApi } from '../utils/guestApi';
import { taskApi } from '../utils/taskApi';
import { budgetApi } from '../utils/budgetApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

export function PartyDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [party, setParty] = useState<PartyWithDetails | null>(null);
    const [loading, setLoading] = useState(true);

    // Guest form state
    const [showGuestForm, setShowGuestForm] = useState(false);
    const [guestForm, setGuestForm] = useState<{ name: string; phone: string; status: Guest['status'] }>({
        name: '',
        phone: '',
        status: 'invited'
    });

    // Task form state
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [taskTitle, setTaskTitle] = useState('');

    // Budget form state
    const [showBudgetForm, setShowBudgetForm] = useState(false);
    const [budgetForm, setBudgetForm] = useState({ category: '', amount: '' });

    useEffect(() => {
        if (id) loadParty();
    }, [id]);

    const loadParty = async () => {
        try {
            const data = await partyApi.getPartyById(id!);
            setParty(data);
        } catch (error) {
            console.error('Error loading party:', error);
            navigate('/dashboard');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteParty = async () => {
        if (!confirm('Are you sure you want to delete this party? This cannot be undone.')) return;

        try {
            await partyApi.deleteParty(id!);
            navigate('/dashboard');
        } catch (error) {
            console.error('Error deleting party:', error);
            alert('Failed to delete party');
        }
    };

    // Guest handlers
    const handleAddGuest = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newGuest = await guestApi.addGuest(id!, guestForm);
            setParty({ ...party!, guests: [...party!.guests, newGuest] });
            setGuestForm({ name: '', phone: '', status: 'invited' });
            setShowGuestForm(false);
        } catch (error) {
            console.error('Error adding guest:', error);
            alert('Failed to add guest');
        }
    };

    const handleUpdateGuestStatus = async (guestId: string, status: Guest['status']) => {
        try {
            await guestApi.updateGuestStatus(guestId, status);
            setParty({
                ...party!,
                guests: party!.guests.map((g) => (g.id === guestId ? { ...g, status } : g)),
            });
        } catch (error) {
            console.error('Error updating guest:', error);
        }
    };

    const handleDeleteGuest = async (guestId: string) => {
        try {
            await guestApi.deleteGuest(guestId);
            setParty({ ...party!, guests: party!.guests.filter((g) => g.id !== guestId) });
        } catch (error) {
            console.error('Error deleting guest:', error);
        }
    };

    // Task handlers
    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newTask = await taskApi.addTask(id!, { title: taskTitle });
            setParty({ ...party!, tasks: [...party!.tasks, newTask] });
            setTaskTitle('');
            setShowTaskForm(false);
        } catch (error) {
            console.error('Error adding task:', error);
            alert('Failed to add task');
        }
    };

    const handleToggleTask = async (taskId: string, completed: boolean) => {
        try {
            await taskApi.toggleTaskCompletion(taskId, completed);
            setParty({
                ...party!,
                tasks: party!.tasks.map((t) => (t.id === taskId ? { ...t, completed } : t)),
            });
        } catch (error) {
            console.error('Error toggling task:', error);
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        try {
            await taskApi.deleteTask(taskId);
            setParty({ ...party!, tasks: party!.tasks.filter((t) => t.id !== taskId) });
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    // Budget handlers
    const handleAddBudget = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newBudget = await budgetApi.addBudgetItem(id!, {
                category: budgetForm.category,
                amount: parseFloat(budgetForm.amount),
            });
            setParty({ ...party!, budgets: [...party!.budgets, newBudget] });
            setBudgetForm({ category: '', amount: '' });
            setShowBudgetForm(false);
        } catch (error) {
            console.error('Error adding budget:', error);
            alert('Failed to add budget item');
        }
    };

    const handleDeleteBudget = async (budgetId: string) => {
        try {
            await budgetApi.deleteBudgetItem(budgetId);
            setParty({ ...party!, budgets: party!.budgets.filter((b) => b.id !== budgetId) });
        } catch (error) {
            console.error('Error deleting budget:', error);
        }
    };

    // Utility functions
    const getDaysUntil = (dateString: string) => {
        const diff = new Date(dateString).getTime() - new Date().getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        if (days < 0) return { days: Math.abs(days), text: 'days ago', isPast: true };
        if (days === 0) return { days: 0, text: 'Today!', isPast: false };
        if (days === 1) return { days: 1, text: 'Tomorrow!', isPast: false };
        return { days, text: 'days to go', isPast: false };
    };

    const getTaskProgress = () => {
        if (party!.tasks.length === 0) return 0;
        const completed = party!.tasks.filter((t) => t.completed).length;
        return Math.round((completed / party!.tasks.length) * 100);
    };

    const getTotalBudget = () => {
        return party!.budgets.reduce((sum, b) => sum + Number(b.amount), 0);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading party...</p>
                </div>
            </div>
        );
    }

    if (!party) return null;

    const countdown = getDaysUntil(party.date);
    const taskProgress = getTaskProgress();
    const totalBudget = getTotalBudget();

    return (
        <div className="p-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link to="/dashboard" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
                        ← Back to Dashboard
                    </Link>
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">{party.title}</h1>
                            <div className="space-y-1 text-gray-600">
                                <div>📅 {formatDate(party.date)}</div>
                                <div>📍 {party.location}</div>
                            </div>
                        </div>
                        <Button variant="danger" onClick={handleDeleteParty}>
                            Delete Party
                        </Button>
                    </div>
                </div>

                {/* Countdown & Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card className="text-center">
                        <div className={`text-5xl font-bold ${countdown.isPast ? 'text-gray-400' : 'text-primary-600'}`}>
                            {countdown.days}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">{countdown.text}</div>
                    </Card>
                    <Card className="text-center">
                        <div className="text-3xl mb-1">👥</div>
                        <div className="text-2xl font-bold text-gray-800">{party.guests.length}</div>
                        <div className="text-sm text-gray-600">Guests</div>
                    </Card>
                    <Card className="text-center">
                        <div className="text-3xl mb-1">✓</div>
                        <div className="text-2xl font-bold text-gray-800">{taskProgress}%</div>
                        <div className="text-sm text-gray-600">Tasks Done</div>
                    </Card>
                    <Card className="text-center">
                        <div className="text-3xl mb-1">💰</div>
                        <div className="text-2xl font-bold text-gray-800">${totalBudget.toFixed(2)}</div>
                        <div className="text-sm text-gray-600">Total Budget</div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Guests Section */}
                    <Card title="Guests">
                        <Button
                            variant="secondary"
                            className="mb-4 w-full"
                            onClick={() => setShowGuestForm(!showGuestForm)}
                        >
                            {showGuestForm ? 'Cancel' : '+ Add Guest'}
                        </Button>

                        {showGuestForm && (
                            <form onSubmit={handleAddGuest} className="space-y-3 mb-4 p-4 bg-gray-50 rounded-lg">
                                <Input
                                    placeholder="Guest name"
                                    value={guestForm.name}
                                    onChange={(e) => setGuestForm({ ...guestForm, name: e.target.value })}
                                    required
                                />
                                <Input
                                    placeholder="Phone number"
                                    value={guestForm.phone}
                                    onChange={(e) => setGuestForm({ ...guestForm, phone: e.target.value })}
                                />
                                <select
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
                                    value={guestForm.status}
                                    onChange={(e) =>
                                        setGuestForm({ ...guestForm, status: e.target.value as Guest['status'] })
                                    }
                                >
                                    <option value="invited">Invited</option>
                                    <option value="accepted">Accepted</option>
                                    <option value="declined">Declined</option>
                                </select>
                                <Button type="submit" variant="primary" className="w-full">
                                    Add Guest
                                </Button>
                            </form>
                        )}

                        <div className="space-y-2 max-h-96 overflow-y-auto">
                            {party.guests.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No guests yet</p>
                            ) : (
                                party.guests.map((guest) => (
                                    <div key={guest.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-800">{guest.name}</div>
                                            {guest.phone && <div className="text-sm text-gray-600">{guest.phone}</div>}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <select
                                                className="px-3 py-1 border border-gray-300 rounded text-sm"
                                                value={guest.status}
                                                onChange={(e) =>
                                                    handleUpdateGuestStatus(guest.id, e.target.value as Guest['status'])
                                                }
                                            >
                                                <option value="invited">Invited</option>
                                                <option value="accepted">Accepted</option>
                                                <option value="declined">Declined</option>
                                            </select>
                                            <button
                                                onClick={() => handleDeleteGuest(guest.id)}
                                                className="text-red-600 hover:text-red-700 px-2"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>

                    {/* Tasks Section */}
                    <Card title="Tasks">
                        <Button
                            variant="secondary"
                            className="mb-4 w-full"
                            onClick={() => setShowTaskForm(!showTaskForm)}
                        >
                            {showTaskForm ? 'Cancel' : '+ Add Task'}
                        </Button>

                        {showTaskForm && (
                            <form onSubmit={handleAddTask} className="space-y-3 mb-4 p-4 bg-gray-50 rounded-lg">
                                <Input
                                    placeholder="Task title"
                                    value={taskTitle}
                                    onChange={(e) => setTaskTitle(e.target.value)}
                                    required
                                />
                                <Button type="submit" variant="primary" className="w-full">
                                    Add Task
                                </Button>
                            </form>
                        )}

                        {party.tasks.length > 0 && (
                            <div className="mb-4">
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>Progress</span>
                                    <span>{taskProgress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${taskProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2 max-h-96 overflow-y-auto">
                            {party.tasks.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No tasks yet</p>
                            ) : (
                                party.tasks.map((task) => (
                                    <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={(e) => handleToggleTask(task.id, e.target.checked)}
                                            className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                                        />
                                        <span
                                            className={`flex-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                                                }`}
                                        >
                                            {task.title}
                                        </span>
                                        <button
                                            onClick={() => handleDeleteTask(task.id)}
                                            className="text-red-600 hover:text-red-700 px-2"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>

                    {/* Budget Section */}
                    <Card title="Budget" className="lg:col-span-2">
                        <Button
                            variant="secondary"
                            className="mb-4 w-full md:w-auto"
                            onClick={() => setShowBudgetForm(!showBudgetForm)}
                        >
                            {showBudgetForm ? 'Cancel' : '+ Add Budget Item'}
                        </Button>

                        {showBudgetForm && (
                            <form onSubmit={handleAddBudget} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 p-4 bg-gray-50 rounded-lg">
                                <Input
                                    placeholder="Category (e.g., Food, Decor)"
                                    value={budgetForm.category}
                                    onChange={(e) => setBudgetForm({ ...budgetForm, category: e.target.value })}
                                    required
                                />
                                <Input
                                    type="number"
                                    step="0.01"
                                    placeholder="Amount"
                                    value={budgetForm.amount}
                                    onChange={(e) => setBudgetForm({ ...budgetForm, amount: e.target.value })}
                                    required
                                />
                                <Button type="submit" variant="primary" className="w-full">
                                    Add Item
                                </Button>
                            </form>
                        )}

                        <div className="space-y-2 max-h-96 overflow-y-auto">
                            {party.budgets.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No budget items yet</p>
                            ) : (
                                <>
                                    {party.budgets.map((budget) => (
                                        <div key={budget.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <span className="font-medium text-gray-800">{budget.category}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg font-semibold text-gray-800">
                                                    ${Number(budget.amount).toFixed(2)}
                                                </span>
                                                <button
                                                    onClick={() => handleDeleteBudget(budget.id)}
                                                    className="text-red-600 hover:text-red-700 px-2"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg border-2 border-primary-200 mt-4">
                                        <span className="text-lg font-bold text-gray-800">Total Budget</span>
                                        <span className="text-2xl font-bold text-primary-700">
                                            ${totalBudget.toFixed(2)}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
