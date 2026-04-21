export interface Movie {
  id?: string;
  title: string;
  origin_name?: string;
  content?: string;
  type?: string;
  status?: string;
  thumb_url?: string;
  poster_url?: string;
  trailer_url?: string;
  time?: string;
  episode_current?: string;
  episode_total?: string;
  quality?: string;
  lang?: string;
  slug: string;
  year?: number;
  view?: number;
  actor?: string[];
  director?: string[];
  category?: { name: string; slug: string }[];
  country?: { name: string; slug: string }[];
  episodes?: any[];
  updatedAt?: string;
}

export interface Comment {
  id?: string;
  filmId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  votes: number;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  email: string;
  role: 'admin' | 'user';
}
