export interface Ipost {
  items: Item[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}



export interface Item {
  id: number;
  title: string;
  content: string;
  authorName: string;
  categoryName: string;
  tags: any[];
  status: number;
  createdOn: string;
}