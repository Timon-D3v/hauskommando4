import { Injectable } from "@angular/core";

@Injectable({
    providedIn: "root",
})
export class AuthService {
    getActiveUser(): string {
        return "User 1";
    }

    getAllUsers(): string[] {
        return ["User 1", "User 2", "User 3", "User 4"];
    }
}
