import { useState, useEffect } from "react";
import api from "../api/axois";
import { showSuccess, showError, showInfo, showWarning } from "../utils/toast";

export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchUsers() {
            setIsLoading(true);
            try {
                showInfo("Fetching users...");

                const response = await api.get("/users");

                setUsers(response.data);

                showSuccess("Users fetched successfully");

            } catch (error) {
                showError("Failed to fetch users");
                console.log(error);
            } finally {
                setIsLoading(false);

            }
        }

        fetchUsers();
    }, []);
    return { users, isLoading };
};