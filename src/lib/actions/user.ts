'use server'

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

const getErrorMessage = (error: unknown, fallback: string): string => {
    if (error instanceof Error) return error.message;
    return fallback;
};

export const toggleUserBlockAction = async (id: string, isBlocked: boolean) => {
    try {
        const res = await serverMutation(`/api/users/${id}/block`, { isBlocked }, 'PATCH');
        revalidatePath('/dashboard/admin/manage-users');
        return { success: true, data: res };
    } catch (error: unknown) {
        console.error("Toggle Block Action error:", error);
        return { success: false, message: getErrorMessage(error, "Failed to update user status") };
    }
}
