import { makeObservable, observable, action } from "mobx";
import { GetLocations } from './LocationManagerService.service';

export class GetLocationsStore extends GetLocations{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public GetLocationsList: any= []

    @action('Get the Location in page load')
    async GetLocationsStore(GetLocationsEntityObject: any){
        const res: any = await this.GetLocationsService(GetLocationsEntityObject);
        var getData= JSON.parse(res.data.result)
        if (res.status ===200){
            return getData
        }
    }
    @action('Delete Bin Details')
    async DeleteLocationsStore(DeleteLocationsEntityObject: any){
        const res: any = await this.DeleteLocationsService(DeleteLocationsEntityObject);
         var getData= JSON.parse(res.data.entityObject.result)
        if (res.status ===200){
            this.GetLocationsList = getData;
        }
    }
    @action('Get Single Bin Details')
    async GetSingleBinDetailsStore(GetSingleBinDetailsEntityObject: any){
        const res: any = await this.GetSingleBinDetailsService(GetSingleBinDetailsEntityObject);
         var getData= JSON.parse(res.data.entityObject.result)
        if (res.status ===200){
           return getData;
        }
    }
    @action('Single and Bulk Bin Details Update')
    async UpdateLocationDetailsBulkStore(UpdateLocationDetailsBulkEntityObject: any){
        const res: any = await this.UpdateLocationDetailsBulkService(UpdateLocationDetailsBulkEntityObject);
         var getData= JSON.parse(res.data.entityObject.result)
        if (res.status ===200){
           return getData;
        }
    }
    
}
export const  LocationsList = new GetLocationsStore();