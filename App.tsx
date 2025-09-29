import React, { useState, useEffect } from 'react';
import { Page, Stable, Class, Booking, Trainer, Horse, User, Session, Service, CartItem } from './types';
import { MOCK_STABLES, MOCK_USER, MOCK_SESSIONS, MOCK_FEEDBACK } from './constants';
import { LogoIcon, StarIcon, ArrowRightIcon, ArrowDownIcon, CartIcon, EyeIcon, EyeSlashIcon, CheckCircleIcon, HorseIcon } from './components/icons';

// ================================================================================= //
// Helper Components (defined outside main App to prevent re-renders)
// ================================================================================= //
interface HeaderProps {
  isAuthenticated: boolean;
  onNavigate: (page: Page, tab?: 'account' | 'sessions' | 'feedback') => void;
  onNavigateToServices: () => void;
  onLogout: () => void;
  cartCount: number;
}


const Header: React.FC<HeaderProps> = ({ isAuthenticated, onNavigate, onNavigateToServices, onLogout, cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navActions = [
    { name: 'About', action: () => onNavigate(Page.STABLES) },
    { name: 'Home', action: () => onNavigate(Page.LANDING) },
    { name: 'Service', action: onNavigateToServices },
    { name: 'Stables', action: () => onNavigate(Page.STABLES) },
    { name: 'Sessions', action: () => onNavigate(Page.PROFILE, 'sessions' as const) },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-10 p-6 bg-navy bg-opacity-50 text-white font-sans">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(Page.LANDING)}>
          <LogoIcon />
          <span className="text-2xl font-bold">StrideHub</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {isAuthenticated && navActions.map(link => (
            <button key={link.name} onClick={link.action} className="hover:text-brand-brown transition-colors">{link.name}</button>
          ))}
          {isAuthenticated ? (
            <>
              <button onClick={() => onNavigate(Page.PROFILE, 'account')} className="hover:text-brand-brown transition-colors">My Account</button>
               <button onClick={() => onNavigate(Page.CART)} className="relative hover:text-brand-brown transition-colors p-2">
                <CartIcon />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                )}
              </button>
              <button onClick={onLogout} className="bg-brand-brown px-4 py-2 rounded-md hover:bg-opacity-80 transition-all">Logout</button>
            </>
          ) : (
            <button onClick={() => onNavigate(Page.LOGIN)} className="bg-brand-brown px-4 py-2 rounded-md hover:bg-opacity-80 transition-all flex items-center gap-2">
              Get Started <ArrowRightIcon />
            </button>
          )}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden mt-4 bg-navy p-4 rounded-md">
           {isAuthenticated && navActions.map(link => (
            <button key={link.name} onClick={() => { link.action(); setMenuOpen(false); }} className="block w-full text-left py-2 hover:text-brand-brown">{link.name}</button>
          ))}
          {isAuthenticated ? (
             <>
              <button onClick={() => { onNavigate(Page.PROFILE, 'account'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:text-brand-brown">My Account</button>
               <button onClick={() => { onNavigate(Page.CART); setMenuOpen(false); }} className="block w-full text-left py-2 hover:text-brand-brown">Cart ({cartCount})</button>
              <button onClick={() => { onLogout(); setMenuOpen(false); }} className="block w-full text-left py-2 bg-brand-brown mt-2 px-3 rounded-md">Logout</button>
            </>
          ) : (
            <button onClick={() => { onNavigate(Page.LOGIN); setMenuOpen(false); }} className="block w-full text-left py-2 bg-brand-brown mt-2 px-3 rounded-md">Get Started</button>
          )}
        </div>
      )}
    </header>
  );
};

const Rating: React.FC<{ rating: number, maxRating?: number }> = ({ rating, maxRating = 5 }) => (
  <div className="flex items-center">
    {[...Array(maxRating)].map((_, i) => (
      <StarIcon key={i} filled={i < rating} />
    ))}
  </div>
);

// ================================================================================= //
// Page Components
// ================================================================================= //

const LandingPage: React.FC<{ onNavigate: (page: Page) => void; isAuthenticated: boolean; }> = ({ onNavigate, isAuthenticated }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans">
      <div className="w-full md:w-1/2 bg-dark-navy text-white flex flex-col justify-center p-8 md:p-16">
        <div className="flex items-center gap-4 mb-8">
          <LogoIcon />
          <h1 className="text-4xl font-bold">StrideHub</h1>
        </div>
        <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8">
          Experience the Ride, Leave the Booking to Us
        </h2>
        <div className="space-y-4">
          {isAuthenticated ? (
            <button onClick={() => onNavigate(Page.STABLES)} className="w-full md:w-auto text-left border border-brand-brown text-brand-brown px-6 py-3 rounded-md hover:bg-brand-brown hover:text-white transition-all flex justify-between items-center text-lg">
              DISCOVER STABLES <ArrowRightIcon />
            </button>
          ) : (
            <>
              <button onClick={() => onNavigate(Page.SIGNUP)} className="w-full md:w-auto text-left border border-brand-brown text-brand-brown px-6 py-3 rounded-md hover:bg-brand-brown hover:text-white transition-all flex justify-between items-center text-lg">
                SIGN UP AS A RIDER <ArrowRightIcon />
              </button>
              <button onClick={() => onNavigate(Page.SIGNUP)} className="w-full md:w-auto text-left border border-brand-brown text-brand-brown px-6 py-3 rounded-md hover:bg-brand-brown hover:text-white transition-all flex justify-between items-center text-lg">
                SIGN UP AS A STABLE <ArrowRightIcon />
              </button>
            </>
          )}
        </div>
        <div className="mt-16 text-center">
          <button className="border-2 border-brand-brown rounded-full p-3 animate-bounce">
            <ArrowDownIcon />
          </button>
        </div>
      </div>
      <div className="w-full md:w-1/2 h-64 md:h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/horse-main/1000/1200')" }}></div>
    </div>
  );
};

