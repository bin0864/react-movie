export type Todo={
    id : number;
    title : string;
    rating : number;
    poster : string;
    isDone : boolean;
    content : string;
    date : number;
    watchedDate : boolean
}

export type TodoUpdate=Partial<Omit<Todo,"id">>