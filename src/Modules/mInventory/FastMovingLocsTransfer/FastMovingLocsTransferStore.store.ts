import { action, makeObservable, observable } from "mobx";
import { FastMovingLocsTransferService } from "./FastMovingLocsTransferService.service";

export class FastMovingLocsTransferStore extends FastMovingLocsTransferService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public FastMovingLocsTransferList: any = [];
 
    @action('get all Material Transfer data')
    async getFastMovingLocsTransferStore(FastMovingLocsTransferEntityObject: any) {
        const res: any = await this.getFastMovingLocsTransferService(FastMovingLocsTransferEntityObject);
        var Getdata = JSON.parse(res.data.result).Table;   
        this.FastMovingLocsTransferList = Getdata;
    }
}

export const FastMovingLocsTransferStoreCreation = new FastMovingLocsTransferStore();