export type User = {
    email: string;
    name: string;
    phone: string;
    password: string;
    theme: "light" | "dark";
};

export type Task = {
    id: number;
    title: string;
    description: string;
    weight: number;
    dueDate: Date | null;
    doneDate: Date | null;
    creationDate: Date;
    assignedTo: string | null;
};
