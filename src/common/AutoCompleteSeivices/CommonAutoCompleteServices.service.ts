
import { Service } from '../axiosSetup';
import { SIMPOLO_END_POINT } from '../../Auth/Api/Endpoint';
export class CommonAutoCompleteServices {
    Service: Service;
    constructor() {
        this.Service = new Service();
    }
    async getAccountDropdownService(AccountDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Account/GetAccountList', AccountDropdownEntityObject)
    }
    async getUserDropdownService(UserDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUserDropdown', UserDropdownEntityObject)
    }
    async getUserTypesDropdownService(UserTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUserTypes', UserTypesEntityObject)
    }
    async getGetTenantDropdown_AccountService(TenantEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Account', TenantEntityObject)
    }
    async getTenantDropdown_Account_TenantService(TenantEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/getTenantDropdown_Account_Tenant', TenantEntityObject)
    }
    async GetTenantsDropdown_WarehouseService(GetTenantsDropdown_WarehouseEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantsDropdown_Warehouse', GetTenantsDropdown_WarehouseEntityObject)
    }
    async getTenantDropdown_Account_User_Tenant_Service(TenantEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Account_User_Tenant', TenantEntityObject)
    }
    async getUserRolesService(UserTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUserRoles', UserTypesEntityObject)
    }
    async getWHByUserService(UserTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetWHDropdown_Account', UserTypesEntityObject)
    }
    async getContainerTypeService(ContainerTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetContainerType', ContainerTypesEntityObject)
    }
    async getDockTypesService(DockTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetDockTypes', DockTypesEntityObject)
    }
    async getRackTypesService(DockTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetRackTypes', DockTypesEntityObject)
    }
    async GetWarehouseTypesService(WHTypeDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetWarehouseTypes', WHTypeDropdownEntityObject)
    }
    async GetCountriesService(CountriesDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCountries', CountriesDropdownEntityObject)
    }
    async GetCurrencyService(CurrencyDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCurrency', CurrencyDropdownEntityObject)
    }
    async GetStatesService(StatesDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStates', StatesDropdownEntityObject)
    }
    async GetCitiesService(CitiesDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCities', CitiesDropdownEntityObject)
    }
    async GetZonesService(ZonesDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetZipCodes', ZonesDropdownEntityObject)
    }
    async GetTimePreferencesService(TimeZoneDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTimePreferences', TimeZoneDropdownEntityObject)
    }
    async GetSupplierDropdown_TenantService(SupplierDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSupplierDropdown_Tenant', SupplierDropdownEntityObject)
    }
    async GetMCodeDropdownService(MaterialDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodeDropdown', MaterialDataEntityObject)
    }
    async GetMTypeDropdownService(MaterialTypeDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMTypeData', MaterialTypeDataEntityObject)
    }
    async GetMGroupDropdownService(MaterialTypeDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMGroupData', MaterialTypeDataEntityObject)
    }
    async getEmployeeListDropdownService(MaterialTypeDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/LoadEmployeeList', MaterialTypeDataEntityObject)
    }
    async GetPONumbersLabSampleRequestDropdownService(GetPONumbersLabSampleRequestDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumbersLabSampleRequest', GetPONumbersLabSampleRequestDataEntityObject)
    }
    async GetLabSampleLocationDropdownService(GetLabSampleLocationEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLabSampleLocation', GetLabSampleLocationEntityObject)
    }
    async GetInwardStatusService(InwardStatusEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInwardStatus', InwardStatusEntityObject)
    }
    async GetPONumbersDataService(InwardNumberDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumbers', InwardNumberDataEntityObject)
    }
    async GetOrderTypeService(OrderTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/LoadPOTypes', OrderTypeEntityObject)
    }
    async GetSuppliers_POTypeService(OrderTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSuppliers_POType', OrderTypeEntityObject)
    }
    async getOutwardStatusService(OutwardStatusEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSOStatus', OutwardStatusEntityObject)
    }
    async getOutwardNumberDataService(OutwardNumberDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSONumbersList', OutwardNumberDataEntityObject)
    }
    async getOutwardDataService(OutwardDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSoType', OutwardDataEntityObject)
    }
    async GetCustomersDropdownService(GetCustomersDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCustomersTenant', GetCustomersDataEntityObject)
    }
    async GetMCodeForSaleOrderDropdownService(GetMCodeForSaleOrderDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodeForSaleOrder', GetMCodeForSaleOrderDataEntityObject)
    }
    async GetStorageLocationsDropdownService(GetStorageLocationsDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStorageLocations', GetStorageLocationsDataEntityObject)
    }
    async GetDeliverySiteDropdownService(GetDeliverySiteDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStorageLocations', GetDeliverySiteDataEntityObject)
    }
    async GetMCodeForSOWithOEMDropdownService(GetMCodeForSOWithOEMDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodeForSOWithOEM', GetMCodeForSOWithOEMDataEntityObject)
    }
    async GetUoMQtyDropdownService(GetUoMQtyEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUoMQty', GetUoMQtyEntityObject)
    }
    async GetCustomerPOdataDropdownService(GetCustomerPOdataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCustomerPOdata', GetCustomerPOdataEntityObject)
    }
    async GetDeliveryPointDataDropdownService(GetDeliveryPointDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetDeliveryPointData', GetDeliveryPointDataEntityObject)
    }
    async GetMCodesBasedOnPOService(MCodeDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodesBasedOnPO', MCodeDataEntityObject)
    }
    async GetStorageLocationForStockPostingService(GetLocationEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStorageLocationForStockPosting', GetLocationEntityObject)
    }
    async GetOrderforIssueService(OrdersDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOrderforIssue', OrdersDataEntityObject)
    }
    async GetQONumberService(QONumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetQONumber', QONumberEntityObject)
    }
    async GetStatusForEmpService(GetStatusForEmpEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStatusForEmp', GetStatusForEmpEntityObject)
    }
    async SiteListDropdownService(MaterialTypeDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Account_Tenant', MaterialTypeDataEntityObject)
    }
    async getInwardNumberDataService(InwardNumberDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumbers', InwardNumberDataEntityObject)
    }
    async getCountriesService(CountriesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCountries', CountriesEntityObject)
    }
    async getSearchMaterialService(SearchMaterialEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSKUPO', SearchMaterialEntityObject)
    }
    async getSearchPartNoService(SearchPartNoEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/SearchPartNumber', SearchPartNoEntityObject)
    }
    async GetInvoiceNumberBySID(SearchPartNoEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/InvNumbersSI', SearchPartNoEntityObject)
    }
    async GetWHDropdown_UserDropdownService(GetWHDropdown_UserEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetWHDropdown_User', GetWHDropdown_UserEntityObject)
    }
    async GetPOHeaderListTenantService(GetPOHeaderListTenantEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPOHeaderListTenant', GetPOHeaderListTenantEntityObject)
    }
    async GetInvoiceListForPONumberService(GetInvoiceListForPONumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInvoiceListForPONumber', GetInvoiceListForPONumberEntityObject)
    }
    async GetDocksService(GetDocksEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetDocks', GetDocksEntityObject)
    }
    async GetVehicleTypesService(GetVehicleTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetVehicleTypes', GetVehicleTypesEntityObject)
    }
    async getTransferTypeService(TransferTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetFastMoveData', TransferTypeEntityObject)
    }
    async GetFastMovingWHService(GetFastMovingWHEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetFastMovingWH', GetFastMovingWHEntityObject)
    }
    async GetLoadSAPReferenceService(GetLoadSAPReferenceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadSAPReference', GetLoadSAPReferenceEntityObject)
    }
    async GetMaterial_InternalService(GetMaterial_InternalEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMaterial_Internal', GetMaterial_InternalEntityObject)
    }
    async GetLocationsDropDownService(GetLocationsDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLocationsDropDown', GetLocationsDropDownEntityObject)
    }

