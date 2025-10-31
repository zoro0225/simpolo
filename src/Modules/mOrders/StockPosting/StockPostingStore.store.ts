import { action, makeObservable, observable } from "mobx";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import {StockPostingService} from "./StockPostingService.service"

export class SOListStore extends StockPostingService {
    constructor() {
        super();
        makeObservable(this);
    }
}
export const SOListStoreCreation = new SOListStore();