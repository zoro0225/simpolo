import { action, makeObservable, observable } from "mobx";
import { GetBlockedLocations } from "./CCBlockedLocationsService.service";

export class GetBlockedLocationsStore extends GetBlockedLocations{
    constructor () {
        super();
        makeObservable(this);
    }
    @observable
    public BlockedLocations: any = [];

    @action('Get Blocked Locations Data')
    async GetBlockedLocationStore(BlockedLocationsEntityObject : any) {
        const res: any = await this.GetBlockedLocationsService(BlockedLocationsEntityObject);
        var tempData = JSON.parse(res.data.result);
        this.BlockedLocations = tempData.Table;
        return tempData.Table1;
    }
}
export const GetBlockedLocationStoreCreation = new GetBlockedLocationsStore();
