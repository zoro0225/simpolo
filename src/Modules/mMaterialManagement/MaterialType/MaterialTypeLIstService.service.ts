import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import { SaveUpdateMaterialTypeEntityObject } from './MaterialTypeUtils'
export class MaterialTypeService {
    Service: Service
    constructor() {
        this.Service = new Service();
    }
    async getMaterialTypeListService(getMaterialTypeListEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Administration/GetMaterialType', getMaterialTypeListEntityObject)
    }
    async SaveUpdateMaterialTypeService(SaveUpdateMaterialTypeEntityObject: SaveUpdateMaterialTypeEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Administration/UpsertMaterialType', SaveUpdateMaterialTypeEntityObject)
    }
    async DeleteMaterialTypeService(DeleteMaterialTypeEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Administration/DeleteMaterialType', DeleteMaterialTypeEntityObject)
    }
}