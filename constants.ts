import { Stable, Service, Class, Trainer, Horse, User, Session } from './types';

export const MOCK_TRAINERS: Trainer[] = [
  { id: 1, name: 'Monty Roberts', specialty: 'Natural Horsemanship Expert', bio: ["Gentle 'Join-Up' method", "Works with wild & racehorses"], rating: 5, reviews: 120, image: 'https://picsum.photos/seed/trainer1/300/200' },
  { id: 2, name: 'Clinton Anderson', specialty: 'Western Riding Specialist', bio: ["Step-by-step approach", "Focuses on respect & control"], rating: 4, reviews: 98, image: 'https://picsum.photos/seed/trainer2/300/200' },
  { id: 3, name: 'Pat Parelli', specialty: 'Natural Horsemanship Leader', bio: ["Emphasizes horse-rider trust", "Uses the 7-game method"], rating: 5, reviews: 110, image: 'https://picsum.photos/seed/trainer3/300/200' },
  { id: 4, name: 'Julie Goodnight', specialty: 'General Horsemanship', bio: ["Focuses on rider confidence", "Excellent for beginners"], rating: 4, reviews: 85, image: 'https://picsum.photos/seed/trainer4/300/200' },
];

export const MOCK_HORSES: Horse[] = [
  { id: 1, name: 'Arabian Horse' },
  { id: 2, name: 'Thunder' },
  { id: 3, name: 'Spirit' },
  { id: 4, name: 'Shadowfax' },
];

export const MOCK_SERVICES: Service[] = [
  { id: 1, title: 'Grooming Services', description: 'Professional horse care services including brushing, hoof cleaning, and coat maintenance to ensure your horse stays healthy and well-groomed.', image: 'https://picsum.photos/seed/service1/400/300' },
  { id: 2, title: 'Effective Programs', description: 'Tailored training and riding programs designed to enhance the skills of both beginners and advanced riders, ensuring effective learning and progress.', image: 'https://picsum.photos/seed/service2/400/300' },
  { id: 3, title: 'Horses Selection', description: 'Assistance in choosing the perfect horse based on skill level, riding goals, and personal preferences, ensuring a great match between rider and horse.', image: 'https://picsum.photos/seed/service3/400/300' },
  { id: 4, title: 'Professional Trainer', description: 'Expert trainers with years of experience in horse riding, offering lessons and guidance to improve riding techniques and horse handling skills.', image: 'https://picsum.photos/seed/service4/400/300' },
  { id: 5, title: 'Best Horse Riding', description: 'High-quality horse riding experiences with well-trained horses and excellent facilities, ensuring a safe and enjoyable ride for all skill levels.', image: 'https://picsum.photos/seed/service5/400/300' },
  { id: 6, title: 'Satisfaction Guarantee', description: 'Commitment to providing top-notch services, ensuring that every rider enjoys a fulfilling and satisfying experience in a safe and professional environment.', image: 'https://picsum.photos/seed/service6/400/300' },
];

export const MOCK_CLASSES: Class[] = [
  { id: 1, name: 'Beginner Riding Course', price: 292, image: 'https://picsum.photos/seed/class1/400/300', description: 'Learn the basics of horse riding in a safe and friendly environment.' },
  { id: 2, name: 'Dressage Classes', price: 456, image: 'https://picsum.photos/seed/class2/400/300', description: 'Master the art of dressage with our experienced trainers.' },
  { id: 3, name: 'Show Jumping Lessons', price: 399, image: 'https://picsum.photos/seed/class3/400/300', description: 'Learn to jump obstacles with confidence and skill.' },
  { id: 4, name: 'Equitation Classes', price: 253, image: 'https://picsum.photos/seed/class4/400/300', description: 'Improve your riding posture and technique.' },
  { id: 5, name: 'Trail Riding Lessons', price: 673, image: 'https://picsum.photos/seed/class5/400/300', description: 'Enjoy scenic trails while learning to handle your horse in open spaces.' },
  { id: 6, name: 'Western Riding Classes', price: 445, image: 'https://picsum.photos/seed/class6/400/300', description: 'Experience the style and techniques of Western riding.' },
];

export const MOCK_STABLES: Stable[] = [
  { id: 1, name: 'Algadria Stable', logo: 'https://picsum.photos/seed/logo1/100/100', rating: 4, services: MOCK_SERVICES, classes: MOCK_CLASSES, trainers: MOCK_TRAINERS, horses: MOCK_HORSES },
  { id: 2, name: 'Equestrian Academy School', logo: 'https://picsum.photos/seed/logo2/100/100', rating: 5, services: MOCK_SERVICES, classes: MOCK_CLASSES, trainers: MOCK_TRAINERS, horses: MOCK_HORSES },
  { id: 3, name: 'Dar Saad Stable', logo: 'https://picsum.photos/seed/logo3/100/100', rating: 4, services: MOCK_SERVICES, classes: MOCK_CLASSES, trainers: MOCK_TRAINERS, horses: MOCK_HORSES },
];

export const MOCK_USER: User = {
  id: 1,
  name: '',
  firstName: '',
  lastName: '',
  email: '',
  birthday: '',
  gender: 'Other',
  phone: ''
};

export const MOCK_SESSIONS: Session[] = [
    // Pre-existing used sessions for demonstration
    { id: 6, date: 'Mon 2 April', status: 'used', title: 'First Session' },
    { id: 7, date: 'Thu 5 April', status: 'used', title: 'Second Session' },
    { id: 8, date: 'Sun 8 April', status: 'used', title: 'Third Session' },
    // Pre-existing remaining sessions for demonstration
    { id: 9, date: 'Sun 17 April', status: 'remaining', title: 'Fourth Session' },
    { id: 10, date: 'Wed 20 April', status: 'remaining', title: 'Beginner Riding Course' },
    { id: 11, date: 'Sat 23 April', status: 'remaining', title: 'Dressage Classes' },
];

export const MOCK_FEEDBACK: { [key: string]: string } = {
  'First Session': 'Good start, focus on your posture.',
  'Second Session': 'Improving control, keep up the great work.',
  'Third Session': 'Great progress! Work on your jumping technique.',
  'Fourth Session': 'Excellent handling of the horse today.',
  'Beginner Riding Course': 'You have a natural talent for this!',
  'Dressage Classes': 'Your form is impeccable.'
};