import { Routes } from "@angular/router";

export const routes: Routes = [
    // Home route
    {
        path: "",
        pathMatch: "full",
        loadComponent: async () => {
            return (await import("./home/home")).Home;
        },
        title: "Home | Hauskommando 4",
    },
    {
        path: "home",
        loadComponent: async () => {
            return (await import("./home/home")).Home;
        },
        title: "Home | Hauskommando 4",
    },
];
