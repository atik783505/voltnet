// ─── Station ──────────────────────────────────────────────────────────────────

export interface StationInput {
    _id?: string;
    name: string;
    title: string;
    location: string;
    images: string[];
    pricing: number;
    description: string;
    shortDescription: string;
    powerOutput: number;
    connectorType: string;
    accessType: 'Public' | 'Private';
    amenities: string[];
    status: 'active' | 'inactive';
    availabilityStatus?: 'available' | 'busy' | 'unavailable' | 'maintenance';
    // Station request / approval fields
    approvalStatus?: 'pending' | 'approved' | 'rejected';
    companyId?: string;
    companyEmail?: string;
    companyName?: string;
    rejectionReason?: string;
    createdAt?: string;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'company' | 'driver';

export interface UserInput {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: UserRole;
    isBlocked: boolean;
    companyName?: string;
    registrationNo?: string;
    createdAt: string;
    updatedAt: string;
}

// better-auth session user — role is an extra field not in the base User type
export interface SessionUser {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    role: UserRole;
    companyName?: string;
    registrationNo?: string;
    isBlocked?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

// ─── Booking ──────────────────────────────────────────────────────────────────

export interface StationDetails {
    _id?: string;
    name?: string;
    location?: string;
    connectorType?: string;
}

export interface Booking {
    _id: string;
    userEmail: string;
    stationId: string;
    stationDetails?: StationDetails;
    bookingDate: string;
    duration: number;
    connectorType: string;
    totalAmount: number;
    energyDelivered?: number;
    status?: 'upcoming' | 'completed' | 'cancelled';
    paymentStatus?: string;
    commissionAmount?: number;
    stationPayout?: number;
    createdAt?: string;
    updatedAt?: string;
}

// ─── Transaction ──────────────────────────────────────────────────────────────

export interface Transaction {
    _id: string;
    transactionId?: string;
    userEmail: string;
    stationId?: string;
    stationDetails?: StationDetails;
    amount?: number;
    totalAmount?: number;
    paymentMethod?: string;
    paymentStatus?: 'PENDING' | 'Paid' | 'Successful' | 'Pending' | 'Failed' | 'CANCELLED';
    commissionAmount?: number;
    stationPayout?: number;
    bookingDate?: string;
    createdAt?: string;
    updatedAt?: string;
}

// ─── API Response wrappers ────────────────────────────────────────────────────

export interface ApiListResponse<T> {
    success: boolean;
    data: T[];
    message?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}

export interface PaginationInfo {
    currentPage: number;
    limit: number;
    totalItems: number;
    totalPages: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: PaginationInfo;
}

// ─── Recharts data shapes ────────────────────────────────────────────────────

export interface RoleCount {
    [role: string]: number;
}

export interface StatusCount {
    [status: string]: number;
}

export interface ChartDataPoint {
    name: string;
    value: number;
}

export interface StationChartPoint {
    name: string;
    Pricing: number;
    Power: number;
}

export interface DriverChartPoint {
    name: string;
    Cost: number;
    Energy: number;
}
