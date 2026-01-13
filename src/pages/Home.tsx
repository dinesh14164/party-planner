import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';

export function Home() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleGetStarted = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            navigate('/signup');
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Plan your entire party in{' '}
                        <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                            minutes — not days
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Manage guests, tasks, and budget in one simple place. No more chaos, just celebration.
                    </p>
                    <Button
                        variant="primary"
                        onClick={handleGetStarted}
                        className="text-lg px-8 py-4"
                    >
                        🎉 Plan a Party
                    </Button>
                    <p className="text-sm text-gray-500 mt-4">Free to use • No credit card required</p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce">🎈</div>
                <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-bounce delay-100">🎊</div>
                <div className="absolute top-40 right-20 text-5xl opacity-20 animate-bounce delay-200">✨</div>
            </section>

            {/* Problem Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                        Party planning shouldn't be stressful
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="glass p-6 rounded-2xl">
                            <div className="text-4xl mb-4">😰</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Forgetting Important Tasks</h3>
                            <p className="text-gray-600">
                                Between decorations, food, and entertainment, it's easy to lose track of what needs to be done.
                            </p>
                        </div>
                        <div className="glass p-6 rounded-2xl">
                            <div className="text-4xl mb-4">💸</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Budget Going Out of Control</h3>
                            <p className="text-gray-600">
                                Small purchases add up fast. Before you know it, you've overspent by hundreds.
                            </p>
                        </div>
                        <div className="glass p-6 rounded-2xl">
                            <div className="text-4xl mb-4">❓</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Confusion About Guest Responses</h3>
                            <p className="text-gray-600">
                                Who said yes? Who's bringing a plus-one? Manual tracking gets messy quickly.
                            </p>
                        </div>
                        <div className="glass p-6 rounded-2xl">
                            <div className="text-4xl mb-4">⏰</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Last-Minute Stress</h3>
                            <p className="text-gray-600">
                                Scrambling the day before because you didn't have a clear plan ruins the excitement.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-4 bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                        How it works
                    </h2>
                    <p className="text-center text-gray-600 mb-12 text-lg">
                        From chaos to celebration in 5 simple steps
                    </p>
                    <div className="grid md:grid-cols-5 gap-6">
                        {[
                            { step: '1', emoji: '🎊', title: 'Create a Party', desc: 'Set the date, time, and location' },
                            { step: '2', emoji: '👥', title: 'Add Guests', desc: 'Invite people and track RSVPs' },
                            { step: '3', emoji: '✓', title: 'Track Tasks', desc: 'Create a checklist and stay organized' },
                            { step: '4', emoji: '💰', title: 'Manage Budget', desc: 'Keep spending under control' },
                            { step: '5', emoji: '🎉', title: 'Celebrate!', desc: 'Enjoy your stress-free party' },
                        ].map((item) => (
                            <div key={item.step} className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <div className="text-4xl mb-3">{item.emoji}</div>
                                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                        Everything you need in one place
                    </h2>
                    <p className="text-center text-gray-600 mb-12 text-lg">
                        All the tools to plan the perfect party
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '🎈',
                                title: 'Party Creation',
                                desc: 'Set up your event with title, date, time, and location in seconds',
                            },
                            {
                                icon: '📋',
                                title: 'Guest Management',
                                desc: 'Track invites, RSVPs, and manage your guest list effortlessly',
                            },
                            {
                                icon: '✅',
                                title: 'Task Checklist',
                                desc: 'Create to-do lists and track progress with visual completion bars',
                            },
                            {
                                icon: '💵',
                                title: 'Budget Tracking',
                                desc: 'Add expenses by category and see your total spending in real-time',
                            },
                            {
                                icon: '⏳',
                                title: 'Party Countdown',
                                desc: 'See exactly how many days until your celebration',
                            },
                            {
                                icon: '📊',
                                title: 'Dashboard Overview',
                                desc: 'View all your parties and their status at a glance',
                            },
                        ].map((feature, idx) => (
                            <div key={idx} className="glass p-8 rounded-2xl hover:scale-105 transition-transform duration-200">
                                <div className="text-5xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-secondary-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Start planning your next party today
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Join thousands of stress-free party planners
                    </p>
                    <Button
                        variant="secondary"
                        onClick={handleGetStarted}
                        className="text-lg px-8 py-4 bg-white text-primary-700 hover:bg-gray-50"
                    >
                        Get Started Free
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 bg-gray-900 text-white">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-gray-400">
                        © 2026 Party Planner. Built with ❤️ for stress-free celebrations.
                    </p>
                </div>
            </footer>
        </div>
    );
}
