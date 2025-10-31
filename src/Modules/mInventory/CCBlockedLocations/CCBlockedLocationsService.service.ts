import { Service } from "../../../common/axiosSetup";
import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint"
export class GetBlockedLocations{
    Service:Service
    constructor(){
        this.Service= new Service();
    }
    async GetBlockedLocationsService(BlockedLocationsEntityObject: any){
        return await this.Service.post(SIMPOLO_END_POINT,"HouseKeeping/GetCCBlockedLocations",BlockedLocationsEntityObject)
    }
    async GetBlockedLocationsAutoCompleteService(BlockedLocationsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, "HouseKeeping/GetCCBlockedLocations", BlockedLocationsEntityObject)
    }
}