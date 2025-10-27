export interface IComment {
     id: number;
  content: string;
  authorName: string;
  createdOn: string;
}

export interface IReaction{
    likes: number;
    dislikes: number;
}