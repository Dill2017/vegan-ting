import { useQuery, useSuspenseQuery, useMutation } from "@tanstack/react-query";
import type { UseQueryOptions, UseSuspenseQueryOptions, UseMutationOptions } from "@tanstack/react-query";
export class ApiError extends Error {
    status: number;
    statusText: string;
    body: unknown;
    constructor(status: number, statusText: string, body: unknown){
        super(`HTTP ${status}: ${statusText}`);
        this.name = "ApiError";
        this.status = status;
        this.statusText = statusText;
        this.body = body;
    }
}
export interface AnalogiesDescriptionsOut {
    analogies: AnalogyDescriptionOut[];
}
export interface AnalogyDescriptionOut {
    description: string;
    icon: string;
    key: string;
    plural: string;
    singular: string;
}
export interface CO2Analogies {
    car_miles: number;
    flights_london_edinburgh: number;
    smartphone_charges: number;
    total_kg: number;
}
export interface ComparisonRequest {
    items: ComparisonRequestItem[];
}
export interface ComparisonRequestItem {
    food_id: string;
    quantity_kg?: number;
}
export interface FoodComparisonOut {
    items: FoodImpactOut[];
}
export interface FoodImpactOut {
    analogies: ImpactAnalogies;
    food: FoodItemOut;
    quantity_kg: number;
}
export interface FoodItemOut {
    category: string;
    co2_kg_per_kg: number;
    emoji: string;
    id: string;
    land_m2_per_kg: number;
    name: string;
    serving_grams: number;
    source_notes: string;
    water_litres_per_kg: number;
}
export interface FoodListOut {
    items: FoodItemOut[];
}
export interface HTTPValidationError {
    detail?: ValidationError[];
}
export interface ImpactAnalogies {
    co2: CO2Analogies;
    land: LandAnalogies;
    water: WaterAnalogies;
}
export interface LandAnalogies {
    football_pitches: number;
    tennis_courts: number;
    total_m2: number;
}
export interface SourceOut {
    author: string;
    description: string;
    id: string;
    title: string;
    url: string | null;
    year: number;
}
export interface SourcesListOut {
    sources: SourceOut[];
}
export interface ValidationError {
    ctx?: Record<string, unknown>;
    input?: unknown;
    loc: (string | number)[];
    msg: string;
    type: string;
}
export interface VersionOut {
    version: string;
}
export interface WaterAnalogies {
    baths: number;
    kettle_boils: number;
    showers: number;
    total_litres: number;
}
export const listAnalogies = async (options?: RequestInit): Promise<{
    data: AnalogiesDescriptionsOut;
}> =>{
    const res = await fetch("/api/analogies", {
        ...options,
        method: "GET"
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export const listAnalogiesKey = ()=>{
    return [
        "/api/analogies"
    ] as const;
};
export function useListAnalogies<TData = {
    data: AnalogiesDescriptionsOut;
}>(options?: {
    query?: Omit<UseQueryOptions<{
        data: AnalogiesDescriptionsOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useQuery({
        queryKey: listAnalogiesKey(),
        queryFn: ()=>listAnalogies(),
        ...options?.query
    });
}
export function useListAnalogiesSuspense<TData = {
    data: AnalogiesDescriptionsOut;
}>(options?: {
    query?: Omit<UseSuspenseQueryOptions<{
        data: AnalogiesDescriptionsOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useSuspenseQuery({
        queryKey: listAnalogiesKey(),
        queryFn: ()=>listAnalogies(),
        ...options?.query
    });
}
export const compareFoods = async (data: ComparisonRequest, options?: RequestInit): Promise<{
    data: FoodComparisonOut;
}> =>{
    const res = await fetch("/api/compare", {
        ...options,
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...options?.headers
        },
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export function useCompareFoods(options?: {
    mutation?: UseMutationOptions<{
        data: FoodComparisonOut;
    }, ApiError, ComparisonRequest>;
}) {
    return useMutation({
        mutationFn: (data)=>compareFoods(data),
        ...options?.mutation
    });
}
export const listFoods = async (options?: RequestInit): Promise<{
    data: FoodListOut;
}> =>{
    const res = await fetch("/api/foods", {
        ...options,
        method: "GET"
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export const listFoodsKey = ()=>{
    return [
        "/api/foods"
    ] as const;
};
export function useListFoods<TData = {
    data: FoodListOut;
}>(options?: {
    query?: Omit<UseQueryOptions<{
        data: FoodListOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useQuery({
        queryKey: listFoodsKey(),
        queryFn: ()=>listFoods(),
        ...options?.query
    });
}
export function useListFoodsSuspense<TData = {
    data: FoodListOut;
}>(options?: {
    query?: Omit<UseSuspenseQueryOptions<{
        data: FoodListOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useSuspenseQuery({
        queryKey: listFoodsKey(),
        queryFn: ()=>listFoods(),
        ...options?.query
    });
}
export interface GetFoodImpactParams {
    food_id: string;
    quantity_kg?: number;
}
export const getFoodImpact = async (params: GetFoodImpactParams, options?: RequestInit): Promise<{
    data: FoodImpactOut;
}> =>{
    const searchParams = new URLSearchParams();
    if (params?.quantity_kg != null) searchParams.set("quantity_kg", String(params?.quantity_kg));
    const queryString = searchParams.toString();
    const url = queryString ? `/api/foods/${params.food_id}/impact?${queryString}` : `/api/foods/${params.food_id}/impact`;
    const res = await fetch(url, {
        ...options,
        method: "GET"
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export const getFoodImpactKey = (params?: GetFoodImpactParams)=>{
    return [
        "/api/foods/{food_id}/impact",
        params
    ] as const;
};
export function useGetFoodImpact<TData = {
    data: FoodImpactOut;
}>(options: {
    params: GetFoodImpactParams;
    query?: Omit<UseQueryOptions<{
        data: FoodImpactOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useQuery({
        queryKey: getFoodImpactKey(options.params),
        queryFn: ()=>getFoodImpact(options.params),
        ...options?.query
    });
}
export function useGetFoodImpactSuspense<TData = {
    data: FoodImpactOut;
}>(options: {
    params: GetFoodImpactParams;
    query?: Omit<UseSuspenseQueryOptions<{
        data: FoodImpactOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useSuspenseQuery({
        queryKey: getFoodImpactKey(options.params),
        queryFn: ()=>getFoodImpact(options.params),
        ...options?.query
    });
}
export const listSources = async (options?: RequestInit): Promise<{
    data: SourcesListOut;
}> =>{
    const res = await fetch("/api/sources", {
        ...options,
        method: "GET"
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export const listSourcesKey = ()=>{
    return [
        "/api/sources"
    ] as const;
};
export function useListSources<TData = {
    data: SourcesListOut;
}>(options?: {
    query?: Omit<UseQueryOptions<{
        data: SourcesListOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useQuery({
        queryKey: listSourcesKey(),
        queryFn: ()=>listSources(),
        ...options?.query
    });
}
export function useListSourcesSuspense<TData = {
    data: SourcesListOut;
}>(options?: {
    query?: Omit<UseSuspenseQueryOptions<{
        data: SourcesListOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useSuspenseQuery({
        queryKey: listSourcesKey(),
        queryFn: ()=>listSources(),
        ...options?.query
    });
}
export const version = async (options?: RequestInit): Promise<{
    data: VersionOut;
}> =>{
    const res = await fetch("/api/version", {
        ...options,
        method: "GET"
    });
    if (!res.ok) {
        const body = await res.text();
        let parsed: unknown;
        try {
            parsed = JSON.parse(body);
        } catch  {
            parsed = body;
        }
        throw new ApiError(res.status, res.statusText, parsed);
    }
    return {
        data: await res.json()
    };
};
export const versionKey = ()=>{
    return [
        "/api/version"
    ] as const;
};
export function useVersion<TData = {
    data: VersionOut;
}>(options?: {
    query?: Omit<UseQueryOptions<{
        data: VersionOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useQuery({
        queryKey: versionKey(),
        queryFn: ()=>version(),
        ...options?.query
    });
}
export function useVersionSuspense<TData = {
    data: VersionOut;
}>(options?: {
    query?: Omit<UseSuspenseQueryOptions<{
        data: VersionOut;
    }, ApiError, TData>, "queryKey" | "queryFn">;
}) {
    return useSuspenseQuery({
        queryKey: versionKey(),
        queryFn: ()=>version(),
        ...options?.query
    });
}
