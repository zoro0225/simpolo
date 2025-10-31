import { makeObservable, observable ,action} from "mobx";
import { MGroupService } from "./MGroupMasterService.service";
import { GetMGroupMasterDataEntityObject } from './MGroupMasterUtils'
export class MGroupServiceStore extends MGroupService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public MGroupMastereData : any =[]
    @action('Get the CreateStorage in page load')
    async GetMGroupMasterDataStore(GetMGroupMasterDataEntityObject:any){
        const res: any = await this.getMGroupMasterDataService(GetMGroupMasterDataEntityObject);
        var MaterialGroupListdata =JSON.parse(res.data.result)
        if (res.status === 200) {
            for(var i = 0; i < MaterialGroupListdata.length; i++) {
                MaterialGroupListdata[i].IsActive = MaterialGroupListdata[i].IsActive === true ? 'true': 'false'
            }
            let filteredData = MaterialGroupListdata.filter((value:any) => 
                value.CycleCountName === GetMGroupMasterDataEntityObject.searchText
            )
            return filteredData ? MaterialGroupListdata : filteredData;
        }
        }

   
    // @action('Save and update the data in page load')
    // async SaveandupdateMasterData(getSaveandupdateGroupMasterEntityObject:any){
    //     const res:any=await this.saveandupdateGroupMasterData(getSaveandupdateGroupMasterEntityObject)
    //     var getData=JSON.parse(res.data.entityObject.result)
    //     if(res.status===200){
    //         this.MGroupMastereData = getData
    //     }
    // }

 }
export const  MGroupServiceStoreCreation= new MGroupServiceStore();