    async GetTOLocationsService(LocationsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/Get_inv_cs_Locations_tolocation', LocationsEntityObject)
    }
    async GetPalletsDropDownService(GetPalletsDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPalletsDropDown', GetPalletsDropDownEntityObject)
    }
    async GetToPalletsDropDownService(GetToPalletsDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTopallets', GetToPalletsDropDownEntityObject)
    }
    async GetSLOCDropDownService(GetSLOCDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSLOCDropDown', GetSLOCDropDownEntityObject)
    }
    async GetBatchListDropDownService(GetBatchListDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBatchListDropDown', GetBatchListDropDownEntityObject)
    }
    async GetProjectRefNoDropDownService(GetProjectRefNoDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetProjectRefNoDropDown', GetProjectRefNoDropDownEntityObject)
    }
    async GetZonesDropDownService(GetZonesDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetZonesDropDown', GetZonesDropDownEntityObject)
    }
    async GetCCListDataService(GetCCListDataEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCCListData', GetCCListDataEntityObject)
    }
    async GetCC_UserDropDownService(GetCC_UserDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCC_UserDropDown', GetCC_UserDropDownEntityObject)
    }
    async GetCC_MaterialsDropDownService(GetCC_MaterialsDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCC_Materials', GetCC_MaterialsDropDownEntityObject)
    }
    async GetCyclelistDropDownService(GetCyclelistDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'HouseKeeping/GetCycleCountlist', GetCyclelistDropDownEntityObject)
    }
    async GetTenantDropdown_WarehouseService(GetTenantDropdown_WarehouseEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Warehouse', GetTenantDropdown_WarehouseEntityObject)
    }
    async GetShipmentTypeService(GetShipmentTypeDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetShipmentTypes', GetShipmentTypeDropDownEntityObject)
    }
    async GetSupplierService(GetSupplierServiceDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSupplierForInbound', GetSupplierServiceDropDownEntityObject)
    }
    async getLoadPOInvoiceNumberForGRN(LoadInvoiceNumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInvoiceNumberForGRN', LoadInvoiceNumberEntityObject)
    }
    async getOrderNumbersService(OrderNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumbersForInbound', OrderNumbersEntityObject)
    }
    async getInvoiceNumbersService(InvoiceNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInvoiceNoForInbound', InvoiceNumbersEntityObject)
    }
    async GetTenantDropdown_WarehouseDropDownService(GetTenantDropdown_WarehouseDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTenantDropdown_Warehouse', GetTenantDropdown_WarehouseDropDownEntityObject)
    }
    async GetLoadOBDNumbersDropDownService(GetLoadOBDNumbersDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadOBDNumbers', GetLoadOBDNumbersDropDownEntityObject)
    }
    async GetLoadVLPDDelvDocNoDropDownService(GetLoadVLPDDelvDocNoDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadVLPDDelvDocNo', GetLoadVLPDDelvDocNoDropDownEntityObject)
    }
    async GetLoadPNCPendingDelvDocNo_TCDropDownService(GetLoadPNCPendingDelvDocNo_TCDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadPNCPendingDelvDocNo_TC', GetLoadPNCPendingDelvDocNo_TCDropDownEntityObject)
    }
    async GetLoadPGIPendingDelvDocNoDropDownService(GetLoadPGIPendingDelvDocNoDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadPGIPendingDelvDocNo', GetLoadPGIPendingDelvDocNoDropDownEntityObject)
    }
    async GetLoadPODDelvDocNoDropDownService(GetLoadPODDelvDocNoDropDownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadPODDelvDocNo', GetLoadPODDelvDocNoDropDownEntityObject)
    }
    async GetInboundStatusService(GetInboundStatusEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInboundStatus', GetInboundStatusEntityObject)
    }   
    async GetSITStoreRefNumbersService(GetSITStoreRefNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSITStoreRefNumbers', GetSITStoreRefNumbersEntityObject)
    }
    async GetSIEStoreRefNumbersService(GetSIEStoreRefNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSIEStoreRefNumbers', GetSIEStoreRefNumbersEntityObject)
    }
    async GetSIPStoreRefNumbersService(GetSIPStoreRefNumbersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSIPStoreRefNumbers', GetSIPStoreRefNumbersEntityObject)
    }
    async GetRevertStoreRefNoService(GetRevertStoreRefNoEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetRevertStoreRefNo', GetRevertStoreRefNoEntityObject)
    }
    async GetLoactionsForGoodsInService(GetLoactionsForGoodsInEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoactionsForGoodsIn', GetLoactionsForGoodsInEntityObject)
    }
    async GetPalletsForGoodsInService(GetPalletsForGoodsInEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPalletsForGoodsIn', GetPalletsForGoodsInEntityObject)
    }
    async GetStorageLoactionsForGoodsInService(GetStorageLoactionsForGoodsInEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStorageLoactionsForGoodsIn', GetStorageLoactionsForGoodsInEntityObject)
    }
    async GetVehicleListForGoodsInService(GetVehicleListForGoodsInEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetVehicleListForGoodsIn', GetVehicleListForGoodsInEntityObject)
    }
    async GetDocumentTypeService(GetDocumentTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetDocumentType', GetDocumentTypeEntityObject)
    }
    async getLoadUsers(UsersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUsersDataForInbound', UsersEntityObject)
    }
    async getMGrades(GradesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetGrades', GradesEntityObject)
    }
    async getMaterialTypeDropdownService(MaterialTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadMaterialTypesForCurrentStock', MaterialTypeEntityObject)
    }
    async getLoadMaterialDrawTypesDropdownService(LoadMaterialDrawTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadMaterialDrawTypesForCurrentStock', LoadMaterialDrawTypesEntityObject)
    }
    async getSLOCDropdownService(SLOCEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSlocforCurrentstock', SLOCEntityObject)
    }
    async getLocationDropdowncurrentstockService(LocationEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadLocationsForCurrentStock', LocationEntityObject)
    }
    async getKitPlannerIdService(KitPlannerIdEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetKitPlannerId', KitPlannerIdEntityObject)
    }
    async getPalletDropdownService(PalletEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetContainersForCurrentStock', PalletEntityObject)
    }
    async getLocationDropdownService(LocationEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetAllLocationsUnderWarehouse', LocationEntityObject)
    }
    async getPalletCodeDropdownService(PalletCodeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPalletCode', PalletCodeEntityObject)
    }
    async GetGoodsInShkipReasonsService(PalletCodeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSkipReason', PalletCodeEntityObject)
    }
    async GetAuditLogReferenceNo_RPRTService(GetAuditLogReferenceNo_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetAuditLogReferenceNo_RPRT', GetAuditLogReferenceNo_RPRTEntityObject)
    }
    async getMaterialForMiscReceiptDropdownService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMaterialForMiscReceipt', SKUEntityObject)
    }
    async GetCustmerData_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCustomerData_RPRT', SKUEntityObject)
    }
    async GetSONumbers_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSONumbers_RPRT', SKUEntityObject)
    }
    async GetOutboundNumbers_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOutboundNumbers_RPRT', SKUEntityObject)
    }
    async GetSONumbersForSO_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSONumbersForSO_RPRT', SKUEntityObject)
    }
    async GetMCodeforGRN_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodeforGRN_RPRT', SKUEntityObject)
    }
    async GetStoreRefNumbers_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetStoreRefNumbers_RPRT', SKUEntityObject)
    }
    async GetPOInvoiceNumbers_RPRTService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPOInvoiceNumbers_RPRT', SKUEntityObject)
    }
    async getLoadPoNumberForGRN(LoadPONumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumberForGRN', LoadPONumberEntityObject)
    }
    async GetOperatorSummaryUsers_RPRTDropdownService(GetOperatorSummaryUsers_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOperatorSummaryUsers_RPRT', GetOperatorSummaryUsers_RPRTEntityObject)
    }
    async GetOperatorSummarySONumbers_RPRTDropdownService(GetOperatorSummarySONumbers_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOperatorSummarySONumbers_RPRT', GetOperatorSummarySONumbers_RPRTEntityObject)
    }
    async GetOperatorSummaryOBDNumbers_RPRTDropdownService(GetOperatorSummaryOBDNumbers_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOperatorSummaryOBDNumbers_RPRT', GetOperatorSummaryOBDNumbers_RPRTEntityObject)
    }
    async GetMaterialsForExpiryDate_RPRTDropdownService(GetMaterialsForExpiryDate_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMaterialsForExpiryDate_RPRT', GetMaterialsForExpiryDate_RPRTEntityObject)
    }
    async GetMCodeforExpiredMaterial_RPRTDropdownService(GetMCodeforExpiredMaterial_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodeforExpiredMaterial_RPRT', GetMCodeforExpiredMaterial_RPRTEntityObject)
    }
    async getAvlBatchQtyService(GetAvlBatchQtyEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetAvlBatchQty', GetAvlBatchQtyEntityObject)
    }
    async GetZonesListLMService(ZonesListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLocationZonesByWHID', ZonesListEntityObject)
    }
    async GetCycleCountNames_RPRTService(GetCycleCountNames_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCycleCountNames_RPRT', GetCycleCountNames_RPRTEntityObject)
    }
    async GetCycleCountCodes_RPRTService(GetCycleCountCodes_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCycleCountCodes_RPRT', GetCycleCountCodes_RPRTEntityObject)
    }
    async GetLoadLocationsForCurrentStockService(GetLoadLocationsForCurrentStockEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadLocationsForCurrentStock', GetLoadLocationsForCurrentStockEntityObject)
    }
    async GetMaterialsForCycleCount_RPRTService(GetMaterialsForCycleCount_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMaterialsForCycleCount_RPRT', GetMaterialsForCycleCount_RPRTEntityObject)
    }
    async GetUsers_RPRTService(GetUsers_RPRTEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetUsers_RPRT', GetUsers_RPRTEntityObject)
    }
    async GetlabelService(GetlabelEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/Getlabel', GetlabelEntityObject)
    }
    async GetRackService(GetRackServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetRackList', GetRackServiceEntityObject)
    }
    async GetColumnListService(GetColumnListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetColumnList', GetColumnListEntityObject)
    }
    async GetLevelListService(GetLevelListServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBayList', GetLevelListServiceEntityObject)
    }
    async GetBinListService(GetBinListServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBinList', GetBinListServiceEntityObject)
    }
    async GetTenentDataByCategoryService(GetTenentDataByCategoryServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLocationManager_TenantList', GetTenentDataByCategoryServiceEntityObject)
    }
    async GetSuppliersListService(GetSuppliersListServiceEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLocationManager_Supplier', GetSuppliersListServiceEntityObject)
    }
    async GetRacksbulkService(GetRacksForBulkEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetRacks_BulkModify', GetRacksForBulkEntityObject)
    }
    async GetColumnAndLevelbulkService(GetColumnAndLevelBulkEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetColumns_Levels_BulkModify', GetColumnAndLevelBulkEntityObject)
    }
    async getBarCodeLabelDropdownService(BarCodeLabelDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/Getlabel', BarCodeLabelDropdownEntityObject)
    }
    async getSearchPartNoD_P_NoteService(SearchPartNoD_P_NoteEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodes_DeliveryPicNote ', SearchPartNoD_P_NoteEntityObject)
    }
    async getMaterialParameterAutoCompleteService(BarCodeLabelDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSupplierList', BarCodeLabelDropdownEntityObject)
    }
    async LoadHandlingTypeService(LoadHandlingTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadHHTypes ', LoadHandlingTypeEntityObject)
    }
    async GetPickStoreService(GetPickStoreEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/OBDWareHouse', GetPickStoreEntityObject)
    }
    async LoaddeliverdBYModservice(LoaddeliverdBYModEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadUsersData', LoaddeliverdBYModEntityObject)
    }
    async GetInvoiceNumberForDiscservice(GetInvoiceNumberForDiscEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInvoiceNumberForDisc', GetInvoiceNumberForDiscEntityObject)
    }
    async GetPONumberForDiscservice(GetPONumberForDiscEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPONumberForDisc', GetPONumberForDiscEntityObject)
    }
    async GetMCodeForDiscservice(GetMCodeForDiscEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMCodesForDisc', GetMCodeForDiscEntityObject)
    }
    async GetLineNOForDiscservice(GetLineNOForDiscEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPOLineNumbersForDisc', GetLineNOForDiscEntityObject)
    }
    async getIndustryDropdownService(GetLineNOForDiscEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadIndustries_Auto', GetLineNOForDiscEntityObject)
    }
    async getPO_OrderTypeDropdownService(GetPOOrderTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetPO_OrderType', GetPOOrderTypeEntityObject)
    }
    async getSO_OrderTypeDropdownService(GetSOOrderTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSO_OrderType', GetSOOrderTypeEntityObject)
    }
    async getSKU_IBReportsDropdownService(SKUEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSKUList', SKUEntityObject)
    }
    async GetCC_ShopFloor_LocationsService(GetCC_ShopFloor_LocationsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCC_ShopFloor_Locations', GetCC_ShopFloor_LocationsEntityObject)
    }
    async GetCC_Capture_ContainersService(SGetCC_Capture_ContainersEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCC_Capture_Containers', SGetCC_Capture_ContainersEntityObject)
    }
    async GetCC_Capture_MaterialsService(GetCC_Capture_MaterialsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetCC_Capture_Materials', GetCC_Capture_MaterialsEntityObject)
    }
    async GetPrinterListService(GetPrinterListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/Get_PrinterIPList', GetPrinterListEntityObject)
    }
    async GetBin(GetBinEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLocDropdown', GetBinEntityObject)
    }
    async GetProjectBasedSKUDropdownService(GetBinEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetProjectBasedSKUDropdown', GetBinEntityObject)
    }
    async getAddressTypeService(AddressTypeDropdownEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetAddressTypes', AddressTypeDropdownEntityObject)
    }
    async getLoadMaterialsService(LoadMaterialsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Reports/GetRefnoDropdown', LoadMaterialsEntityObject)
    }
    async getKitStoreRefNoService(getKitStoreRefNoEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'POSO/GetKitStoreRefNo', getKitStoreRefNoEntityObject)
    }
    async getBusinessTypesDropdownService(BusinessTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBusinessTypes', BusinessTypesEntityObject)
    }
    async getBillTypesDropdownService(BillTypesEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBillTypes', BillTypesEntityObject)
    }
    async GetBatchGradeListDropDownService(GetBatchGradeListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetBatchGradeList', GetBatchGradeListEntityObject)
    }
    async GetSLOCDropDownServiceForBatchGrade(GetBatchGradeListEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSLOCDropDownBatchGrade', GetBatchGradeListEntityObject)
    }
    async GetGradeDropDownServiceByBatch(GetGradeListByBatchEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetGradeListByBatch', GetGradeListByBatchEntityObject)
    }
    async getInboundTypeService(INBTypeEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/LoadINBTypes', INBTypeEntityObject)
    }
    async GetSecondLabelInputs(GetSecondLabelInputsObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetSecondLabelInputs', GetSecondLabelInputsObject)
    }
    async GetVehicleListService(GetVehicleObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetInOutVehicleNos', GetVehicleObject)
    }
    async GetIDocDocumentTypeService(GetIDocDocumentTypeObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Reports/GetJSONAPITypes', GetIDocDocumentTypeObject)
    }
    async GetOBDDeliveryStatusService(GetOBDStatusEntityObj: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetOBDStatus', GetOBDStatusEntityObj)
    }
    async GetVehicleTypesWeb(VehicleTypeEntityObject:any){
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'Common/GetVehicleTypes',VehicleTypeEntityObject)
    }
    async GetSeriesType(GetSeriesTypesEntityObject:any){
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'Common/GetSeriesType',GetSeriesTypesEntityObject)
    }
    async GetStorageLocationService(GetStorageLocationEntityObject:any){
        return await this.Service.autocomplete(SIMPOLO_END_POINT,'Common/GetStorageLocations',GetStorageLocationEntityObject)
    }
    async getLoadingPointsService(DeliverySiteEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetLoadingPoints', DeliverySiteEntityObject)
    }
    async getTokenNumberService(TokenNumberEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetTokenNumberOBD', TokenNumberEntityObject)
    }
    async getMasterQRCodeDetailsService(MasterQRCodeDetailsEntityObject: any) {
        return await this.Service.autocomplete(SIMPOLO_END_POINT, 'Common/GetMasterQrcodeDetails', MasterQRCodeDetailsEntityObject)
    }
}
