import { Car, GetCarsParams, GetCarsResponse } from "@/types/cars";
import { serverApi } from "./serverConfig";

export async function getAllCars(userParams:GetCarsParams) {
    const params = {
        ...userParams,
    };

    const result = await serverApi.get<GetCarsResponse>('/public/cars', { params });

    return result.data;
}

export async function getCarId(carId:string) {
    const result = await serverApi.get<{
        item: Car,
    }>(`/public/cars/${carId}`)

    return result.data;
}