import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchCamperById, fetchCampers, fetchReviews, queryKeys } from "./api/api";
import { CamperFilters } from "@/types/camper";

export const useCamper = (camperId: string) => {
    return useQuery({
        queryKey: queryKeys.camper(camperId),
        queryFn: () => fetchCamperById(camperId),
        enabled: !!camperId,
    });
};

export const useCampers = (filters: CamperFilters) => {
    return useInfiniteQuery({
        queryKey: queryKeys.campers(filters),

        queryFn: ({ pageParam = 1 }) =>
            fetchCampers({
                pageParam,
                filters,
            }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.totalPages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
};

export const useReviews = (camperId: string) => {
    return useQuery({
        queryKey: ["reviews", camperId],
        queryFn: () => fetchReviews(camperId),
        enabled: !!camperId,
    });
}