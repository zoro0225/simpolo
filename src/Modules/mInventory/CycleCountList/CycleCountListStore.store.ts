import { action, makeObservable, observable } from "mobx";
import { CycleCountListService } from "./CycleCountListService.service";

export class CycleCountListStore extends CycleCountListService {
    constructor() {
        super();
        makeObservable(this);
    }

    @action('get all Cycle Count List data')
    async getCycleCountListStore(CycleCountListEntityObject: any) {
         
        const res: any = await this.getCycleCountListService(CycleCountListEntityObject);
        var CycleCountListData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            for(var i = 0; i < CycleCountListData.length; i++) {
                CycleCountListData[i].IsActive = CycleCountListData[i].IsActive === true ? 'true': 'false'
            }
            let filteredData = CycleCountListData.filter((value:any) => 
                value.CycleCountName === CycleCountListEntityObject.searchText
            )
            return filteredData ? CycleCountListData : filteredData;
        }
    }
}

export const CycleCountListStoreCreation = new CycleCountListStore();