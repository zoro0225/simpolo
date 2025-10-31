import { makeObservable, observable,action } from "mobx";
import { MaterialTypeService } from "./MaterialTypeLIstService.service";
import { getMaterialTypeListEntityObject } from './MaterialTypeUtils'

export class MaterialType extends MaterialTypeService{
    constructor(){
        super();
        makeObservable(this);
    }
    @observable
    public MaterialTypeList : any=[]
    @action('Get the CreateStorage in page load')
    async GetMaterialTypeList(getMaterialTypeListEntityObject: any){
        const res: any = await this.getMaterialTypeListService(getMaterialTypeListEntityObject);
       var MaterialTypeListdata = JSON.parse(res.data.result)
       if (res.status === 200) {
        for(var i = 0; i < MaterialTypeListdata.length; i++) {
            MaterialTypeListdata[i].IsActive = MaterialTypeListdata[i].IsActive === true ? 'true': 'false'
        }
        let filteredData = MaterialTypeListdata.filter((value:any) => 
            value.CycleCountName === getMaterialTypeListEntityObject.searchText
        )
        return filteredData ? MaterialTypeListdata : filteredData;
    }
        }
    }
    // @action('save and update data in page load')
    // async SaveUpdateMaterialType(SaveUpdateMaterialTypeEntityObject: any){
    //     const res:any = await this.SaveUpdateMaterialTypeService(SaveUpdateMaterialTypeEntityObject);
    //     var getData = JSON.parse(res.data.entityObject.result)
    //     if(res.status ===200){
    //         this.MaterialTypeList= getData;
    //     }
    // }
    // @action("Delete data")
    // async DeleteMaterialTypeStore(DeleteMaterialTypeStoreEntityObject: any){
    //     const res:any = await this.DeleteMaterialTypeService(DeleteMaterialTypeStoreEntityObject);
    //     var getData = JSON.parse(res.data.entityObject.result)
    //     if(res.status ===200){
    //         this.MaterialTypeList= getData;
    //     }
    // }
export const CreateMaterialStore= new MaterialType();