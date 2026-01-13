import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { Party, PartyLocation } from '../types';
import { partyApi } from '../utils/partyApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { LocationPicker } from '../components/location/LocationPicker';

export function Dashboard() {
    const [parties, setParties] = useState<Party[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        date: '',
    });
    const [selectedLocation, setSelectedLocation] = useState<PartyLocation | null>(null);
    const [creating, setCreating] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        loadParties();
    }, []);

    const loadParties = async () => {
        try {
            const data = await partyApi.getUserParties();
            setParties(data);
        } catch (error) {
            console.error('Error loading parties:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateParty = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedLocation) {
            alert('Please select a location');
            return;
        }

        setCreating(true);

        try {
            const partyData = {
                title: formData.title,
                date: formData.date,
                location: selectedLocation.address, // Keep for backward compatibility
                location_name: selectedLocation.name,
                location_address: selectedLocation.address,
                location_lat: selectedLocation.lat,
                location_lng: selectedLocation.lng,
                location_place_id: selectedLocation.placeId,
            };

            const newParty = await partyApi.createParty(partyData as any);
            setParties([...parties, newParty]);
            setFormData({ title: '', date: '' });
            setSelectedLocation(null);
            setShowCreateForm(false);
            navigate(`/party/${newParty.id}`);
        } catch (error) {
            console.error('Error creating party:', error);
            alert('Failed to create party');
        } finally {
            setCreating(false);
        }
    };



    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getDaysUntil = (dateString: string) => {
        const diff = new Date(dateString).getTime() - new Date().getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        if (days < 0) return 'Past';
        if (days === 0) return 'Today!';
        if (days === 1) return 'Tomorrow!';
        return `${days} days`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                            My Parties
                        </h1>
                        <p className="text-gray-600 mt-1">Welcome back, {user?.email}</p>
                    </div>
                    <Button variant="secondary" onClick={() => setShowCreateForm(!showCreateForm)}>
                        {showCreateForm ? 'Cancel' : '+ New Party'}
                    </Button>
                </div>

                {/* Create Party Form */}
                {showCreateForm && (
                    <Card className="mb-8">
                        <h3 className="text-xl font-semibold mb-4">Create New Party</h3>
                        <form onSubmit={handleCreateParty} className="space-y-4">
                            <Input
                                label="Party Title"
                                placeholder="Birthday Bash, Summer BBQ, etc."
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                            <Input
                                type="datetime-local"
                                label="Date & Time"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                            <LocationPicker
                                onLocationChange={setSelectedLocation}
                                initialLocation={selectedLocation}
                            />
                            <Button type="submit" variant="primary" isLoading={creating}>
                                Create Party
                            </Button>
                        </form>
                    </Card>
                )}

                {/* Parties List */}
                {parties.length === 0 ? (
                    <Card>
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🎉</div>
                            <h3 className="text-xl font-semibold text-gray-700 mb-2">No parties yet</h3>
                            <p className="text-gray-600 mb-6">Get started by creating your first party!</p>
                            <Button variant="primary" onClick={() => setShowCreateForm(true)}>
                                Create Your First Party
                            </Button>
                        </div>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {parties.map((party) => (
                            <Link key={party.id} to={`/party/${party.id}`}>
                                <Card className="hover:scale-105 transition-transform duration-200 cursor-pointer h-full">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">
                                            {party.title}
                                        </h3>
                                        <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ml-2">
                                            {getDaysUntil(party.date)}
                                        </span>
                                    </div>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <span>📅</span>
                                            <span>{formatDate(party.date)}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span>📍</span>
                                            <span className="line-clamp-1">
                                                {party.location_address || party.location}
                                            </span>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
