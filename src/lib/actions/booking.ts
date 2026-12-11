'use server'

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

const getErrorMessage = (error: unknown, fallback: string): string => {
    if (error instanceof Error) return error.message;
    return fallback;
};

// The server identifies the user from the session and calculates the
// total itself from the station price — the client never sends an amount.
export const createBookingAction = async (data: {
    stationId: string;
    duration: number;
    bookingDate: string;
    connectorType: string;
    paymentMethod?: string;
}) => {
    try {
        const res = await serverMutation('/api/bookings', data, 'POST');
        revalidatePath('/dashboard/bookings');
        revalidatePath('/dashboard/history');
        revalidatePath(`/stations/${data.stationId}`);
        return { success: true, data: res };
    } catch (error: unknown) {
        console.error("Create Booking Action error:", error);
        return { success: false, message: getErrorMessage(error, "Failed to book session") };
    }
}

export const cancelBookingAction = async (bookingId: string, stationId?: string) => {
    try {
        const res = await serverMutation(`/api/bookings/${bookingId}/cancel`, {}, 'PATCH');
        revalidatePath('/dashboard/bookings');
        revalidatePath('/dashboard/history');
        if (stationId) revalidatePath(`/stations/${stationId}`);
        return { success: true, data: res };
    } catch (error: unknown) {
        console.error("Cancel Booking Action error:", error);
        return { success: false, message: getErrorMessage(error, "Failed to cancel booking") };
    }
}
