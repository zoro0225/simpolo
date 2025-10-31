import { SIMPOLO_END_POINT } from "../../../Auth/Api/Endpoint";
import { Service } from '../../../common/axiosSetup'
import { WarehousesEntityObject, BinPrintEntityObject } from "./LocationManagerUtils";

export class GetLocations {
    Service: Service
    constructor() {
        this.Service = new Service();
    }

    async GetWarehouseService(GetLocationsEntityObject: any) {         
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetWarehouse_LM', GetLocationsEntityObject)
    }
    async GetLocationsService(GetLocationsEntityObject: any) {         
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/GetLocationManager', GetLocationsEntityObject)
    }
    async CreateLocationsService(CreateLocationsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/UpsertLocation', CreateLocationsEntityObject)
    }
    async DeleteLocationsService(DeleteLocationsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/DeleteLocation', DeleteLocationsEntityObject)
    }
    async GetSingleBinDetailsService(GetSingleBinDetailsEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/Modify_LocationPopup', GetSingleBinDetailsEntityObject)
    }
    async UpdateLocationDetailsBulkService(UpdateLocationDetailsBulkEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/Modify_Locations', UpdateLocationDetailsBulkEntityObject)
    }
    async BinPrintEntityObjectkService(BinPrintEntityObject: BinPrintEntityObject) {
        return await this.Service.autocomplete("", 'LocationManager/GetBinsForPrint', BinPrintEntityObject)
    }
    async SinglePrintService(SinglePrintEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/LocationManager_LabelPrint', SinglePrintEntityObject)
    }
    async BulkPrintService(BulkPrintEntityObject: any) {
        return await this.Service.post(SIMPOLO_END_POINT, 'MasterData/LocationManager_Bulk_LabelPrint', BulkPrintEntityObject)
    }
}
