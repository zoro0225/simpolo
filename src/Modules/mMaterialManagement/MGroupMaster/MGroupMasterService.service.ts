import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { GetMGroupMasterDataEntityObject,
    SaveMGroupMasterDataEntityObject  
} from './MGroupMasterUtils'
export class MGroupService{
    Service:Service;
    constructor(){
        this.Service=new Service();
    }
    async getMGroupMasterDataService(GetMGroupMasterDataEntityObject:GetMGroupMasterDataEntityObject){
        return await this.Service.post(SIMPOLO_END_POINT,'Administration/GetMaterialGroup',GetMGroupMasterDataEntityObject)
    }
    async saveandupdateGroupMasterData(SaveMGroupMasterDataEntityObject:SaveMGroupMasterDataEntityObject){
        return await this.Service.post(SIMPOLO_END_POINT,'Administration/UpsertMaterialGroup',SaveMGroupMasterDataEntityObject)
    }
    async DeleteGroupMasterData(DeleteGroupMasterEntityObject:any){
        return await this.Service.post(SIMPOLO_END_POINT,'Administration/DeleteMaterialGroup',DeleteGroupMasterEntityObject)
    }    
}