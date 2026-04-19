import { BookingRequest, CamperDetail, CamperFilters, CampersResponse, Review } from "@/types/camper";

export const BASE_URL = "https://campers-api.goit.study";

export async function createBooking(
    camperId: string,
    data: BookingRequest
): Promise<void> {
    return apiFetch(`/campers/${camperId}/booking-requests`, {
        method: "POST",
        body: JSON.stringify(data),
    });
}

type FetchCampersParams = {
    pageParam?: number;
    filters?: CamperFilters;
};

export async function fetchCampers({
    pageParam = 1,
    filters,
}: FetchCampersParams): Promise<CampersResponse> {
    const params = new URLSearchParams();

    params.set("page", String(pageParam));
    params.set("perPage", "4");

    if (filters?.location) params.set("location", filters.location);
    if (filters?.form) params.set("form", filters.form);
    if (filters?.engine) params.set("engine", filters.engine);
    if (filters?.transmission) params.set("transmission", filters.transmission);

    return apiFetch<CampersResponse>(`/campers?${params.toString()}`);
}

export async function fetchCamperById(
    camperId: string
): Promise<CamperDetail> {
    return apiFetch<CamperDetail>(`/campers/${camperId}`);
}

export const fetchReviews = (camperId: string) => {
    return apiFetch<Review[]>(`/campers/${camperId}/reviews`);
};

export const queryKeys = {
    campers: (filters: CamperFilters) => ["campers", filters] as const,
    camper: (camperId: string) => ["camper", camperId] as const,
}; 


export async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
        },
    });

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    return response.json();
}



