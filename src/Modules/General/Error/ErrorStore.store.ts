import { makeObservable, action} from "mobx";
import { ErrorService } from "./ErrorService.service";

export class ErrorStore extends ErrorService {
    constructor() {
        super();
        makeObservable(this);
    }
    // @observable
    @action('Export Error in excel')
    async ErrorExportStore(errorEntityObject: any) {
        const res: any = await this.errorService(errorEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        getData = getData.Table
        var tempData = [];
        if (getData.length) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    "ErrorLogID": getData[i].ErrorLogID,
                    "ObjectName":  getData[i].ObjectName,
                    "ErrorNumber":getData[i].ErrorNumber,
                    "ErrorSeverity": getData[i].ErrorSeverity,
                    "ErrorState": getData[i].ErrorState,
                    "ErrorLine": getData[i].ErrorLine,
                    "ErrorMessage": getData[i].ErrorMessage,
                    "ErrorDate": getData[i].ErrorDate,
                    "ExecStatement": getData[i].ExecStatement,
                })
            }
        }
        return tempData;
    }
}
export const ErrorNewStore = new ErrorStore();