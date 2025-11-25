import { IInfo, IUser } from "@/types";


export interface IGeneralResponse<T, U> {
    results:T,
    info: U
}

export interface IUserResponse extends IGeneralResponse<IUser[], IInfo> {}