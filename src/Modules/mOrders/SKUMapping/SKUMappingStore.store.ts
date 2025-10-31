import { action, makeObservable, observable } from "mobx";
import { SKUMappingService } from './SKUMappingService.service';
import { IMaterialMaster } from "./SKUMappingUtils";

export class SKUMappingStore extends SKUMappingService {
    constructor() {
        super();
        makeObservable(this);
    }

    @observable
    public UnmappedSKUList: IMaterialMaster[] = [];

    @action('get all Material data')
    async getUnmappedSKUListStore(MaterialMasterEntityObject: any) {
        const res: any = await this.getUnmappedSKUListService(MaterialMasterEntityObject);
        var UnmappedSKUsData = JSON.parse(res.data.result);
        if (res.status === 200) {
            if (UnmappedSKUsData) {
                this.UnmappedSKUList = UnmappedSKUsData.Table;
                return UnmappedSKUsData.Table.length
            }
            else {
                this.UnmappedSKUList = []
                return 0;
            }
        }
    }
    @action('get Export data')
    async getMaterialMasterStoreExport(MaterialMasterEntityObject: any) {
        const res: any = await this.getUnmappedSKUListService(MaterialMasterEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "SKU": getData[i].SKU,
                    "Description": getData[i].Desc,
                    "Material Type": getData[i].MType,
                    "Material Group": getData[i].Mgroup,
                    "Tenant Code": getData[i].TenantCode,
                    "BUoM": getData[i].UoM,
                    "Weight (KGs)": getData[i].Weight,
                    "Zone":""
                })
            }
        }
        return tempData;
    }
    @action('Save Unmapped SKUs data')
    async SaveUnMappedSKUStore(SaveUnMappedSKUEntityObject: any) {
        const res: any = await this.getUnmappedSKUListService(SaveUnMappedSKUEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "SKU": getData[i].SKU,
                    "Description": getData[i].Desc,
                    "Material Type": getData[i].MType,
                    "Material Group": getData[i].Mgroup,
                    "Tenant Code": getData[i].TenantCode,
                    "UoM": getData[i].UoM,
                    "Zone": ""
                })
            }
        }
        return tempData;
    }
}

export const SKUMappingStoreCreation = new SKUMappingStore();