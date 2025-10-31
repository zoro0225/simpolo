import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from "../../../common/axiosSetup";
import {
    WarehouseListEntityObject,
    DockListEntityObject,
    ZoneListEntityObject,
    DeleteZoneinfoEntityObject,
    SaveUpdateDockinfoEntityObject,
    SaveUpdateZoneinfoEntityObject,
    SaveUpdateWarehouseInfoEntityObject
} from './NewWarehouseUtils'

export class NewWarehouseService {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async SaveUpdateWarehouseService(SaveUpdateWarehouseInfoEntityObject: SaveUpdateWarehouseInfoEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Account/UpsertWarehouse', SaveUpdateWarehouseInfoEntityObject)
    }
    async getDockListService(DockListEntityObject: DockListEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Common/GetDockList', DockListEntityObject)
    }
    async getZoneListService(ZoneListEntityObject: ZoneListEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Common/GetZoneList', ZoneListEntityObject)
    }
    async SaveUpdateDockinfo(SaveUpdateDockinfoEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Account/UpsertDock', SaveUpdateDockinfoEntityObject)
    }
    async SaveUpdateZoneinfo(SaveUpdateZoneinfoEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Account/UpsertZone', SaveUpdateZoneinfoEntityObject)
    }
    async DeleteZoneinfoService(DeleteZoneinfoEntityObject: DeleteZoneinfoEntityObject) {
        return await this.Service.post(SIMPOLO_END_POINT, 'Account/DeleteZone', DeleteZoneinfoEntityObject)
    }
    async SaveQRCodeService (SaveQRCodeEntityObject:any) {
         return await this.Service.post("",'Account/GetBarcodeLabelType',SaveQRCodeEntityObject)
    }
}

