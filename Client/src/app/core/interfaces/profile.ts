export interface Profile {
      user: User;
  posts: Post[];
  comments: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  postTitle: string;
  createdOn: string;
}

export interface Post {
  id: number;
  title: string;
  category: string;
  likes: number;
  dislikes: number;
  commentsCount: number;
}

export interface User {
  id: string;
  userName: string;
  email: string;
  role: string;
}