import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../axiosSetup";
import { TenantDropdownEntityObject } from './../../../Modules/mMaterialManagement/MaterialType/MaterialTypeUtils';
import { ContainerDataEntityObject 
} from './../../../Modules/mMaterialManagement/ContainerManagement/ContainerManagementUtils';
export class Adminstration {
    Service : Service;
    constructor(){
        this.Service= new Service();
    }
    async GetWarehouseService(GetContainerDataEntityObject:ContainerDataEntityObject){
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetWHDropdown_User',GetContainerDataEntityObject)
    }
}