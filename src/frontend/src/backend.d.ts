import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
import type { ExternalBlob } from "@caffeineai/object-storage";
export type { ExternalBlob } from "@caffeineai/object-storage";
export interface AdminUser {
    username: string;
    createdAt: bigint;
    role: AdminRole;
    passwordHash: string;
}
export interface GalleryPhoto {
    id: bigint;
    sortOrder: bigint;
    createdAt: bigint;
    caption: string;
    category: string;
    image: ExternalBlob;
}
export interface MenuCategory {
    id: bigint;
    sortOrder: bigint;
    name: string;
}
export interface Reservation {
    id: bigint;
    status: ReservationStatus;
    date: string;
    name: string;
    createdAt: bigint;
    time: string;
    notes: string;
    phone: string;
    guests: bigint;
}
export interface InquiryInput {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface AdminSession {
    token: string;
    expiresAt: bigint;
    username: string;
    role: AdminRole;
}
export interface MenuItemInput {
    categoryId: bigint;
    sortOrder: bigint;
    name: string;
    isAvailable: boolean;
    description: string;
    image?: ExternalBlob;
    price: bigint;
}
export interface MenuItem {
    id: bigint;
    categoryId: bigint;
    sortOrder: bigint;
    name: string;
    isAvailable: boolean;
    description: string;
    image?: ExternalBlob;
    price: bigint;
}
export interface SiteSettings {
    tagline: string;
    instagramUrl: string;
    googleMapsUrl: string;
    whatsappNumber: string;
    enableGallery: boolean;
    address: string;
    openingHours: string;
    enableReservations: boolean;
    enableReviews: boolean;
    brandName: string;
    phone: string;
    facebookUrl: string;
}
export interface GalleryPhotoInput {
    sortOrder: bigint;
    caption: string;
    category: string;
    image: ExternalBlob;
}
export interface Inquiry {
    id: bigint;
    status: InquiryStatus;
    name: string;
    createdAt: bigint;
    email: string;
    message: string;
    phone: string;
}
export interface AnalyticsOverview {
    totalReservations: bigint;
    galleryPhotoCount: bigint;
    pendingReviews: bigint;
    totalReviews: bigint;
    menuItemCount: bigint;
    totalInquiries: bigint;
}
export interface ReviewInput {
    name: string;
    text: string;
    rating: bigint;
    photo?: ExternalBlob;
}
export interface Review {
    id: bigint;
    status: ReviewStatus;
    name: string;
    createdAt: bigint;
    text: string;
    rating: bigint;
    photo?: ExternalBlob;
}
export interface ReservationInput {
    date: string;
    name: string;
    time: string;
    notes: string;
    phone: string;
    guests: bigint;
}
export enum AdminRole {
    admin = "admin",
    staff = "staff"
}
export enum InquiryStatus {
    new_ = "new",
    read = "read",
    replied = "replied"
}
export enum ReservationStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum ReviewStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export interface backendInterface {
    addGalleryPhoto(photo: GalleryPhotoInput): Promise<void>;
    addMenuCategory(name: string, sortOrder: bigint): Promise<void>;
    addMenuItem(item: MenuItemInput): Promise<void>;
    adminLogin(username: string, password: string): Promise<AdminSession | null>;
    adminLogout(token: string): Promise<void>;
    createAdminUser(username: string, passwordHash: string, role: AdminRole): Promise<void>;
    deleteAdminUser(username: string): Promise<void>;
    deleteGalleryPhoto(id: bigint): Promise<void>;
    deleteInquiry(id: bigint): Promise<void>;
    deleteMenuCategory(id: bigint): Promise<void>;
    deleteMenuItem(id: bigint): Promise<void>;
    deleteReservation(id: bigint): Promise<void>;
    deleteReview(id: bigint): Promise<void>;
    getAnalyticsOverview(): Promise<AnalyticsOverview>;
    getGalleryPhotosByCategory(category: string): Promise<Array<GalleryPhoto>>;
    getMenuItem(id: bigint): Promise<MenuItem | null>;
    getMenuItemsByCategory(categoryId: bigint): Promise<Array<MenuItem>>;
    getSiteSettings(): Promise<SiteSettings>;
    listAdminUsers(): Promise<Array<AdminUser>>;
    listApprovedReviews(): Promise<Array<Review>>;
    listGalleryPhotos(): Promise<Array<GalleryPhoto>>;
    listInquiries(): Promise<Array<Inquiry>>;
    listMenuCategories(): Promise<Array<MenuCategory>>;
    listMenuItems(): Promise<Array<MenuItem>>;
    listReservations(): Promise<Array<Reservation>>;
    listReviews(): Promise<Array<Review>>;
    searchMenuItems(searchQuery: string): Promise<Array<MenuItem>>;
    submitInquiry(input: InquiryInput): Promise<bigint>;
    submitReservation(input: ReservationInput): Promise<bigint>;
    submitReview(input: ReviewInput): Promise<bigint>;
    updateInquiryStatus(id: bigint, status: InquiryStatus): Promise<void>;
    updateMenuCategory(id: bigint, name: string, sortOrder: bigint): Promise<void>;
    updateMenuItem(id: bigint, item: MenuItemInput): Promise<void>;
    updateReservationStatus(id: bigint, status: ReservationStatus): Promise<void>;
    updateReviewStatus(id: bigint, status: ReviewStatus): Promise<void>;
    updateSiteSettings(settings: SiteSettings): Promise<void>;
    validateAdminSession(token: string): Promise<AdminSession | null>;
}