const AuthPage: React.FC<{
  mode: 'login' | 'signup';
  onAuth: (user: Partial<User>) => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
}> = ({ mode, onAuth, onSwitchMode }) => {
  const isLogin = mode === 'login';
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<User['gender']>('Male');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  useEffect(() => {
    // Clear fields when switching between login/signup
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setGender('Male');
    setPassword('');
    setConfirmPassword('');
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userData: Partial<User> = isLogin ? {
        email,
    } : {
        name: `${firstName} ${lastName}`.trim(),
        firstName,
        lastName,
        email,
        phone,
        gender,
    };
    onAuth(userData);
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center p-4" style={{ backgroundImage: "url('https://picsum.photos/seed/horses-running/1920/1080')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
      <div className="relative bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-2xl p-8 max-w-md w-full font-sans">
        <div className="flex items-center gap-3 justify-center mb-6">
          <LogoIcon className="w-12 h-12" />
          <h1 className="text-3xl font-bold text-navy">StrideHub</h1>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {isLogin ? (
                <>
                    <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </>
            ) : (
                 <>
                    <div className="grid grid-cols-2 gap-4">
                        <InputField label="First Name" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                        <InputField label="Last Name" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <InputField label="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <div className="flex gap-2">
                            {(['Male', 'Female', 'Other'] as const).map(g => (
                                <button
                                    type="button"
                                    key={g}
                                    onClick={() => setGender(g)}
                                    className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${gender === g ? 'bg-navy text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                                >
                                    {g}
                                </button>
                            ))}
                        </div>
                    </div>
                 </>
            )}
            <InputField 
              label="Password" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              isPassword={true}
              isVisible={showPassword}
              onToggleVisibility={() => setShowPassword(!showPassword)}
            />
            {!isLogin && <InputField 
              label="Confirm Password" 
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              isPassword={true}
              isVisible={showConfirmPassword}
              onToggleVisibility={() => setShowConfirmPassword(!showConfirmPassword)}
            />}
          </div>
          <button type="submit" className="w-full bg-navy text-white py-3 rounded-lg mt-6 hover:bg-opacity-90 transition-all font-semibold">
            {isLogin ? 'Login' : 'Create an Account'}
          </button>
        </form>
        <div className="text-center my-4 text-gray-600">Or</div>
        <button onClick={() => onSwitchMode(isLogin ? 'signup' : 'login')} className="w-full text-navy font-semibold hover:underline">
          {isLogin ? 'Sign Up' : 'Log In'}
        </button>
      </div>
    </div>
  );
};

const InputField: React.FC<{ 
    label: string; 
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isPassword?: boolean;
    isVisible?: boolean;
    onToggleVisibility?: () => void;
}> = ({ label, type, value, onChange, isPassword, isVisible, onToggleVisibility }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <div className="relative">
        <input 
            type={isPassword && !isVisible ? 'password' : 'text'}
            value={value}
            onChange={onChange}
            className="w-full px-4 py-2 bg-gray-200 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy" 
        />
        {isPassword && onToggleVisibility && (
            <button type="button" onClick={onToggleVisibility} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-navy">
                {isVisible ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
            </button>
        )}
    </div>
  </div>
);

const StablesPage: React.FC<{ onSelectStable: (stable: Stable) => void }> = ({ onSelectStable }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredStables = MOCK_STABLES.filter(stable =>
        stable.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
       <div className="container mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
             <div className="relative max-w-lg mx-auto mb-4">
              <input 
                type="text" 
                placeholder="Search for a stable..." 
                className="w-full p-4 pl-12 rounded-full bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-brand-brown"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-navy">Discover stables around you!</h1>
          </div>
          {filteredStables.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStables.map(stable => (
                <div key={stable.id} 
                    className="bg-gradient-to-br from-navy to-dark-navy text-white rounded-xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl hover:shadow-brand-brown/30 transition-shadow duration-300">
                    <div className="bg-white rounded-full p-1 mb-4 border-2 border-brand-brown">
                        <img src={stable.logo} alt={`${stable.name} logo`} className="w-24 h-24 rounded-full object-cover"/>
                    </div>
                    <h2 className="text-2xl font-semibold mb-2">{stable.name}</h2>
                    <div className="mb-4 flex flex-col items-center">
                        <Rating rating={stable.rating} />
                        <p className="text-sm text-gray-300 mt-2">{stable.classes.length} classes available</p>
                    </div>
                    <button 
                        onClick={() => onSelectStable(stable)} 
                        className="w-full bg-white text-navy font-bold py-2 px-4 rounded-lg hover:bg-light-gray transform hover:scale-105 transition-all duration-200 mt-auto">
                        Select
                    </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-16">
                <h2 className="text-2xl font-semibold">No stables found</h2>
                <p>Try adjusting your search.</p>
            </div>
          )}
          <div className="text-center mt-8">
            <button className="text-navy font-semibold underline hover:text-brand-brown">show more</button>
          </div>
        </div>
       </div>
    </div>
  );
};


const StableDetailsPage: React.FC<{
    stable: Stable;
    onShowClasses: () => void;
    onSelectTrainer: (trainer: Trainer) => void;
}> = ({ stable, onShowClasses, onSelectTrainer }) => (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
        <div className="container mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-navy">{stable.name}</h1>
                    <p className="text-xl text-gray-600 mt-2">What Services We Provide</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {stable.services.map(service => (
                        <div key={service.id} className="border rounded-lg p-4 text-center">
                            <h3 className="text-xl font-semibold text-navy mb-2">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <img src={service.image} alt={service.title} className="rounded-lg aspect-video object-cover"/>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <button onClick={onShowClasses} className="bg-navy text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-all text-lg">
                        Show Classes
                    </button>
                </div>

                <div className="mt-12 border-t pt-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-navy">Meet Our Trainers</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {stable.trainers.map(trainer => (
                            <div key={trainer.id} className="border rounded-lg p-4 text-center shadow-sm flex flex-col items-center">
                                <img src={trainer.image} alt={trainer.name} className="w-24 h-24 rounded-full object-cover mb-4"/>
                                <h3 className="text-xl font-semibold text-navy">{trainer.name}</h3>
                                <p className="text-gray-600 mb-2">{trainer.specialty}</p>
                                <Rating rating={trainer.rating} />
                                <button onClick={() => onSelectTrainer(trainer)} className="mt-4 bg-navy text-white font-semibold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-all text-sm">
                                    View Profile
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ClassesPage: React.FC<{ 
    stable: Stable; 
    onSelectClass: (c: Class) => void; 
    onBack: () => void;
    onAddToCart: (item: Class, stable: Stable) => void;
}> = ({ stable, onSelectClass, onBack, onAddToCart }) => (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
        <div className="container mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <button onClick={onBack} className="text-navy font-semibold mb-6 flex items-center gap-2 hover:text-brand-brown">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Show all
                </button>
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-navy">{stable.name}</h1>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {stable.classes.map(cls => (
                        <div key={cls.id} className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                            <img src={cls.image} alt={cls.name} className="w-full h-48 object-cover cursor-pointer" onClick={() => onSelectClass(cls)} />
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-xl font-semibold text-navy cursor-pointer" onClick={() => onSelectClass(cls)}>{cls.name}</h3>
                                <p className="text-lg text-brand-brown font-bold my-2">{cls.price} SAR</p>
                                <div className="mt-auto">
                                <button onClick={() => onAddToCart(cls, stable)} className="w-full bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-300">
                                    <CartIcon className="h-5 w-5" />
                                    Add to cart
                                </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const BookingPage: React.FC<{
    bookingData: { stable: Stable; class: Class };
    initialBooking?: Booking | null;
    onBook: (booking: Booking) => void;
    onSelectTrainer: (trainer: Trainer) => void;
    onAddToCart: (item: Class, stable: Stable, details: { date: string; time: string; trainer: Trainer; horse: Horse; }) => void;
}> = ({ bookingData, initialBooking, onBook, onSelectTrainer, onAddToCart }) => {
    
    const findInitialDate = () => {
        if (!initialBooking?.date) return 20; // Default date
        const dayMatch = initialBooking.date.match(/\d+/);
        return dayMatch ? parseInt(dayMatch[0], 10) : 20;
    };

    const [selectedDate, setSelectedDate] = useState(findInitialDate());
    const [selectedTime, setSelectedTime] = useState(initialBooking?.time || '18:00');
    const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(initialBooking?.trainer || null);
    const [selectedHorse, setSelectedHorse] = useState<Horse | null>(initialBooking?.horse || null);
    
    const dates = Array.from({ length: 15 }, (_, i) => {
        const d = new Date(2024, 3, 17 + i);
        return { day: d.getDate(), dayName: d.toLocaleDateString('en-US', { weekday: 'short' }), monthName: d.toLocaleDateString('en-US', { month: 'short' }) };
    });
    const times = ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
    
    const handleBookNow = () => {
        if (selectedTrainer && selectedHorse) {
            const dateObj = dates.find(d => d.day === selectedDate);
            const dateString = dateObj ? `${dateObj.dayName} ${dateObj.day} ${dateObj.monthName}` : `Wed ${selectedDate} April`;
            
            onBook({
                stable: bookingData.stable,
                class: bookingData.class,
                date: dateString,
                time: selectedTime,
                trainer: selectedTrainer,
                horse: selectedHorse
            });
        } else {
            alert('Please select a trainer and a horse.');
        }
    };

    const handleAddToCart = () => {
        if (selectedTrainer && selectedHorse) {
            const dateObj = dates.find(d => d.day === selectedDate);
            const dateString = dateObj ? `${dateObj.dayName} ${dateObj.day} ${dateObj.monthName}` : `Wed ${selectedDate} April`;
            
            const bookingDetails = {
                date: dateString,
                time: selectedTime,
                trainer: selectedTrainer,
                horse: selectedHorse
            };
            onAddToCart(bookingData.class, bookingData.stable, bookingDetails);
        } else {
            alert('Please select a trainer and a horse to add to cart.');
        }
    };

    return (
        <div className="bg-light-gray min-h-screen pt-24 font-sans">
            <div className="container mx-auto p-8">
                <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2">
                        <img src={bookingData.class.image} alt={bookingData.class.name} className="rounded-2xl w-full object-cover aspect-square"/>
                    </div>
                    <div className="md:w-1/2">
                        <h1 className="text-4xl font-bold text-navy">{bookingData.class.name}</h1>
                        <div className="my-4"><Rating rating={4} /></div>
                        
                        <div className="my-6">
                            <h3 className="font-semibold text-lg text-gray-800 mb-2">Date</h3>
                            <div className="flex space-x-2 overflow-x-auto pb-2">
                                {dates.map(d => (
                                    <button key={d.day} onClick={() => setSelectedDate(d.day)} className={`p-2 rounded-lg text-center flex-shrink-0 w-16 ${selectedDate === d.day ? 'bg-navy text-white' : 'bg-gray-100'}`}>
                                        <span className="block text-sm">{d.dayName}</span>
                                        <span className="block font-bold text-xl">{d.day}</span>
                                        <span className="block text-sm">{d.monthName}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="my-6">
                             <h3 className="font-semibold text-lg text-gray-800 mb-2">Time</h3>
                            <div className="flex flex-wrap gap-2">
                                {times.map(t => (
                                    <button key={t} onClick={() => setSelectedTime(t)} className={`px-4 py-2 rounded-lg ${selectedTime === t ? 'bg-navy text-white' : 'bg-gray-100'}`}>{t}</button>
                                ))}
                            </div>
                        </div>

                        <div className="my-6">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="font-semibold text-lg text-gray-800">Trainer</h3>
                                {selectedTrainer && (
                                    <button 
                                        onClick={() => onSelectTrainer(selectedTrainer)}
                                        className="text-sm font-semibold text-navy hover:underline"
                                    >
                                        View Profile
                                    </button>
                                )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {bookingData.stable.trainers.map(trainer => (
                                    <button 
                                        key={trainer.id} 
                                        onClick={() => setSelectedTrainer(trainer)}
                                        className={`p-3 rounded-lg text-left border-2 transition-all duration-200 ${selectedTrainer?.id === trainer.id ? 'border-navy bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-gray-400'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <img src={trainer.image} alt={trainer.name} className="w-12 h-12 rounded-full object-cover"/>
                                            <div className="flex-grow">
                                                <p className="font-semibold text-navy">{trainer.name}</p>
                                                <p className="text-xs text-gray-500">{trainer.specialty}</p>
                                            </div>
                                            {selectedTrainer?.id === trainer.id && <CheckCircleIcon className="w-6 h-6 text-navy flex-shrink-0" />}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                         <div className="my-6">
                            <h3 className="font-semibold text-lg text-gray-800 mb-2">Horse</h3>
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {bookingData.stable.horses.map(horse => (
                                    <button 
                                        key={horse.id} 
                                        onClick={() => setSelectedHorse(horse)}
                                        className={`relative p-3 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 h-24 ${selectedHorse?.id === horse.id ? 'border-navy bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-gray-400'}`}
                                    >
                                        <HorseIcon className="w-8 h-8 text-navy"/>
                                        <p className="font-semibold text-navy text-sm text-center">{horse.name}</p>
                                        {selectedHorse?.id === horse.id && <div className="absolute top-1 right-1"><CheckCircleIcon className="w-5 h-5 text-navy" /></div>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="text-2xl font-bold text-navy mb-6">Price <span className="text-brand-brown">{bookingData.class.price} SAR</span></div>

                        <div className="flex gap-4">
                            <button onClick={handleAddToCart} className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition-colors">ADD TO CART</button>
                            <button onClick={handleBookNow} className="flex-1 bg-navy text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-colors">BOOK NOW</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TrainerDetailsPage: React.FC<{ trainer: Trainer; onBack: () => void }> = ({ trainer, onBack }) => (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
        <div className="container mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto">
                <button onClick={onBack} className="text-navy font-semibold mb-6 flex items-center gap-2 hover:text-brand-brown">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back
                </button>
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <img src={trainer.image} alt={trainer.name} className="w-48 h-48 rounded-full object-cover border-4 border-navy" />
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-bold text-navy">{trainer.name}</h1>
                        <p className="text-xl text-brand-brown mt-1">{trainer.specialty}</p>
                        <div className="flex items-center justify-center md:justify-start gap-2 mt-4">
                            <Rating rating={trainer.rating} />
                            <span className="text-gray-600">({trainer.reviews} Reviews)</span>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t pt-6">
                    <h2 className="text-2xl font-semibold text-navy mb-4">About</h2>
                    <ul className="space-y-2">
                        {trainer.bio.map((point, index) => (
                            <li key={index} className="flex items-center gap-3 text-lg text-gray-700">
                                <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

const CheckoutPage: React.FC<{ user: User; items: CartItem[]; onConfirm: () => void; onEdit: () => void; }> = ({ user, items, onConfirm, onEdit }) => {
    const [paymentMethod, setPaymentMethod] = useState<'mada' | 'visa' | 'paypal'>('mada');
    const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

    return (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
        <div className="container mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
                <div className="text-left mb-6">
                    <h1 className="text-3xl font-bold text-navy">Welcome, {user.name}</h1>
                    <p className="text-gray-500">StrideHub \ Booking Details \ Complete the Booking</p>
                </div>

                <div className="border rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center">✔</div>
                                <h2 className="text-xl font-semibold text-navy">Booking Details</h2>
                            </div>
                            <div className="ml-10 mt-2 space-y-2">
                                {items.map(item => (
                                    <div key={item.cartId} className="text-gray-600">
                                        <p className="font-semibold">{item.name} - {item.stableName}</p>
                                        <p className="text-sm">{`${item.date} at ${item.time} with ${item.trainer?.name}`}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button onClick={onEdit} className="text-sm text-gray-500 underline flex-shrink-0">Edit</button>
                    </div>
                </div>

                <div className="border rounded-lg p-4">
                     <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-navy text-white rounded-full flex items-center justify-center font-bold">2</div>
                        <div className="w-full">
                            <h2 className="text-xl font-semibold text-navy">Payment</h2>
                            <p className="text-gray-500 mb-4">Total: <span className="font-bold text-brand-brown">{totalPrice.toFixed(2)} SAR</span></p>

                            <div className="space-y-3 mb-4">
                                <PaymentOption id="mada" label="Mada" value="mada" selected={paymentMethod} onChange={setPaymentMethod} />
                                <PaymentOption id="visa" label="Visa" value="visa" selected={paymentMethod} onChange={setPaymentMethod} />
                                <PaymentOption id="paypal" label="PayPal" value="paypal" selected={paymentMethod} onChange={setPaymentMethod} />
                            </div>

                            {(paymentMethod === 'mada' || paymentMethod === 'visa') && (
                                <div className="grid grid-cols-1 gap-4 border-t pt-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Card number</label>
                                        <input type="text" className="w-full mt-1 p-2 border rounded-md" placeholder="Card number"/>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Expiration</label>
                                            <input type="text" className="w-full mt-1 p-2 border rounded-md" placeholder="Month / Year"/>
                                        </div>
                                         <div>
                                            <label className="block text-sm font-medium text-gray-700">CVC</label>
                                            <input type="text" className="w-full mt-1 p-2 border rounded-md" placeholder="CVC"/>
                                        </div>
                                    </div>
                                </div>
                            )}
                             {paymentMethod === 'paypal' && (
                                <div className="border-t pt-4 text-center text-gray-600">
                                    You will be redirected to PayPal to complete your payment.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <button onClick={onConfirm} className="w-full bg-navy text-white py-3 rounded-lg mt-6 font-semibold">Confirm Payment</button>
            </div>
        </div>
    </div>
    );
};

const PaymentOption: React.FC<{id: string, label: string, value: any, selected: any, onChange: (val: any) => void}> = ({id, label, value, selected, onChange}) => (
    <div className="border rounded p-3 flex items-center">
        <input id={id} type="radio" name="payment" value={value} checked={selected === value} onChange={(e) => onChange(e.target.value)} className="h-4 w-4 text-navy focus:ring-navy border-gray-300"/>
        <label htmlFor={id} className="ml-3 block text-sm font-medium text-gray-700">{label}</label>
    </div>
);


const ProfilePage: React.FC<{
    user: User;
    initialTab?: 'account' | 'sessions' | 'feedback';
    sessions: Session[];
    onCancelSession: (sessionId: number) => void;
    onUpdateUser: (userData: Partial<User>) => void;
    currentPackageName: string;
}> = ({ user, initialTab = 'account', sessions, onCancelSession, onUpdateUser, currentPackageName }) => {
    const [activeTab, setActiveTab] = useState<'account' | 'sessions' | 'feedback'>(initialTab);
    const [selectedSession, setSelectedSession] = useState<string | null>(null);

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]);

    return (
        <div className="bg-light-gray min-h-screen pt-24 font-sans">
            <div className="container mx-auto p-8">
                <div className="bg-white rounded-lg shadow-lg p-8 flex gap-8">
                    <aside className="w-1/4">
                        <div className="flex flex-col items-center mb-6">
                             <div className="w-24 h-24 bg-gray-300 rounded-full mb-4 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                             </div>
                        </div>
                        <nav className="space-y-2">
                             <ProfileTabButton name="My account" tab="account" activeTab={activeTab} setActiveTab={setActiveTab} />
                             <ProfileTabButton name="Sessions" tab="sessions" activeTab={activeTab} setActiveTab={setActiveTab} />
                             <ProfileTabButton name="Trainer Feedback" tab="feedback" activeTab={activeTab} setActiveTab={setActiveTab} />
                        </nav>
                    </aside>

                    <main className="w-3/4">
                        {activeTab === 'account' && <AccountDetails user={user} onUpdate={onUpdateUser} />}
                        {activeTab === 'sessions' && <SessionDetails sessions={sessions} onCancelSession={onCancelSession} currentPackageName={currentPackageName} />}
                        {activeTab === 'feedback' && <FeedbackDetails selectedSession={selectedSession} setSelectedSession={setSelectedSession} />}
                    </main>
                </div>
            </div>
        </div>
    );
};

const ProfileTabButton: React.FC<{ name: string; tab: 'account' | 'sessions' | 'feedback'; activeTab: string; setActiveTab: (tab: 'account' | 'sessions' | 'feedback') => void; }> = ({ name, tab, activeTab, setActiveTab }) => (
    <button onClick={() => setActiveTab(tab)} className={`w-full text-left p-3 rounded-lg ${activeTab === tab ? 'bg-navy text-white' : 'hover:bg-gray-100'}`}>{name}</button>
);

const AccountDetails: React.FC<{ user: User; onUpdate: (data: Partial<User>) => void }> = ({ user, onUpdate }) => {
    const [formData, setFormData] = useState(user);

    useEffect(() => {
        setFormData(user);
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        onUpdate(formData);
    };
    
    return (
        <div>
            <h2 className="text-2xl font-bold text-navy mb-6">My account</h2>
            <div className="grid grid-cols-2 gap-6">
                <ProfileInput label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
                <ProfileInput label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
                <ProfileInput label="Birthday" name="birthday" type="date" value={formData.birthday} onChange={handleChange} />
                <ProfileInput 
                    label="Gender" 
                    name="gender" 
                    type="select"
                    value={formData.gender} 
                    onChange={handleChange}
                    options={[
                        {value: 'Male', label: 'Male'},
                        {value: 'Female', label: 'Female'},
                        {value: 'Other', label: 'Other'},
                    ]}
                />
                <ProfileInput label="Email" name="email" value={formData.email} onChange={handleChange} />
                <ProfileInput label="Phone number" name="phone" value={formData.phone} onChange={handleChange} />
            </div>
            <button onClick={handleSave} className="bg-navy text-white font-semibold py-3 px-8 rounded-lg mt-8 hover:bg-opacity-90 transition-colors">Save</button>
        </div>
    );
};

const ProfileInput: React.FC<{ 
    label: string; 
    value: string; 
    name: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    type?: string;
    options?: { value: string; label: string }[];
}> = ({ label, value, name, onChange, type = "text", options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-500">{label}</label>
        {type === 'select' && options ? (
            <select name={name} value={value} onChange={onChange} className="w-full mt-1 p-2 border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-navy focus:border-navy">
                 {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
        ) : (
            <input 
                type={type} 
                name={name}
                value={value} 
                onChange={onChange}
                className="w-full mt-1 p-2 border rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-navy focus:border-navy" 
            />
        )}
    </div>
);

const SessionDetails: React.FC<{ sessions: Session[]; onCancelSession: (sessionId: number) => void; currentPackageName: string; }> = ({ sessions, onCancelSession, currentPackageName }) => {
    // "Total Sessions" now dynamically shows all active (used and remaining) sessions.
    const total = sessions.filter(s => s.status === 'remaining' || s.status === 'used');
    const remaining = sessions.filter(s => s.status === 'remaining');
    const used = sessions.filter(s => s.status === 'used');
    const canceled = sessions.filter(s => s.status === 'canceled');

    return (
        <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Current Package Details</h2>
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-500">Current Package</label>
                <input type="text" value={currentPackageName} readOnly className="w-full mt-1 p-2 border rounded-md bg-gray-100" />
            </div>
            <SessionSection title="Total Sessions" sessions={total} color="bg-blue-200" onCancelSession={onCancelSession} />
            <SessionSection title="Remaining Sessions" sessions={remaining} color="bg-green-200" onCancelSession={onCancelSession} />
            <SessionSection title="Used Sessions" sessions={used} color="bg-gray-300" />
            {canceled.length > 0 && <SessionSection title="Canceled Sessions" sessions={canceled} color="bg-red-200" />}
        </div>
    );
};

const SessionSection: React.FC<{ title: string, sessions: Session[], color: string, onCancelSession?: (sessionId: number) => void; }> = ({ title, sessions, color, onCancelSession }) => (
    <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
        <div className="flex flex-wrap gap-2">
            {sessions.map(s => (
                <div key={s.id} className={`p-2 rounded text-center relative ${color}`}>
                    <span className="block text-xs font-semibold">{s.date.split(' ')[0]}</span>
                    <span className="block text-lg font-bold">{s.date.split(' ')[1]}</span>
                    <span className="block text-xs">{s.date.split(' ')[2]}</span>
                    {onCancelSession && s.status !== 'used' && s.status !== 'canceled' && (
                        <button
                            onClick={() => onCancelSession(s.id)}
                            className="absolute -top-1.5 -right-1.5 bg-red-600 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold leading-none hover:bg-red-800 transition-colors"
                            aria-label="Cancel session"
                        >
                            &times;
                        </button>
                    )}
                </div>
            ))}
        </div>
    </div>
);

const FeedbackDetails: React.FC<{selectedSession: string | null, setSelectedSession: (s: string) => void}> = ({selectedSession, setSelectedSession}) => {
    const sessionOptions = ['First Session', 'Second Session', 'Third Session', 'Fourth Session'];
    return (
        <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Current Package Details</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-500">Session number</label>
                    <select onChange={(e) => setSelectedSession(e.target.value)} className="w-full mt-1 p-2 border rounded-md bg-gray-100">
                        <option>Choose Session</option>
                        {sessionOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-500">Trainer feedback</label>
                    <textarea value={selectedSession ? MOCK_FEEDBACK[selectedSession] : ''} readOnly rows={4} className="w-full mt-1 p-2 border rounded-md bg-gray-100"></textarea>
                </div>
            </div>
        </div>
    )
};

const CartPage: React.FC<{
    cart: CartItem[];
    onRemoveFromCart: (cartId: string) => void;
    onConfigureItem: (item: CartItem) => void;
    onCheckout: () => void;
}> = ({ cart, onRemoveFromCart, onConfigureItem, onCheckout }) => {
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
    const isCartReadyForCheckout = cart.length > 0 && cart.every(item => item.date && item.time && item.trainer && item.horse);

    return (
        <div className="bg-light-gray min-h-screen pt-24 font-sans">
            <div className="container mx-auto p-8">
                <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-navy mb-8">Your Cart</h1>
                    {cart.length === 0 ? (
                        <p className="text-gray-600 text-center text-xl">Your cart is empty.</p>
                    ) : (
                        <div>
                            <div className="divide-y divide-gray-200">
                                {cart.map(item => (
                                    <div key={item.cartId} className="flex items-center justify-between py-4 gap-4">
                                        <div className="flex items-center gap-4 flex-grow">
                                            <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
                                            <div>
                                                <h2 className="text-xl font-semibold text-navy">{item.name}</h2>
                                                <p className="text-gray-500">{item.stableName}</p>
                                                {item.date && item.time ? (
                                                    <div className="text-sm text-gray-600 mt-1">
                                                        <p>{item.date} at {item.time}</p>
                                                        {item.trainer && <p>Trainer: {item.trainer.name}</p>}
                                                    </div>
                                                ) : (
                                                    <p className="text-sm text-orange-600 mt-1">Details need to be configured.</p>
                                                )}
                                                <p className="text-lg text-brand-brown font-bold mt-1">{item.price} SAR</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end flex-shrink-0 gap-2">
                                            {!item.date && <button onClick={() => onConfigureItem(item)} className="text-blue-600 hover:underline text-sm font-semibold">Configure</button>}
                                            <button onClick={() => onRemoveFromCart(item.cartId)} className="text-red-500 hover:underline text-sm">Remove</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 flex flex-col items-end">
                                <h2 className="text-2xl font-bold text-navy mb-2">Total: <span className="text-brand-brown">{totalPrice.toFixed(2)} SAR</span></h2>
                                {!isCartReadyForCheckout && cart.length > 0 && (
                                    <p className="text-sm text-red-500 mb-4">Please configure all items in your cart to proceed.</p>
                                )}
                                <button 
                                    onClick={onCheckout}
                                    disabled={!isCartReadyForCheckout}
                                    className="bg-navy text-white font-semibold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ConfirmationPage: React.FC<{ bookedItems: CartItem[]; onGoHome: () => void; }> = ({ bookedItems, onGoHome }) => {
    const totalPrice = bookedItems.reduce((sum, item) => sum + item.price, 0);
    return (
    <div className="bg-light-gray min-h-screen pt-24 font-sans">
        <div className="container mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto text-center">
                <div className="flex justify-center mb-4">
                    <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </div>
                <h1 className="text-4xl font-bold text-navy mb-2">Booking Confirmed!</h1>
                <p className="text-gray-600 mb-8">Thank you for your booking. We've sent a confirmation to your email.</p>

                <div className="border rounded-lg p-6 text-left mb-8 bg-gray-50">
                    <h2 className="text-2xl font-semibold text-navy mb-4 border-b pb-2">Your Booking Summary</h2>
                    <div className="space-y-4 divide-y divide-gray-200">
                        {bookedItems.map(item => (
                            <div key={item.cartId} className="pt-4 first:pt-0">
                                <div className="flex justify-between font-semibold">
                                    <span className="text-gray-800">{item.name}</span>
                                    <span className="text-brand-brown">{item.price} SAR</span>
                                </div>
                                <div className="text-sm text-gray-600 mt-1">
                                    <p>{item.stableName}</p>
                                    <p>{`${item.date} at ${item.time}`}</p>
                                    <p>Trainer: {item.trainer?.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="flex justify-between pt-3 border-t mt-4">
                        <span className="font-bold text-navy text-lg">Total Price:</span>
                        <span className="font-bold text-brand-brown text-lg">{totalPrice.toFixed(2)} SAR</span>
                    </div>
                </div>

                <button onClick={onGoHome} className="w-full bg-navy text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
                    View My Sessions
                </button>
            </div>
        </div>
    </div>
    );
};

// ================================================================================= //
// Main App Component
// ================================================================================= //

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LANDING);
  const [previousPage, setPreviousPage] = useState<Page | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedStable, setSelectedStable] = useState<Stable | null>(null);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [itemsForCheckout, setItemsForCheckout] = useState<CartItem[]>([]);
  const [initialBookingDetails, setInitialBookingDetails] = useState<Booking | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [profileTargetTab, setProfileTargetTab] = useState<'account' | 'sessions' | 'feedback'>('account');
  const [sessions, setSessions] = useState<Session[]>(MOCK_SESSIONS);
  const [currentPackageName, setCurrentPackageName] = useState<string>('Beginner Riding Course');
  const [cartItemToEditId, setCartItemToEditId] = useState<string | null>(null);

  const navigateToBooking = (cls: Class, stable: Stable, initialDetails?: Partial<Booking>) => {
    setSelectedStable(stable);
    setSelectedClass(cls);
    
    if (initialDetails) {
        const bookingForState: Booking = {
            class: cls, stable: stable, date: initialDetails.date || '',
            time: initialDetails.time || '18:00',
            trainer: initialDetails.trainer || null as any,
            horse: initialDetails.horse || null as any
        };
        setInitialBookingDetails(bookingForState);
    } else {
        setInitialBookingDetails(null);
    }
    setCurrentPage(Page.BOOKING);
  };

  const handleNavigate = (page: Page, tab?: 'account' | 'sessions' | 'feedback') => {
    if (page === Page.PROFILE) {
        setProfileTargetTab(tab || 'account');
    }
    setCurrentPage(page);
  }
  
  const handleNavigateToServices = () => {
    // If a stable is already selected, just navigate to its details page.
    // If not, pick the first one as a default to showcase services.
    const targetStable = selectedStable || MOCK_STABLES[0];
    if (targetStable) {
        setSelectedStable(targetStable);
        setCurrentPage(Page.STABLE_DETAILS);
    } else {
        // Fallback if no stables exist
        setCurrentPage(Page.STABLES);
    }
  };

  const handleLogin = (user: Partial<User>) => {
    setIsAuthenticated(true);
    setCurrentUser({ ...MOCK_USER, ...user, id: Date.now() });
    setCurrentPage(Page.STABLES);
  };
  
  const handleLogout = () => {
      setIsAuthenticated(false);
      setCurrentUser(null);
      setCart([]);
      setCurrentPage(Page.LANDING);
  }

  const handleUpdateUser = (userData: Partial<User>) => {
    if (currentUser) {
        setCurrentUser(prevUser => ({...prevUser!, ...userData}));
        alert('Profile updated successfully!');
    }
  };

  const handleSelectStable = (stable: Stable) => {
    setSelectedStable(stable);
    setCurrentPage(Page.STABLE_DETAILS);
  };

  const handleShowClasses = () => setCurrentPage(Page.CLASSES);
  
  const handleSelectClass = (c: Class) => {
      if(selectedStable) navigateToBooking(c, selectedStable);
  };

  const handleSelectTrainer = (trainer: Trainer) => {
    setPreviousPage(currentPage);
    setSelectedTrainer(trainer);
    setCurrentPage(Page.TRAINER_DETAILS);
  };

  const handleBook = (booking: Booking) => {
      const itemForCheckout: CartItem = {
        ...booking.class,
        cartId: `direct-book-${booking.class.id}-${Date.now()}`,
        stableId: booking.stable.id,
        stableName: booking.stable.name,
        date: booking.date,
        time: booking.time,
        trainer: booking.trainer,
        horse: booking.horse,
      };
      setItemsForCheckout([itemForCheckout]);
      setCurrentPage(Page.CHECKOUT);
  };
  
  const handleCheckoutFromCart = () => {
    setItemsForCheckout(cart);
    setCurrentPage(Page.CHECKOUT);
  };

  const handleEditBooking = () => setCurrentPage(Page.CART);

  const handleConfirmPayment = () => {
    if (itemsForCheckout.length > 0) {
        const newSessions: Session[] = itemsForCheckout.map(item => ({
            id: Date.now() + Math.random(),
            date: item.date!,
            status: 'remaining',
        }));
        setSessions(prevSessions => [...prevSessions, ...newSessions]);
        setCurrentPackageName(itemsForCheckout[itemsForCheckout.length - 1].name);
        
        const bookedCartIds = itemsForCheckout.map(item => item.cartId);
        setCart(prevCart => prevCart.filter(item => !bookedCartIds.includes(item.cartId)));

        setCurrentPage(Page.CONFIRMATION);
    } else {
        alert('Error: No items to checkout.');
        setCurrentPage(Page.STABLES);
    }
  };
  
  const handleCancelSession = (sessionId: number) => {
    if (window.confirm('Are you sure you want to cancel this session? This action cannot be undone.')) {
        setSessions(prevSessions =>
            prevSessions.map(session =>
                session.id === sessionId ? { ...session, status: 'canceled' } : session
            )
        );
    }
  };

  const handleAddToCart = (
    item: Class, stable: Stable,
    details?: { date: string; time: string; trainer: Trainer; horse: Horse }
  ) => {
    if (cartItemToEditId) {
        setCart(cart.map(ci => 
            ci.cartId === cartItemToEditId ? { ...ci, ...details } : ci
        ));
        alert(`${item.name} has been updated in your cart.`);
        setCartItemToEditId(null);
        setCurrentPage(Page.CART);
        setPreviousPage(null);
        return;
    }

    const newCartItem: CartItem = {
      ...item,
      cartId: `${item.id}-${stable.id}-${Date.now()}`,
      stableId: stable.id,
      stableName: stable.name,
      ...details,
    };
  
    setCart([...cart, newCartItem]);
    alert(`${item.name} added to cart!`);

    if (details) setCurrentPage(Page.CLASSES);
  };

  const handleRemoveFromCart = (cartIdToRemove: string) => {
      setCart(cart.filter(item => item.cartId !== cartIdToRemove));
  };
    
  const handleConfigureCartItem = (item: CartItem) => {
    const stable = MOCK_STABLES.find(s => s.id === item.stableId);
    if (!stable) return;
    setCartItemToEditId(item.cartId);
    setPreviousPage(Page.CART);
    navigateToBooking(item, stable, item);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.LANDING: return <LandingPage onNavigate={handleNavigate} isAuthenticated={isAuthenticated} />;
      case Page.LOGIN: return <AuthPage mode="login" onAuth={handleLogin} onSwitchMode={() => handleNavigate(Page.SIGNUP)} />;
      case Page.SIGNUP: return <AuthPage mode="signup" onAuth={handleLogin} onSwitchMode={() => handleNavigate(Page.LOGIN)} />;
      case Page.STABLES: return <StablesPage onSelectStable={handleSelectStable} />;
      case Page.STABLE_DETAILS:
        if (selectedStable) return <StableDetailsPage stable={selectedStable} onShowClasses={handleShowClasses} onSelectTrainer={handleSelectTrainer} />;
        break;
      case Page.CLASSES:
        if (selectedStable) return <ClassesPage stable={selectedStable} onSelectClass={handleSelectClass} onBack={() => handleNavigate(Page.STABLE_DETAILS)} onAddToCart={handleAddToCart} />;
        break;
      case Page.BOOKING:
        if (selectedStable && selectedClass) return <BookingPage bookingData={{ stable: selectedStable, class: selectedClass }} initialBooking={initialBookingDetails} onBook={handleBook} onSelectTrainer={handleSelectTrainer} onAddToCart={handleAddToCart} />;
        break;
      case Page.TRAINER_DETAILS:
        if (selectedTrainer) return <TrainerDetailsPage trainer={selectedTrainer} onBack={() => setCurrentPage(previousPage || Page.STABLES)} />;
        break;
      case Page.CHECKOUT:
        if (currentUser && itemsForCheckout.length > 0) return <CheckoutPage user={currentUser} items={itemsForCheckout} onConfirm={handleConfirmPayment} onEdit={handleEditBooking} />;
        break;
      case Page.CONFIRMATION:
        if (itemsForCheckout.length > 0) return <ConfirmationPage bookedItems={itemsForCheckout} onGoHome={() => handleNavigate(Page.PROFILE, 'sessions')} />;
        break;
      case Page.PROFILE:
        if (currentUser) return <ProfilePage user={currentUser} initialTab={profileTargetTab} sessions={sessions} onCancelSession={handleCancelSession} onUpdateUser={handleUpdateUser} currentPackageName={currentPackageName}/>;
        break;
      case Page.CART: return <CartPage cart={cart} onRemoveFromCart={handleRemoveFromCart} onConfigureItem={handleConfigureCartItem} onCheckout={handleCheckoutFromCart} />;
    }
    setCurrentPage(isAuthenticated ? Page.STABLES : Page.LANDING);
    return null;
  };

  const showHeader = currentPage !== Page.LANDING && currentPage !== Page.LOGIN && currentPage !== Page.SIGNUP;

  return (
    <div className="bg-white">
      {showHeader && <Header isAuthenticated={isAuthenticated} onNavigate={handleNavigate} onNavigateToServices={handleNavigateToServices} onLogout={handleLogout} cartCount={cart.length} />}
      {renderPage()}
    </div>
  );
};

export default App;