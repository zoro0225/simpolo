import { action, makeObservable, observable } from "mobx";
import { LoadDashBoardServiceReport } from "./DashboardService.service";
import { LoadDashBoardServiceEntityObj } from './DashboardUtils'

export class LoadDashBoardStore extends LoadDashBoardServiceReport {
    constructor() {
        super();
        makeObservable(this);
    }
    @observable
    public LoadDashBoardReturns: any[] = [];
    @observable
    public LoadDashBoardOBD: any[] = [];
    @observable
    public LoadDashBoardIBD: any[] = [];
    @observable
    public LoadDashBoardPO_Count: any[] = [];
    @observable
    public LoadDashBoardSO_COUNT: any[] = [];
    @observable
    public LoadDashBoardPO_Count_Open: any[] = [];
    @observable
    public LoadDashBoardSO_COUNT_Open: any[] = [];
    @observable
    public LoadDashBoardCUSTOMERRETURN_COUNT: any[] = [];
    @observable
    public LoadDashBoardSUPPLIERRETURN_COUNT: any[] = [];
     @observable
    public LoadDashBoardCancelledSo_Count: any[] = [];
    @observable
    public LoadDashBoardITEM_COUNT: any[] = [];
    @observable
    public LoadDashBoardWHOccupancy: any[] = [];
    @observable
    public LoadDashBoardstock: any[] = [];
    @observable
    public LoadDashBoardINBHour: any[] = [];
    @observable
    public LoadDashBoardOBDHour: any[] = [];
    @observable
    public LoadDashBoardLeader: any[] = [];
    @observable
    public LoadDashBoardLegger: any[] = [];
    
    @action('Get LoadGeneric in page load')
    async LoadGenericrDataStore(LoadDashBoardServiceEntityObj: LoadDashBoardServiceEntityObj) {
        const res: any = await this.LoadDashBoard(LoadDashBoardServiceEntityObj);
        var getData = JSON.parse(res.data.result);
        if (res.status === 200) {
            var T_12 = getData?.Table12[0];
            var T_12_temp = []
            if (getData?.Table12.length) {
                var T_12_Keys = Object.keys(T_12);
                var T_12_Values = Object.values(T_12);                
                for (let i = 0; i < T_12_Keys?.length; i++) {
                    T_12_temp.push({
                        "name": T_12_Keys[i], "value": T_12_Values[i]
                    })
                }
            }
            var T_11 = getData?.Table11[0];
            var T_11_temp = []
            if (getData?.Table11.length) {
                var T_11_Keys = Object.keys(T_11);
                var T_11_Values = Object.values(T_11);
                for (let i = 0; i < T_11_Keys?.length; i++) {
                    T_11_temp.push({
                        "name": T_11_Keys[i], "value": T_11_Values[i]
                    })
                }
            }
            this.LoadDashBoardPO_Count = getData.Table
            this.LoadDashBoardSO_COUNT = getData.Table1
            this.LoadDashBoardPO_Count_Open = getData.Table2;
            this.LoadDashBoardSO_COUNT_Open = getData.Table3;
            this.LoadDashBoardIBD = getData.Table4;
            this.LoadDashBoardOBD = getData.Table5
            this.LoadDashBoardCUSTOMERRETURN_COUNT = getData.Table6
            this.LoadDashBoardSUPPLIERRETURN_COUNT = getData.Table7
            this.LoadDashBoardCancelledSo_Count = getData.Table8
            this.LoadDashBoardITEM_COUNT = getData.Table9
            this.LoadDashBoardIBD = getData.Table10
            this.LoadDashBoardstock = T_11_temp
            this.LoadDashBoardWHOccupancy = T_12_temp
            this.LoadDashBoardReturns = getData.Table13
            this.LoadDashBoardINBHour = getData.Table4
            this.LoadDashBoardOBDHour = getData.Table5
            return getData;
        }
    }
}

export const LoadDashBoardStoreCreation = new LoadDashBoardStore();