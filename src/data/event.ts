export const EVENT = {
  name: 'Rishav Sahasrapad',
  date: '15 December 2026',
  time: '10AM',
  place: 'Vididillu function hall, Rajahmundry',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Vididillu%20function%20hall%2C%20Rajahmundry',
  hosts: 'Poripireddy Tagore & Sridevi',
  /** Card matter under “You're Invited!” — leads into hero name once */
  inviteRoar: 'A little roar, a lot of joy!',
  inviteOne: 'Our little explorer is turning ONE!',
  inviteLead:
    'Join us for a fun-filled jungle celebration as we celebrate the 1st Birthday of',
  /** Legacy short line (unused on main card; kept for alternate heroes) */
  tagline: 'Our little explorer is turning ONE!',
} as const

export const ANIMAL_PHOTOS = [
  { id: 'lion', src: '/animals/photos/lion.jpg', label: 'Lion', caption: 'King of the party' },
  { id: 'elephant', src: '/animals/photos/elephant.jpg', label: 'Elephant', caption: 'Gentle giant' },
  { id: 'monkey', src: '/animals/photos/monkey.jpg', label: 'Monkey', caption: 'Tree acrobat' },
  { id: 'tiger', src: '/animals/photos/tiger.jpg', label: 'Tiger', caption: 'Stripe star' },
  { id: 'giraffe', src: '/animals/photos/giraffe.jpg', label: 'Giraffe', caption: 'Tall friend' },
  { id: 'parrot', src: '/animals/photos/parrot.jpg', label: 'Parrot', caption: 'Color splash' },
  { id: 'zebra', src: '/animals/photos/zebra.jpg', label: 'Zebra', caption: 'Pattern play' },
] as const

export const ANIMAL_VIDEOS = [
  { id: 'lion', src: '/animals/videos/lion.mp4', poster: '/animals/photos/lion.jpg', label: 'Lion' },
  { id: 'elephant', src: '/animals/videos/elephant.mp4', poster: '/animals/photos/elephant.jpg', label: 'Elephant' },
  { id: 'monkey', src: '/animals/videos/monkey.mp4', poster: '/animals/photos/monkey.jpg', label: 'Monkey' },
  { id: 'parrot', src: '/animals/videos/parrot.mp4', poster: '/animals/photos/parrot.jpg', label: 'Parrot' },
] as const
