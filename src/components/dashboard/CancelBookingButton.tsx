"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cancelBookingAction } from "@/lib/actions/booking";

export default function CancelBookingButton({ bookingId }: { bookingId: string }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const onCancel = async () => {
        if (!window.confirm("Cancel this booking? The slot will become free for others.")) return;
        setBusy(true);
        const result = await cancelBookingAction(bookingId);
        setBusy(false);
        if (result.success) {
            router.refresh();
        } else {
            alert(result.message || "Could not cancel this booking.");
        }
    };

    return (
        <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 disabled:opacity-50 px-2.5 py-1 rounded-md transition cursor-pointer"
        >
            {busy && <Loader2 size={12} className="animate-spin" />}
            Cancel
        </button>
    );
}
