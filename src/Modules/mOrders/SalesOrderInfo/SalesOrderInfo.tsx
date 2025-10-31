import { Layout, Collapse, Row, Col, Button, Table, Tooltip, Spin, Checkbox, Modal, Card } from 'antd';
import { RollbackOutlined, SaveOutlined, CalendarOutlined, ClearOutlined, SearchOutlined, DeleteOutlined, PlusOutlined, EditOutlined, CloseOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import React, { Fragment } from 'react';
import { SalesOrderInfoStoreCreation } from './SalesOrdeInfoStore.store';
import { IDetailsProps, IKeyValueData, CancelSOEntityObject } from './SalesOrderInfoUtils';
import { Service } from '../../../common/axiosSetup';
import { SalesOrderInfoService } from './SalesOrderInfoService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
const { Panel } = Collapse;
const { Content } = Layout;

interface IState {
    dropdownData: IKeyValueData[],
    selectedKey: number
}

@observer
class SalesOrderInfo extends React.Component<any, IDetailsProps, IState> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: DropdownService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    Service: Service;
    SalesOrderInfoServiceObj: SalesOrderInfoService;
    TenantDataEntityObject: any = [];
    CustomerDetailsEntityObject: any = [];
    SearchSKUEntityObject: any = [];
    StorageLoactionEntityObject: any = [];
    DeliverySiteEntityObject: any = [];
    CustomerIndentDropdownEntityObject: any = [];
    OutwardOrderHeaderDetailsEntityObject: any = [];
    WarehouseEntityObject: any = [];
    Customer_Indent_Details: any = [];
    OutwardDataEntityObject: any = [];
    DeleteCustomerIndentEntityObject: any = [];
    Material_Details: any = [];
    MaterialDescEntityObject: any = [];
    LoadUoMWithQtyEntityObject: any = [];
    CustomerIndentEntityObject: any = [];
    MaterialDetailsEntityObject: any = [];
    CustomerEntityObject: any = [];
    LoadKitIDEntityObject: any = [];
    SaveUpdateOutwardOrderHeaderEntityObject: any = [];
    handleOkMD: () => void;
    handleCancelMD: any;
    handleOkCID: () => void;
    handleCancelCID: any;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new DropdownService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.SalesOrderInfoServiceObj = new SalesOrderInfoService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            MDescriptionAutocomplete: [],
            selectedKey: 0,
            loadingMD: false,
            visibleMD: false,
            loadingCID: false,
            visibleCID: false,
            spin_loading: false,
            Id: 0,
            Code: '',
            TenantID: this.UserInfo.TenantID,
            TenantName: '',
            SOHeaderID: Number(this.props.match.params.soid),
            CountryMasterID: 0,
            AddressLine1: '',
            AddressLine2: '',
            Phone1: '',
            SONumber: '',
            WarehouseID: 0,
            WHCode: "",
            CurrencyID: 0,
            Currency: '',
            CustomerID: 0,
            CountryMasterID1: 0,
            CountryName: '',
            StateMasterID: 0,
            State: "",
            CityMasterID: 0,
            City: "",
            CityName: "",
            ZipCodeID: 0,
            ZIP: "",
            CustomerName: '',
            CustomerID1: 0,
            SOStatusID: 0,
            StatusName: '',
            SOTypeID: 0,
            SOType: '',
            ShipmentCharges: "",
            FreightCompany: '',
            FreightCompanyID: 0,
            GrossValue: '',
            CreatedOn: '',
            RequirementNumber: '',
            SODate: '',
            DeliveryDueDate: '',
            Province: '',
            UserID: 0,
            UserName: '',
            ZipCode: '',
            SOType1: '',
            IsActive: 1,
            DepartmentID: 1,
            Department: '',
            DivisionID: 0,
            Division: '',
            SOTax: '',
            GrossValue1: '',
            NetValue: '',
            GEN_MST_Address_ID: 0,
            DeliveryPoint: '',
            Remarks: '',
            ProjectCode: '',
            IsReceived: 0,
            Discount: 0,
            SoType: '',
            AccountID: this.UserInfo.AccountID,
            RequestedBy: 0,
            CreatedBy: this.UserInfo.UserID,
            LastModifiedBy: 0,
            IsDeleted: 0,
            StateName: '',
            MaterialMasterID: 0,
            MCode: '',
            SODetailsIDs: [],
            SOIds: '',
            CustomerPOIDs: [],
            POIds: '',
            MDescription: "",
            UoMQty: "",
            DeliverySite: '',
            ////////////////////////
            CID_CustomerPOID: 0,
            CID_CustPONumber: '',
            CID_CustPODate: '',
            CID_CurrencyID: 0,
            CID_Code: '',
            CID_ExchangeRate: 0,
            CID_CustPOValue: 0,
            CID_CreatedBy: '',
            CID_IsInOutbound: '',
            ///////////////////////
            MD_LineNumber: 0,
            MD_MaterialMasterID: 0,
            MD_MDescription: '',
            MD_MCode: '',
            MD_BUoMID: 0,
            MD_BUoMIDQty: '',
            MD_BUoMQty: '',
            MD_SUoMQty: '',
            MD_KitPlannerID: 0,
            MD_KitCode: '',
            MD_KitQty: 0,
            MD_SOQuantity: 0,
            MD_UnitPrice: "",
            MD_CustomerPOID: 0,
            MD_CustPONumber: '',
            MD_CustPOUoMQty: 0,
            MD_CustPOUoMID: 0,
            MD_CustPOUoMIDQty: '',
            MD_CustPOUoM: 0,
            MD_CustPOQuantity: 0,
            MD_SODiscountInPercentage: "",
            MD_InvoiceNo: '',
            MD_InvoiceDate: '',
            MD_Code: 0,
            MD_DeliveryPoint: '',
            MD_MfgDate: '',
            MD_ExpDate: '',
            MD_SerialNo: '',
            MD_BatchNo: '',
            MD_ProjectRefNo: '',
            MD_MRP: '',
            MD_MfgDate_Static: '',
            MD_ExpDate_Static: '',
            MD_SerialNo_Static: '',
            MD_BatchNo_Static: '',
            MD_ProjectRefNo_Static: '',
            MD_MRP_Static: '',
            MD_SODetailsID: 0,
            MD_SUoMID: 0,
            MD_SUoMIDQty: '',
            MD_StorageLocationID: 0,
            MD_StorageLocationCode: '',
            MD_IsInOutbound: '',
            ///////
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
            OutwardTypeDropDown: [],
            TenantDropDown: [],
            CustomerDropDown: [],
            WHDropDown: [],
            CountryDropDown: [],
            StateDropDown: [],
            CityDropdownData: [],
            ZipDropdownData: [],
            PartNoDropDown: [],
            MaterialDropDown: [],
            SOUoMQtyDropDown: [],
            KitDropDown: [],
            CustomerIndentDropDown: [],
            CustomerIndentUoMDropDown: [],
            SLocDropDown: [],
            DSiteDropDown: [],
            ShowEditSLOCPopUp: false,
            SD_SODetailsID: 0,
            DestinationWarehouse: ""
        }
        this.Customer_Indent_Details = [
            { key: "1", title: `${this.props.t('SalesOrderInfo.Customer_PO_Number')}`, dataIndex: 'CID_CustPONumber' },
            { key: "2", title: `${this.props.t('SalesOrderInfo.Customer_PO_date')}`, dataIndex: 'CID_CustPODate' },
            // {
            //     title: `${this.props.t('SalesOrderInfo.Edit')}`,
            //     dataIndex: '',
            //     key: 'x',
            //     render: (text: any, record: any, index: any) =>
            //         <span>
            //             {
            //                 record.CID_IsInOutbound === 0 ?
            //                     <Tooltip placement="left" title={this.props.t('SalesOrderInfo.Edit')} >
            //                         <EditOutlined onClick={() => this.showModalCID(record)} />
            //                     </Tooltip>
            //                     : ""
            //             }
            //         </span>
            // },
            // {
            //     title: <DeleteOutlined onClick={() => this.DeleteCustomerIndentShow()} />,
            //     dataIndex: '',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             {
            //                 record.CID_IsInOutbound === 0 ?
            //                     <Checkbox onChange={(event) => this.CheckDeleteCustomerIndent(event, record)}></Checkbox>
            //                     : <></>
            //             }
            //         </span>
            // },
        ]

        this.Material_Details = [
            { key: "1", title: `${this.props.t('SalesOrderInfo.Line_No')}`, dataIndex: 'MD_LineNumber', render: (text: any, record: any, index: any) => (index + 1), align: 'right' },
            { key: "3", title: `${this.props.t('SalesOrderInfo.SKU')}`, dataIndex: 'MD_MCode' },
            { key: "4", title: `${this.props.t('SalesOrderInfo.BUoM_Qty')}`, dataIndex: 'MD_BUoMIDQty', align: 'center' },
            { key: "5", title: `${this.props.t('SalesOrderInfo.SO_UoM_Qty')}`, dataIndex: 'MD_SUoMIDQty', align: 'center' },
            { key: "6", title: `${this.props.t('SalesOrderInfo.Kit_Code')}`, dataIndex: 'MD_KitCode', align: 'right' },
            { key: "7", title: `${this.props.t('SalesOrderInfo.Kit_Qty')}`, dataIndex: 'MD_KitQty', align: 'right' },
            { key: "8", title: `${this.props.t('SalesOrderInfo.SO_Qty')}`, dataIndex: 'MD_SOQuantity', align: 'right' },
            { key: "9", title: `${this.props.t('SalesOrderInfo.Unit_Price')}`, dataIndex: 'MD_UnitPrice', align: 'right' },
            { key: "10", title: `${this.props.t('SalesOrderInfo.Customer_PO')}`, dataIndex: 'MD_CustPONumber' },
            { key: "12", title: `${this.props.t('SalesOrderInfo.Customer_PO_Qty')}`, dataIndex: 'MD_CustPOQuantity', align: 'right' },
            { key: "13", title: `${this.props.t('SalesOrderInfo.Discount')}`, dataIndex: 'SODiscountInPercentage', align: 'right' },
            { key: "14", title: `${this.props.t('SalesOrderInfo.Invoice_No')}`, dataIndex: 'MD_InvoiceNo' },
            {
                key: "15", title: `${this.props.t('SalesOrderInfo.Invoice_Date')}`, dataIndex: 'MD_InvoiceDate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { key: "16", title: `${this.props.t('SalesOrderInfo.Storage_Location')}`, dataIndex: 'MD_Code' },
            { key: "17", title: `${this.props.t('SalesOrderInfo.Delivery_Site')}`, dataIndex: 'MD_DeliveryPoint' },
            { key: "18", title: `${this.props.t('SalesOrderInfo.Mfg_Date')}`, dataIndex: 'MD_MfgDate_Static' },
            { key: "19", title: `${this.props.t('SalesOrderInfo.Exp_Date')}`, dataIndex: 'MD_ExpDate_Static' },
            { key: "20", title: `${this.props.t('SalesOrderInfo.Serial_No')}`, dataIndex: 'MD_SerialNo_Static' },
            { key: "21", title: `${this.props.t('SalesOrderInfo.Batch_No')}`, dataIndex: 'MD_BatchNo_Static' },
            { key: "22", title: `${this.props.t('SalesOrderInfo.ProjectRefNo')}`, dataIndex: 'MD_ProjectRefNo_Static' },
            // {
            //     title: `${this.props.t('SalesOrderInfo.Edit')}`,
            //     dataIndex: '',
            //     key: 'x',
            //     render: (text: any, record: any, index: any) =>
            //         <span>
            //             {this.state.SOStatusID > 1 ? "" :
            //                 <Tooltip placement="left" title={this.props.t('SalesOrderInfo.Edit')}>
            //                     <EditOutlined onClick={() => this.EditSLOC(record)} />
            //                 </Tooltip>
            //             }
            //             </span>
            // }
        ]
        this.handleOkCID = () => {
            this.setState({
                CID_CustomerPOID: 0,
                CID_CustPONumber: '',
                CID_CustPODate: '',
                CID_CurrencyID: 0,
                CID_Code: '',
                CID_ExchangeRate: 0,
                CID_CustPOValue: 0,
                CID_CreatedBy: '',
                CID_IsInOutbound: '',
                visibleCID: true,
                sticky_show: false,
                loadingCID: false
            });
        };

        this.handleCancelCID = () => {
            this.setState
                ({
                    CID_CustomerPOID: 0,
                    CID_CustPONumber: '',
                    CID_CustPODate: '',
                    CurrencyID: 0,
                    CID_Code: '',
                    CID_ExchangeRate: 0,
                    CID_CustPOValue: 0,
                    CID_CreatedBy: '',
                    CID_IsInOutbound: '',
                    visibleCID: false,
                    sticky_show: false
                });
        };
        this.handleOkMD = () => {
            this.setState({
                MD_MDescription: '',
                MD_MCode: '',
                MD_BUoMID: 0,
                MD_BUoMQty: '',
                MD_SUoMID: 0,
                MD_SUoMIDQty: '',
                MD_SUoMQty: '',
                MD_KitQty: 0,
                MD_SOQuantity: 0,
                MD_UnitPrice: "",
                MD_CustPONumber: '',
                MD_CustPOUoMQty: 0,
                MD_CustPOUoM: 0,
                MD_CustPOQuantity: 0,
                MD_SODiscountInPercentage: "",
                MD_InvoiceNo: '',
                MD_InvoiceDate: '',
                MD_Code: 0,
                MD_DeliveryPoint: '',
                MD_MfgDate_Static: '',
                MD_ExpDate_Static: '',
                MD_SerialNo_Static: '',
                MD_BatchNo_Static: '',
                MD_ProjectRefNo_Static: '',
                MD_MRP_Static: '',
                sticky_show: false,
                loadingMD: false,
                MD_StorageLocationCode: "",
                MD_CustPOUoMIDQty: "",
                MD_KitPlannerID: 0,
                MD_KitCode: ""
            });
        };
        this.handleCancelMD = () => {
            this.setState
                ({
                    MD_MDescription: '',
                    MD_MCode: '',
                    MD_BUoMID: 0,
                    MD_BUoMQty: '',
                    MD_SUoMID: 0,
                    MD_SUoMIDQty: '',
                    MD_SUoMQty: '',
                    MD_KitPlannerID: 0,
                    MD_KitQty: 0,
                    MD_SOQuantity: 0,
                    MD_UnitPrice: "",
                    MD_CustPONumber: '',
                    MD_CustPOUoMQty: 0,
                    MD_CustPOUoM: 0,
                    MD_CustPOQuantity: 0,
                    MD_SODiscountInPercentage: "",
                    MD_InvoiceNo: '',
                    MD_InvoiceDate: '',
                    MD_Code: 0,
                    MD_DeliveryPoint: '',
                    MD_MfgDate_Static: '',
                    MD_ExpDate_Static: '',
                    MD_SerialNo_Static: '',
                    MD_BatchNo_Static: '',
                    MD_ProjectRefNo_Static: '',
                    MD_MRP_Static: '',
                    visibleMD: false,
                    sticky_show: false,
                    MD_KitCode: "",
                    MD_StorageLocationCode: '',
                    MD_CustPOUoMIDQty: ''
                });
        };

    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            OutwardTypeDropDown: [],
            TenantDropDown: [],
            CustomerDropDown: [],
            WHDropDown: [],
            CountryDropDown: [],
            PartNoDropDown: [],
            MaterialDropDown: [],
            SOUoMQtyDropDown: [],
            KitDropDown: [],
            CustomerIndentDropDown: [],
            CustomerIndentUoMDropDown: [],
            SLocDropDown: [],
            DSiteDropDown: [],
        })
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message
        })
        return false;
    }
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    showModalCID = async (record: any) => {

        if (this.state.SOStatusID === 2) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_In_Process_cant_add_customer_PO'));
            return false
        }
        if (this.state.SOStatusID === 3) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_In_Process_cant_add_customer_PO'));
            return false
        }
        if (this.state.SOStatusID === 4) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_In_Process_cant_add_customer_PO'));
            return false
        }
        if (record) {
            this.setState({
                ...record,
                visibleCID: true,
                MD_SODetailsID: record.MD_SODetailsID,
                sticky_show: false
            })
        }
        else {
            this.setState({
                CID_CustomerPOID: 0,
                CID_CustPONumber: '',
                CID_CustPODate: '',
                CID_CurrencyID: 0,
                CID_Code: '',
                CID_ExchangeRate: 0,
                CID_CustPOValue: 0,
                CID_CreatedBy: '',
                CID_IsInOutbound: '',
                visibleCID: true,
                sticky_show: false
            })
        }
    }
    EditSLOC = (record:any) => {
        this.setState({ ShowEditSLOCPopUp: true, SD_SODetailsID: record.MD_SODetailsID, MD_MCode: record.MD_MaterialMasterID,sticky_show:false })
    }
    handleCancelSLOCPopUp=()=>{
        this.setState({ ShowEditSLOCPopUp: false, SD_SODetailsID: 0, MD_MCode: '', sticky_show: false })
    }
    UpdateSLOC = async() => {
        let UpdateSLOCEntityObject: any = {
            "SLOCId": this.state.MD_StorageLocationID,
            "SODetailsID": this.state.SD_SODetailsID,
            "MaterialMasterID": this.state.MD_MCode
        }
        const res: any = await this.SalesOrderInfoServiceObj.UpdateSLOCinSKUDetailsPanelService(UpdateSLOCEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', 'Successfully Updated Storage Location');
            this.setState({ ShowEditSLOCPopUp: false, SD_SODetailsID: 0, MD_MCode: '' })
            this.MaterialDetailsEntityObject = {
                "SOHeaderID": Number(this.props.match.params.soid),
                "MCode": ""
            }
            SalesOrderInfoStoreCreation.getMaterialDetailsStore(this.MaterialDetailsEntityObject);
        }
        else {
            this.stickyText(true, 'error', 'Error', 'Error While updating');
            return false;
        }
    }
    showModalMD = async (record: any) => {
        setTimeout(() => {
            this.componentDidMount()
        }, 3000);

        if (this.state.SOStatusID === 3) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_Canceled_cant_add'));
            return false;
        }
        if (this.state.SOStatusID === 4) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_Closed_cant_add'));
            return false;
        }
        if (record.MD_IsInOutbound === '1') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Material_item_is_In_Process_cant_add'));
            return false;
        }
        if (record) {
            this.setState({
                ...record,
                visibleMD: true,
                sticky_show: false,
                MD_CustPOUoMID: record.MD_MaterialMaster_CustPOUoMID
            })
        }
        else {
            this.setState({
                MD_MDescription: '',
                MD_MCode: '',
                MD_BUoMID: 0,
                MD_BUoMQty: '',
                MD_SUoMQty: '',
                MD_CustPOUoMID: 0,
                MD_CustPOUoMIDQty: '',
                MD_StorageLocationCode: '',
                MD_StorageLocationID: 0,
                MD_SUoMID: 0,
                MD_SUoMIDQty: '',
                MD_KitPlannerID: 0,
                MD_KitQty: 0,
                MD_SOQuantity: 0,
                MD_UnitPrice: "",
                MD_CustPONumber: '',
                MD_CustPOUoMQty: 0,
                MD_CustPOUoM: 0,
                MD_CustPOQuantity: 0,
                MD_SODiscountInPercentage: "",
                MD_InvoiceNo: '',
                MD_InvoiceDate: '',
                MD_Code: 0,
                MD_DeliveryPoint: '',
                MD_MfgDate_Static: '',
                MD_ExpDate_Static: '',
                MD_SerialNo_Static: '',
                MD_BatchNo_Static: '',
                MD_ProjectRefNo_Static: '',
                MD_MRP_Static: '',
                visibleMD: true,
                sticky_show: false
            })
        }
    }

    TenantDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', CustomerID: 0, CustomerName: '' });
        }
        this.ClearDropdownData();
        this.TenantDataEntityObject = {
            "prefix": prefix,
            "AccountID": this.state.AccountID,
            "TenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(this.TenantDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropDown: tempData });
    }
    onSelectTenantData = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    OutwardDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ SOTypeID: 0, SoType: '', WarehouseID: 0, WHCode: "" });
        }
        this.ClearDropdownData();
        this.OutwardDataEntityObject = {
            "prefix": prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getOutwardDataService(this.OutwardDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOTypeID, value: getData[i].SoType })
            }
        }
        this.setState({ OutwardTypeDropDown: tempData });
    }
    onSelectOutward = (data: IKeyValueData[]) => {
        this.setState({ SOTypeID: data[0].key, SoType: data[0].value })
        this.ClearDropdownData();
    }
    CustomerAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CustomerID: 0, CustomerName: '', AddressLine1: '', AddressLine2: "", CityMasterID: 0, CityName: "", StateMasterID: 0, StateName: "", CountryMasterID: 0, CountryName: "", ZipCodeID: 0, ZipCode: "", Phone1: "" });
        }
        this.ClearDropdownData();
        this.CustomerEntityObject = {
            "prefix": prefix,
            "tenantID": this.state.TenantID,
            "logTenantID": this.UserInfo.TenantID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCustomersDropdownService(this.CustomerEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerID, value: getData[i].CustomerName })
            }
        }
        this.setState({ CustomerDropDown: tempData, sticky_show: false });
    }
    onSelectCustomer = (data: IKeyValueData[]) => {
        this.setState({ CustomerID: data[0].key, CustomerName: data[0].value })
        this.ClearDropdownData();
    }
    CountriesAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CountryMasterID: 0, CountryName: '', CityMasterID: 0, CityName: "", StateMasterID: 0, StateName: "", ZipCodeID: 0, ZipCode: "" });
        }
        this.ClearDropdownData();
        var CountriesEntityObject = {
            "prefix": prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCountriesService(CountriesEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CountryMasterID, value: getData[i].CountryName })
            }
        }
        this.setState({ CountryDropDown: tempData, sticky_show: false });
    }
    onSelectCountries = (data: IKeyValueData[]) => {
        this.setState({ CountryMasterID: data[0].key, CountryName: data[0].value })
        this.ClearDropdownData();
    }
    StatesAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ StateMasterID: 0, StateName: "", CityMasterID: 0, CityName: "", ZipCodeID: 0, ZipCode: "" });
        }
        if (this.state.CountryMasterID === null || this.state.CountryMasterID === undefined || this.state.CountryMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Country')}`);
            return false;
        }
        this.ClearDropdownData();
        var statesEntityObject = {
            CountryID: this.state.CountryMasterID,
            Prefix: prefix,
        };
        const res: any = await this.CommonAutoCompleteServicesObj.GetStatesService(statesEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].StateMasterID,
                    value: getData[i].StateName,
                });
            }
        }
        this.setState({ StateDropDown: tempData });
    };
    onSelectStates = (data: IKeyValueData[]) => {
        this.setState({ StateMasterID: data[0].key, StateName: data[0].value });
        this.ClearDropdownData();
    };
    CitiesAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CityMasterID: 0, CityName: "", ZipCodeID: 0, ZipCode: "" });
        }
        this.ClearDropdownData();
        if (this.state.StateMasterID === null || this.state.StateMasterID === undefined || this.state.StateMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_State')}`);
            return false;
        }
        var CitiesDropdownEntityObject = {
            StateID: this.state.StateMasterID,
            Prefix: prefix,
        };
        const res: any = await this.CommonAutoCompleteServicesObj.GetCitiesService(CitiesDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].CityMasterID,
                    value: getData[i].CityName,
                });
            }
        }
        this.setState({ CityDropdownData: tempData });
    };
    onSelectCities = (data: IKeyValueData[]) => {
        this.setState({ CityMasterID: data[0].key, CityName: data[0].value });
        this.ClearDropdownData();
    };
    ZipAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ ZipCodeID: 0, ZIP: '' });
        }
        this.ClearDropdownData();
        if (this.state.CityMasterID === null || this.state.CityMasterID === undefined || this.state.CityMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_City')}`);
            return false;
        }
        var ZipCodeDropdownEntityObject = {
            CityID: this.state.CityMasterID,
            Prefix: prefix,
        };
        const res: any = await this.CommonAutoCompleteServicesObj.GetZonesService(ZipCodeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ZipCodeID, value: getData[i].ZipCode });
            }
        }
        this.setState({ ZipDropdownData: tempData });
    };
    onSelectZip = (data: IKeyValueData[]) => {
        this.setState({ ZipCodeID: data[0].key, ZipCode: data[0].value });
        this.ClearDropdownData();
    };
    SearchSKUAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '' });
        }
        this.ClearDropdownData();
        this.SearchSKUEntityObject = {
            "prefix": prefix,
            "SOHeaderID": this.props.match.params.soid
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMCodeForSOWithOEMDropdownService(this.SearchSKUEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ PartNoDropDown: tempData, sticky_show: false });
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    StorageLocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_StorageLocationID: 0, MD_StorageLocationCode: '' });
        }
        this.ClearDropdownData();
        this.StorageLoactionEntityObject = {
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetStorageLocationsDropdownService(this.StorageLoactionEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ SLocDropDown: tempData, sticky_show: false });
    }
    onSelectStorageLocation = (data: IKeyValueData[]) => {
        this.setState({ MD_StorageLocationID: data[0].key, MD_StorageLocationCode: data[0].value })
        this.ClearDropdownData();
    }
    DeliverySiteAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ GEN_MST_Address_ID: 0, MD_DeliveryPoint: '' });
        }
        this.ClearDropdownData();
        this.DeliverySiteEntityObject = {
            "EntityID": this.state.CustomerID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetDeliveryPointDataDropdownService(this.DeliverySiteEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].GEN_MST_Address_ID, value: getData[i].DeliveryPoint })
            }
        }
        this.setState({ DSiteDropDown: tempData, sticky_show: false });
    }
    onSelectDeliverySite = (data: IKeyValueData[]) => {
        this.setState({ GEN_MST_Address_ID: data[0].key, MD_DeliveryPoint: data[0].value })
        this.ClearDropdownData();
    }
    MaterialDescAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_SUoMID: 0, MD_SUoMIDQty: "", MD_MCode: "", MD_MaterialMasterID: 0, MD_MDescription: '' });
        }
        this.ClearDropdownData();
        this.MaterialDescEntityObject = {
            "TenantID": this.props.match.params.tid,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMCodeForSaleOrderDropdownService(this.MaterialDescEntityObject);
        var getData = JSON.parse(res.data.result);
        if (!getData.length) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.SKU_not_available'));
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ PartNoDropDown: tempData, MDescriptionAutocomplete: tempData, sticky_show: false });
    }
    onSelectMaterialDesc = (data: IKeyValueData[]) => {
        this.setState({ MD_MaterialMasterID: data[0].key, MD_MCode: data[0].value, sticky_show: false, MD_SUoMID: 0, MD_SUoMIDQty: "", })
        this.ClearDropdownData();
    }
    LoadUoMWithQtyAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_BUoMID: 0, MD_SUoMIDQty: "", MD_SUoMID: 0 });
        }
        this.ClearDropdownData();
        this.LoadUoMWithQtyEntityObject = {
            "MaterialID": this.state.MD_MaterialMasterID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetUoMQtyDropdownService(this.LoadUoMWithQtyEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.NoData'));
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMaster_UoMID, value: getData[i].UOM + ' / ' + getData[i].UoMQty })
                }
            }
        }
        this.setState({ SOUoMQtyDropDown: tempData, sticky_show: false });
    }
    onSelectLoadUoMWithQtySO = (data: IKeyValueData[]) => {
        this.setState({ MD_SUoMID: data[0].key, MD_SUoMIDQty: data[0].value })
        this.ClearDropdownData();
    }
    CIndentLoadUoMWithQtyAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_BUoMID: 0, MD_CustPOUoMIDQty: "", MD_CustPOUoMID: 0 });
        }
        this.ClearDropdownData();
        this.LoadUoMWithQtyEntityObject = {
            "MaterialID": this.state.MD_MaterialMasterID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetUoMQtyDropdownService(this.LoadUoMWithQtyEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.NoData'));
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMaster_UoMID, value: getData[i].UOM + ' / ' + getData[i].UoMQty })
                }
            }
        }
        this.setState({ CustomerIndentUoMDropDown: tempData, sticky_show: false });
    }
    onSelectLoadUoMWithCustomerIndentQty = (data: IKeyValueData[]) => {
        this.setState({ MD_CustPOUoMID: data[0].key, MD_CustPOUoMIDQty: data[0].value })
    }
    LoadKitAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        this.LoadKitIDEntityObject = {
            "MaterialID": this.state.MD_MaterialMasterID,
            "TenantID": this.props.match.params.tid
        }
        // const res: any = await this.OrderAutoCompleteServiceobj.getKitIDService(this.LoadKitIDEntityObject);
        // var getData = JSON.parse(res.data.entityObject.result);
        // var tempData = [];
        // if (res.status === 200) {
        //     if (getData.length === 0) {
        //         this.stickyText(true, 'error', 'Error', this.props.t('SalesOrderInfo_StickyMsg.No_Kit_Ids_are_Mapped'));
        //         return false;
        //     }
        //     else {
        //         for (var i = 0; i < getData.length; i++) {
        //             tempData.push({ key: getData[i].KitPlannerID, value: getData[i].KitCode })
        //         }
        //     }
        // }
        // this.setState({ KitDropDown: tempData, sticky_show: false });
    }
    onSelectKitID = (data: IKeyValueData[]) => {
        this.setState({ MD_KitPlannerID: data[0].key, MD_KitCode: data[0].value })
        this.ClearDropdownData();
    }
    CustomerIndentDataAutoComplete = async (prefix: string) => {
        if (prefix === "") {

            this.ClearDropdownData(); this.setState({ MD_CustomerPOID: 0, CID_CustPONumber: "", MD_CustPONumber: "", CID_CustomerPOID: 0 });
        }
        this.CustomerIndentDropdownEntityObject = {
            "SOHeaderID": this.state.SOHeaderID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCustomerPOdataDropdownService(this.CustomerIndentDropdownEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerPOID, value: getData[i].CustPONumber })
            }
        }
        this.setState({ CustomerIndentDropDown: tempData, sticky_show: false });
    }
    onSelectCustomerIndentCID = (data: IKeyValueData[]) => {
        this.setState({ MD_CustomerPOID: data[0].key, MD_CustPONumber: data[0].value })
    }
    CancleSO = async () => {
        let CancelSOEntityObject: CancelSOEntityObject = {
            "SOHeaderID": this.props.match.params.soid === undefined ? 0 : this.props.match.params.soid,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        };
        const res: any = await this.SalesOrderInfoServiceObj.CancleSOService(CancelSOEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.entityObject.result);
            var ID = getData ? getData[0].N : 0;
            if (ID === 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Cannot_cancel_as_the_Sales_order_is_configured_in_Outbound'));
                return false;
            }
            else if (ID === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.SO_Canceled_Successfully'));
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
            }
        }
    }
    public SaveOutwardData = async () => {
        if (this.state.TenantID === 0 || this.state.TenantID === undefined || this.state.TenantID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.SOTypeID === 0 || this.state.SOTypeID === undefined || this.state.SOTypeID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_SO_Type'));
            return false;
        }
        if (this.state.SOTypeID !== 17) {
            if (this.state.CustomerID === 0 || this.state.CustomerID === undefined || this.state.CustomerID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Customer'));
                return false;
            }
        }
        if (this.state.SODate === '' || this.state.SODate === undefined || this.state.SODate === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_SO_Date'));
            return false;
        }
        if (this.state.DeliveryDueDate === '' || this.state.DeliveryDueDate === undefined || this.state.DeliveryDueDate === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Delivery_Due_Date'));
            return false;
        }
        if (this.state.Discount > 12) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_Discount_less_than_12'));
            return false;
        }
        if (this.state.SOTypeID === 17) {
            if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Destination_Warehouse'));
                return false;
            }
        }
        if (this.state.Phone1.length) {
            if (this.state.Phone1.length > 0 && this.state.Phone1.length < 5) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_valid_Phone_Number'));
                return false;
            }
        }
        this.SaveUpdateOutwardOrderHeaderEntityObject =
        {
            "soHeaderID": this.props.match.params.soid === undefined ? 0 : this.props.match.params.soid,
            "soNumber": this.state.SONumber,
            "accountID": this.state.AccountID,
            "tenantID": this.state.TenantID,
            "customerID": this.state.CustomerID,
            "projectCode": this.state.ProjectCode.trim(),
            "shipmentAddress1": this.state.AddressLine1.trim(),
            "shipmentAddress2": this.state.AddressLine2.trim(),
            "city": this.state.CityName === undefined ? "" : this.state.CityName,
            "province": this.state.StateName === undefined ? "" : this.state.CityName,
            "zip": this.state.ZipCode === undefined ? "" : this.state.CityName,
            "countryMasterID": this.state.CountryMasterID === null ? 0 : this.state.CountryMasterID,
            "mobile": this.state.Phone1,
            "currencyID": 0, //this.state.CurrencyID,
            "departmentID": 0,// this.state.DepartmentID,
            "divisionID": 0,//this.state.DivisionID,
            "shipmentCharges": this.state.ShipmentCharges === undefined || this.state.ShipmentCharges === null ? "" : this.state.ShipmentCharges,
            "freightCompanyID": 0,//this.state.FreightCompanyID,
            "soTypeID": this.state.SOTypeID,
            "requestedBy": this.UserInfo.UserID,
            "soDate": this.state.SODate,
            "deliveryDueDate": this.state.DeliveryDueDate,
            "requirementNumber": this.state.RequirementNumber,
            "createdBy": this.UserInfo.UserID,
            "geN_MST_Address_ID": 0,//this.state.GEN_MST_Address_ID,
            "remarks": this.state.Remarks.trim(),
            "lastModifiedBy": this.UserInfo.UserID,
            "soTax": this.state.SOTax === undefined || this.state.SOTax === null ? "" : this.state.SOTax,
            "netValue": this.state.NetValue === undefined || this.state.NetValue === null ? "" : this.state.NetValue,
            "grossValue": this.state.GrossValue === undefined || this.state.GrossValue === null ? "" : this.state.GrossValue,
            "isActive": 1,
            "isDeleted": 0,
            "soStatusID": 1,
        };
        const res: any = await SalesOrderInfoStoreCreation.SaveUpdateOutwardOrderHeaderStore(this.SaveUpdateOutwardOrderHeaderEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var SOHeaderID = Number(getData);
            var TenantID = this.state.TenantID;
            if (Number(getData) > 0) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.SO_Header_Details_Created_Successfully'));
                setTimeout(() => {
                    this.props.history.push(
                        `${`/Orders/SalesOrderInfo`}/${SOHeaderID}/${TenantID}`
                    );
                }, 2000);
            }
            else {
                this.stickyText(true, 'warning', 'Warning', "Error while creation");
            }
        }
    }
    SaveUpdateCustomerDetails = async () => {
        if (this.state.CID_CustPONumber === '' || this.state.CID_CustPONumber === undefined || this.state.CID_CustPONumber === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_Customer_PO_Number'));
            return false;
        }
        if (this.state.CID_CustPODate === '' || this.state.CID_CustPODate === undefined || this.state.CID_CustPODate === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_Customer_PO_Date'));
            return false;
        }
        this.CustomerDetailsEntityObject =
        {
            "customerPOID": this.state.CID_CustomerPOID,
            "soHeaderID": this.state.SOHeaderID,
            "custPONumber": this.state.CID_CustPONumber.trim(),
            "custPODate": this.state.CID_CustPODate,
            "currencyID": 1,
            "exchangeRate": 0,
            "custPOValue": 0,
            "createdBy": this.UserInfo.UserID,
        }
        const res: any = await this.SalesOrderInfoServiceObj.SaveUpdateCustomerDetailsService(this.CustomerDetailsEntityObject);
        if (res.status === 200) {
            this.setState({ visibleCID: false, sticky_show: false });
            var getData = [];
            getData = JSON.parse(res.data.result);
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.Customer_PO_Details_Create_Successfully'));
            }
            else if (getData === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.Customer_PO_Details_Updated_Successfully'));
            }
            setTimeout(() => { this.componentDidMount() }, 2000)
        }
    }

    SaveUpdateMaterialDetails = async () => {
        if (this.state.MD_MaterialMasterID === 0 || this.state.MD_MaterialMasterID === undefined || this.state.MD_MaterialMasterID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_SKU'));
            return false;
        }
        if (this.state.MD_SUoMID === 0 || this.state.MD_SUoMID === undefined || this.state.MD_SUoMID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_SO_UoM_Qty'));
            return false;
        }
        var MD_SOQuantity: any = this.state.MD_SOQuantity;
        if (MD_SOQuantity === 0 || MD_SOQuantity === undefined || MD_SOQuantity === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_SO_Quantity'));
            return false;
        }
        if (this.state.MD_CustPONumber === '' || this.state.MD_CustPONumber === undefined || this.state.MD_CustPONumber === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Customer_PO'));
            return false;
        }
        if (this.state.MD_CustPOUoMIDQty === '' || this.state.MD_CustPOUoMIDQty === undefined || this.state.MD_CustPOUoMIDQty === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Customer_PO_UoM_Qty'));
            return false;
        }
        var MD_CustPOQuantity: any = this.state.MD_CustPOQuantity;
        if (MD_CustPOQuantity === 0 || MD_CustPOQuantity === undefined || MD_CustPOQuantity === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_Customer_PO_Qty'));
            return false;
        }
        if (this.state.MD_InvoiceDate === '' || this.state.MD_InvoiceDate === undefined || this.state.MD_InvoiceDate === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Enter_Invoice_Date'));
            return false;
        }
        if (this.state.MD_StorageLocationCode === '' || this.state.MD_StorageLocationCode === undefined || this.state.MD_StorageLocationCode === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_Select_Storage_Location'));
            return false;
        }
        if (Number(this.state.MD_SOQuantity) > Number(this.state.MD_CustPOQuantity)) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.SO_Quantity_cannot_be_greater_than_Customer_PO_Quantity'));
            return false;
        }
        this.MaterialDetailsEntityObject =
        {
            "soDetailsID": this.state.MD_SODetailsID,
            "soHeaderID": Number(this.props.match.params.soid),
            "lineNumber": this.state.MD_LineNumber,
            "materialMasterID": this.state.MD_MaterialMasterID,
            "materialMaster_SUoMID": this.state.MD_SUoMID,////////////
            "kitPlannerID": null,
            "soQuantity": MD_SOQuantity,
            "unitPrice": this.state.MD_UnitPrice,
            "materialMaster_CustPOUoMID": this.state.MD_CustPOUoMID,//////////////
            "customerPOID": this.state.MD_CustomerPOID,
            "custPOQuantity": MD_CustPOQuantity,
            "soDiscountInPercentage": this.state.MD_SODiscountInPercentage,
            "vatCode": "",
            "invoiceNo": this.state.MD_InvoiceNo.trim(),
            "invoiceDate": this.state.MD_InvoiceDate,
            "createdBy": this.UserInfo.UserID,
            "storeParameterIDS": "",
            "StoreParameterValues": "",
            "StorageLocationId": this.state.MD_StorageLocationID.toString(),
            "GEN_MST_Address_ID": this.state.GEN_MST_Address_ID === null ? "" : this.state.GEN_MST_Address_ID.toString(),
            "MfgDate": this.state.MD_MfgDate_Static,
            "ExpDate": this.state.MD_ExpDate_Static,
            "SerialNo": this.state.MD_SerialNo_Static === null ? '' : this.state.MD_SerialNo_Static.trim(),
            "BatchNo": this.state.MD_BatchNo_Static === null ? '' : this.state.MD_BatchNo_Static.trim(),
            "ProjectRefNo": this.state.MD_ProjectRefNo_Static === null ? '' : this.state.MD_ProjectRefNo_Static.trim(),

        }
        const res: any = await this.SalesOrderInfoServiceObj.SaveUpdateMaterialDetailsService(this.MaterialDetailsEntityObject);
        if (res.status === 200) {
            this.setState({ visibleMD: false, sticky_show: false });
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.SKU_Details_Created_Successfully'));
            }
            else if (ID === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.SKU_Details_Updated_Successfully'));
            }
            setTimeout(() => {
                this.handleCancelMD()
                this.componentDidMount()
            }, 2000)
        }
    }
    async CheckDeleteCustomerIndent(e: any, record: any) {
        let ids = this.state.CustomerPOIDs;
        if (e.target.checked) {
            ids.push(record.CID_CustomerPOID);
        }
        else {
            const index = ids.indexOf(record.CID_CustomerPOID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ CustomerPOIDs: ids, sticky_show: false });
        var myVar = this.state.CustomerPOIDs.join();
        this.setState({ POIds: myVar, sticky_show: false })
    }
    async DeleteCustomerIndentShow() {

        if (this.state.POIds.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_select_at_least_one'));
            return false;
        }
        this.setState({
            DeleteConfirmationShow: true,
            DeleteMessage: "Are you sure you want to delete ?"
        })
    }
    DeleteCustomerIndent = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false })
        if (this.state.StatusName === 'In Process') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.In_Process_SKU_details_can_not_be_deleted'));
            return false;
        }
        if (deleteconfirmation) {
            let DeleteCustomerIndentEntityObject = {
                "CustomerPOIDs": this.state.POIds,
                "UpdatedBy": this.UserInfo.UserID
            }
            if (this.state.POIds.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('SalesOrderInfo_StickyMsg.Please_select_at_least_one'));
            }
            else {
                const res: any = await this.SalesOrderInfoServiceObj.DeleteCustomerIndentDetailsService(DeleteCustomerIndentEntityObject);
                if (res.status === 200) {
                    this.stickyText(true, 'success', 'Success', this.props.t('SalesOrderInfo_StickyMsg.Customer_PO_Details_Successfully_Deleted'));
                    setTimeout(() => {
                        this.componentDidMount()
                    }, 2000);
                }
            }
        }
    }
    async CheckDeleteMaterialDetails(e: any, record: any) {
        let ids = this.state.SODetailsIDs;
        if (e.target.checked) {
            ids.push(record.MD_SODetailsID);
        }
        else {
            const index = ids.indexOf(record.MD_SODetailsID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ SODetailsIDs: ids, sticky_show: false });
        var myVar = this.state.SODetailsIDs.join();
        this.setState({ SOIds: myVar, sticky_show: false })
    }
    async SearchSKU() {
        this.MaterialDetailsEntityObject = {
            "SOHeaderID": this.props.match.params.soid,
            "MCode": this.state.MCode
        }
        SalesOrderInfoStoreCreation.getMaterialDetailsStore(this.MaterialDetailsEntityObject);
    }
    async componentDidMount() {
        document.title = "FalconWMS - Sales Order Info";
        if (this.props.match.params.soid !== undefined) {
            this.OutwardOrderHeaderDetailsEntityObject =
            {
                "SOHeaderID": Number(this.props.match.params.soid),
                "AccountID": this.UserInfo.AccountID
            }
            var getData = await SalesOrderInfoStoreCreation.getOutwardOrderHeaderDetailsStore(this.OutwardOrderHeaderDetailsEntityObject);
            if (getData.length) {
                this.setState({
                    ...this.state, ...getData[0],
                    ZipCode: getData[0].ZipCode,
                    StateName: getData[0].StateName,
                    CityName: getData[0].CityName,
                    sticky_show: false,
                    AddressLine1: getData[0].ShipmentAddress1 === null ? "" : getData[0].ShipmentAddress1,
                    AddressLine2: getData[0].ShipmentAddress2 === null ? "" : getData[0].ShipmentAddress2,
                    ProjectCode: getData[0].ProjectCode === null ? "" : getData[0].ProjectCode,
                    Remarks: getData[0].Remarks === null ? "" : getData[0].Remarks,
                    Phone1: getData[0].Mobile === null ? "" : getData[0].Mobile
                })
            }
            else {
                LoginStoreCreation.ErrorURL(true)
                return false
            }
            this.CustomerIndentEntityObject = {
                "SOHeaderID": Number(this.props.match.params.soid)
            }
            SalesOrderInfoStoreCreation.getCustomerIndentDetailsStore(this.CustomerIndentEntityObject);
            this.MaterialDetailsEntityObject = {
                "SOHeaderID": Number(this.props.match.params.soid),
                "MCode": ""
            }
            SalesOrderInfoStoreCreation.getMaterialDetailsStore(this.MaterialDetailsEntityObject);
        }
    }
    public handleChange = (e: any) => {
        if (e.target.name === "Phone1") {
            const re = /^[+0-9]*$/;
            if (re.test(e.target.value)) {
                this.setState({ Phone1: e.target.value });
            }
            else {
                this.setState({ Phone1: this.state.Phone1 });
            }
        }
        else if (e.target.name === "MD_SOQuantity" || e.target.name === "MD_CustPOQuantity") {
            const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else if (e.target.name === "Discount" || e.target.name === "MD_SODiscountInPercentage" || e.target.name === "MD_MRP_Static" || e.target.name === "ZipCode") {
            const re = /^[.1-9][0-9.]*$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else if (e.target.name === "ProjectCode" || e.target.name === "Remarks" || e.target.name === "AddressLine1" ||
            e.target.name === "AddressLine2" || e.target.name === "CityName" || e.target.name === "StateName" ||
            e.target.name === "MD_SerialNo_Static" || e.target.name === "MD_InvoiceNo" || e.target.name === "MD_BatchNo_Static" ||
            e.target.name === "MD_ProjectRefNo_Static") {
            var value = e.target.value.replace(/  +/g, ' ');
            if (e.target.value === " ") {
                this.setState({ ...this.state, [e.target.name]: '', sticky_show: false });
            }
            else {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
    }
    public handleChange1 = (e: any) => {
        let value = e.target.value.replace(/  +/g, ' ');
        if (e.target.name === "CID_CustPONumber") {
            const re = /^[A-Za-z0-9][ A-Za-z0-9-]*$/;
            if (e.target.value === "" || (re.test(value))) {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: value, sticky_show: false })
        }
    }

    render() {
        const { CustomerIndentDetailsList, MaterialDetailsList } = SalesOrderInfoStoreCreation;
        const OutwardOrderHeaderDetails = this.state;
        return (
            <Spin spinning={this.state.spin_loading}>
                <div>
                    <Content>
                        <div className="site-layout-background layout_height" >
                            <>
                                {
                                    this.state.DeleteConfirmationShow ?
                                        <DeleteConfirmationComponent
                                            display={this.state.DeleteConfirmationShow}
                                            DeleteMessageTitle={this.state.DeleteMessageTitle}
                                            DeleteMessage={this.state.DeleteMessage}
                                            sendData={this.DeleteCustomerIndent}
                                        />
                                        :
                                        <></>
                                }
                                {
                                    this.state.sticky_show ?
                                        <StickyText
                                            display={this.state.sticky_show}
                                            sticky_type={this.state.sticky_type}
                                            sticky_title={this.state.sticky_title}
                                            sticky_message={this.state.sticky_message}
                                            sendData={this.getDataFromSticky}
                                            key={this.state.sticky_title}
                                        />
                                        :
                                        <></>
                                }
                            </>
                            <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={18}>
                                    <h1>{this.state.StatusName}</h1>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6} >
                                    <NavLink className="nav-link" exact to='/Orders/SOList'>
                                        <Button><RollbackOutlined />{this.props.t('SalesOrderInfo.Back_To_List')}</Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Collapse defaultActiveKey={["1", "2", "3"]}>
                                <Panel header={this.props.t('SalesOrderInfo.Outward_Order_Header')} key="1">
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required disabled
                                                    name="SONumber"
                                                    value={OutwardOrderHeaderDetails.SONumber === null || OutwardOrderHeaderDetails.SONumber === undefined || OutwardOrderHeaderDetails.SONumber === '' ? 'New' : OutwardOrderHeaderDetails.SONumber}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('SalesOrderInfo.Outward_Order_Reference_No')}</label>
                                            </div>
                                        </Col>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.OutwardTypeDropDown}
                                                    onValueSelect={this.onSelectOutward}
                                                    defaultValue={this.state.SOType}
                                                    AutocompleteOnChange={this.OutwardDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.SOType}
                                                    label={this.props.t('SalesOrderInfo.Outward_Type')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="SODate"
                                                    min={new Date().toISOString().split('T')[0]}
                                                    onChange={this.handleChange}
                                                    value={this.state.SODate !== 'Invalid date' || this.state.SODate !== null ? moment(this.state.SODate).format("YYYY-MM-DD") : ''}
                                                />
                                                <label>{this.props.t('SalesOrderInfo.Outward_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.TenantDropDown}
                                                    onValueSelect={this.onSelectTenantData}
                                                    defaultValue={this.state.TenantName}
                                                    AutocompleteOnChange={this.TenantDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.TenantName}
                                                    label={this.props.t('SalesOrderInfo.Tenant')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.CustomerDropDown}
                                                    onValueSelect={this.onSelectCustomer}
                                                    defaultValue={this.state.CustomerName}
                                                    AutocompleteOnChange={this.CustomerAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.CustomerName}
                                                    disabled={this.state.SOTypeID === 17 ? true : false}
                                                    label={this.props.t('SalesOrderInfo.Customer')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                {
                                                    this.state.SOTypeID === 17 ? "" : <span className="required-label"></span>
                                                }
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    name="ProjectCode"
                                                    maxLength={20}
                                                    onChange={this.handleChange}
                                                    value={OutwardOrderHeaderDetails.ProjectCode}
                                                />
                                                <label>{this.props.t('SalesOrderInfo.Project_Code')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="DeliveryDueDate"
                                                    onChange={this.handleChange}
                                                    min={this.state.SODate}
                                                    value={this.state.DeliveryDueDate !== 'Invalid date' || this.state.DeliveryDueDate !== null ? moment(this.state.DeliveryDueDate).format("YYYY-MM-DD") : ''}
                                                />
                                                <label>{this.props.t('SalesOrderInfo.Delivery_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete="off"
                                                    onChange={this.handleChange}
                                                    name="Remarks"
                                                    maxLength={40}
                                                    defaultValue={this.state.Remarks}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Remarks')}</label>
                                            </div>
                                        </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        onChange={this.handleChange}
                                                        name="DeliverySite"
                                                        maxLength={40}
                                                        defaultValue={this.state.DeliverySite}
                                                        disabled
                                                    />
                                                    <label>Delivery Site</label>
                                                    {/* <SearchOutlined className="Icon_Align" /> */}
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        onChange={this.handleChange}
                                                        name="Discount"
                                                        maxLength={40}
                                                        defaultValue={ this.state.Discount === 0 ? "" : this.state.Discount}
                                                        disabled
                                                    />
                                                    <label>Discount</label>
                                                    {/* <SearchOutlined className="Icon_Align" /> */}
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        onChange={this.handleChange}
                                                        name="DestinationWarehouse"
                                                        maxLength={40}
                                                        defaultValue={this.state.DestinationWarehouse}
                                                        disabled
                                                    />
                                                    <label>Destination Warehouse</label>
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                        </Row>

                                    <br />
                                    <Row gutter={16}>
                                        <fieldset className="field">
                                            <legend className="legend_style">
                                                {this.props.t('SalesOrderInfo.Shipment_Address_Details')}
                                            </legend>
                                            <Row gutter={16}>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            onChange={this.handleChange}
                                                            maxLength={300}
                                                            name="AddressLine1"
                                                            value={OutwardOrderHeaderDetails.AddressLine1}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.Address_1')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            onChange={this.handleChange}
                                                            maxLength={300}
                                                            name="AddressLine2"
                                                            value={OutwardOrderHeaderDetails.AddressLine2}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.Address_2')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            name="CityName"
                                                            value={this.state.CityName}
                                                            onChange={this.handleChange}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.City')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            name="StateName"
                                                            value={this.state.StateName}
                                                            onChange={this.handleChange}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.State')}</label>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <Row gutter={16}>

                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.CountryDropDown}
                                                            onValueSelect={this.onSelectCountries}
                                                            defaultValue={this.state.CountryName}
                                                            AutocompleteOnChange={this.CountriesAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            key={this.state.CountryName}
                                                            label={this.props.t('SalesOrderInfo.Country')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            onChange={this.handleChange}
                                                            name="Phone1"
                                                            maxLength={16}
                                                            value={OutwardOrderHeaderDetails.Phone1}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.Phone_No')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete="off"
                                                            name="ZipCode"
                                                            value={this.state.ZipCode}
                                                            onChange={this.handleChange}
                                                        />
                                                        <label>{this.props.t('SalesOrderInfo.Zip_Code')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row  button-alignment" span={6}>
                                                    {
                                                        this.state.StatusName === 'Open' ? <Button onClick={() => this.CancleSO()}>{this.props.t('SalesOrderInfo.Cancel')} <CloseOutlined /></Button> : ""
                                                    }
                                                    {/* {
                                                        MaterialDetailsList.length < 1 || this.state.StatusName === '' ? <Button onClick={this.SaveOutwardData}>{this.props.t('SalesOrderInfo.Save')} <SaveOutlined /></Button> : ""
                                                    } */}
                                                </Col>
                                            </Row>
                                        </fieldset>
                                    </Row>
                                </Panel>
                                {
                                    Number(this.props.match.params.soid) ?
                                        <>
                                            <Panel header={this.props.t('SalesOrderInfo.Customer_PO_Details')} key="2">
                                                {/* <Row gutter={16}>
                                                    <Col className="gutter-row" span={18}></Col>
                                                    <Col className="gutter-row button-alignment" span={6} >
                                                        <Button onClick={() => this.showModalCID(0)}>{this.props.t('SalesOrderInfo.Add_Customer_PO')}<PlusOutlined /></Button>
                                                    </Col>
                                                </Row> */}
                                                <Row >
                                                    <Col className="gutter-row button-alignment" span={24}>
                                                        <Table
                                                            rowKey="SOHeaderID"
                                                            columns={this.Customer_Indent_Details}
                                                            dataSource={CustomerIndentDetailsList}
                                                            pagination={{
                                                                pageSizeOptions: pageSizeOptions,
                                                                showSizeChanger: true,
                                                                defaultPageSize: 25,
                                                                hideOnSinglePage: CustomerIndentDetailsList !== undefined ? CustomerIndentDetailsList.length <= 25 ? true : false : true
                                                            }}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Panel>
                                            <Panel header={this.props.t('SalesOrderInfo.SKU_Details')} key="3">
                                                <Row gutter={16}>
                                                    <Col className="gutter-row" span={15}></Col>
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Autocomplete
                                                                options={this.state.PartNoDropDown}
                                                                onValueSelect={this.onSelectMaterial}
                                                                defaultValue={this.state.MCode}
                                                                AutocompleteOnChange={this.SearchSKUAutoComplete}
                                                                aPICallRequired={true}
                                                                PrefixMinLenght={0}
                                                                key={this.state.MCode}
                                                                label={this.props.t('SalesOrderInfo.Search_SKU')}
                                                            />
                                                            <SearchOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                    <Col className="gutter-row  button-alignment" span={3}>
                                                        <Button onClick={() => this.SearchSKU()}>{this.props.t('SalesOrderInfo.Search')} <SearchOutlined /></Button>
                                                        {/* {
                                                            this.state.SOStatusID === 4 ? '' :
                                                                <Button onClick={() => this.showModalMD(0)} >{this.props.t('SalesOrderInfo.Add')} <PlusOutlined /></Button>
                                                        } */}
                                                    </Col>
                                                </Row>
                                                <Row gutter={16}>
                                                    <Col span={24} className="SO_Table_Scroll">
                                                        <Table
                                                            rowKey="index"
                                                            columns={this.Material_Details}
                                                            className="SOHeader_Table"
                                                            dataSource={MaterialDetailsList}
                                                            pagination={{
                                                                pageSizeOptions: pageSizeOptions,
                                                                showSizeChanger: true,
                                                                defaultPageSize: 10,
                                                                hideOnSinglePage: MaterialDetailsList !== undefined ? MaterialDetailsList.length <= 10 ? true : false : true
                                                            }}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Panel>
                                        </>
                                        : null
                                }
                            </Collapse>
                            <Fragment>
                                <Modal
                                    visible={this.state.visibleCID}
                                    title={this.props.t('SalesOrderInfo.Customer_PO_Details')}
                                    onOk={this.handleOkCID}
                                    onCancel={this.handleCancelCID}
                                    className="Model"
                                    footer={[
                                        <Button key="Close" onClick={this.handleCancelCID}>
                                            {this.props.t('SalesOrderInfo.Close')}<CloseOutlined />
                                        </Button>,
                                        <Button key="Clear" onClick={this.handleOkCID}>
                                            {this.props.t('SalesOrderInfo.Clear')}<ClearOutlined />
                                        </Button>,
                                        <Button key="save" onClick={() => this.SaveUpdateCustomerDetails()}>
                                            {this.props.t('SalesOrderInfo.Save')}<SaveOutlined />
                                        </Button>
                                    ]}
                                >
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={12}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="CID_CustPONumber"
                                                        value={this.state.CID_CustPONumber}
                                                        onChange={this.handleChange1}
                                                        maxLength={15}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Customer_PO_Number')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={12}>
                                                <div className="divFlex">
                                                    <input type="date"
                                                        name="CID_CustPODate"
                                                        min={this.state.SODate ? this.state.SODate.slice(0, 10) : ""}
                                                        value={this.state.CID_CustPODate !== 'Invalid date' || this.state.CID_CustPODate !== null ? moment(this.state.CID_CustPODate).format("YYYY-MM-DD") : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Customer_PO_date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                        </Row>
                                    </>
                                </Modal>
                                <Modal
                                    visible={this.state.visibleMD}
                                    title={this.props.t('SalesOrderInfo.SKU_Details')}
                                    onOk={this.handleOkMD}
                                    onCancel={this.handleCancelMD}
                                    className="POModel"
                                    footer={[
                                        <Button key="Close" onClick={this.handleCancelMD}>
                                            {this.props.t('SalesOrderInfo.Close')} <CloseOutlined />
                                        </Button>,
                                        <Button key="clear" onClick={this.handleOkMD}>
                                            {this.props.t('SalesOrderInfo.Clear')} <ClearOutlined />
                                        </Button>,
                                        <Button key="save" onClick={() => this.SaveUpdateMaterialDetails()}>
                                            {this.props.t('SalesOrderInfo.Save')}<SaveOutlined />
                                        </Button>
                                    ]}
                                >
                                    <>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.PartNoDropDown}
                                                        onValueSelect={this.onSelectMaterialDesc}
                                                        defaultValue={this.state.MD_MCode}
                                                        AutocompleteOnChange={this.MaterialDescAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_MCode}
                                                        label={this.props.t('SalesOrderInfo.SKU')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.SOUoMQtyDropDown}
                                                        onValueSelect={this.onSelectLoadUoMWithQtySO}
                                                        defaultValue={this.state.MD_SUoMIDQty}
                                                        AutocompleteOnChange={this.LoadUoMWithQtyAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_SUoMIDQty}
                                                        label={this.props.t('SalesOrderInfo.SO_UoM_Qty')}
                                                    /><SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.KitDropDown}
                                                        onValueSelect={this.onSelectKitID}
                                                        defaultValue={this.state.MD_KitCode}
                                                        AutocompleteOnChange={this.LoadKitAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_KitCode}
                                                        label={this.props.t('SalesOrderInfo.Kit_id')}
                                                    /><SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_SOQuantity"
                                                        value={this.state.MD_SOQuantity === 0 ? '' : this.state.MD_SOQuantity}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.SO_Qty')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_UnitPrice"
                                                        maxLength={6}
                                                        value={this.state.MD_UnitPrice}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Unit_Price')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.CustomerIndentDropDown}
                                                        onValueSelect={this.onSelectCustomerIndentCID}
                                                        defaultValue={this.state.MD_CustPONumber}
                                                        AutocompleteOnChange={this.CustomerIndentDataAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_CustPONumber}
                                                        label={this.props.t('SalesOrderInfo.Customer_PO')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.CustomerIndentUoMDropDown}
                                                        onValueSelect={this.onSelectLoadUoMWithCustomerIndentQty}
                                                        defaultValue={this.state.MD_CustPOUoMIDQty}
                                                        AutocompleteOnChange={this.CIndentLoadUoMWithQtyAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_CustPOUoMIDQty}
                                                        label={this.props.t('SalesOrderInfo.Customer_PO_UoM_Qty')}
                                                    /><SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_CustPOQuantity"
                                                        value={this.state.MD_CustPOQuantity === 0 ? '' : this.state.MD_CustPOQuantity}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Customer_PO_Qty')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_SODiscountInPercentage"
                                                        maxLength={6}
                                                        value={this.state.MD_SODiscountInPercentage}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Discount')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_InvoiceNo"
                                                        maxLength={20}
                                                        value={this.state.MD_InvoiceNo}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Invoice_No')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="date" autoComplete="off"
                                                        name="MD_InvoiceDate"
                                                        min={this.state.SODate ? this.state.SODate.slice(0, 10) : ""}
                                                        value={this.state.MD_InvoiceDate !== 'Invalid date' || this.state.MD_InvoiceDate !== null ? moment(this.state.MD_InvoiceDate).format("YYYY-MM-DD") : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Invoice_Date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.SLocDropDown}
                                                        onValueSelect={this.onSelectStorageLocation}
                                                        defaultValue={this.state.MD_StorageLocationCode}
                                                        AutocompleteOnChange={this.StorageLocationAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_StorageLocationCode}
                                                        label={this.props.t('SalesOrderInfo.Storage_Location')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.DSiteDropDown}
                                                        onValueSelect={this.onSelectDeliverySite}
                                                        defaultValue={this.state.MD_DeliveryPoint}
                                                        AutocompleteOnChange={this.DeliverySiteAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.MD_DeliveryPoint}
                                                        label={this.props.t('SalesOrderInfo.Delivery_Site')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="date"
                                                        max={this.state.MD_ExpDate_Static}
                                                        name="MD_MfgDate_Static"
                                                        value={this.state.MD_MfgDate_Static !== 'Invalid date' || this.state.MD_MfgDate_Static !== null ? moment(this.state.MD_MfgDate_Static).format("YYYY-MM-DD") : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Mfg_Date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="date"
                                                        min={this.state.MD_MfgDate_Static}
                                                        name="MD_ExpDate_Static"
                                                        value={this.state.MD_ExpDate_Static !== 'Invalid date' || this.state.MD_ExpDate_Static !== null ? moment(this.state.MD_ExpDate_Static).format("YYYY-MM-DD") : ''}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Exp_Date')}</label>
                                                    <CalendarOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_SerialNo_Static"
                                                        maxLength={40}
                                                        value={this.state.MD_SerialNo_Static}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Serial_No')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_BatchNo_Static"
                                                        maxLength={20}
                                                        value={this.state.MD_BatchNo_Static}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.Batch_No')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_ProjectRefNo_Static"
                                                        maxLength={20}
                                                        value={this.state.MD_ProjectRefNo_Static}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.ProjectRefNo')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete="off"
                                                        name="MD_MRP_Static"
                                                        maxLength={6}
                                                        value={this.state.MD_MRP_Static}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('SalesOrderInfo.MRP')}</label>
                                                </div>
                                            </Col>
                                        </Row>
                                    </>
                                </Modal>
                                <Modal
                                    visible={this.state.ShowEditSLOCPopUp}
                                    title={this.props.t('SalesOrderInfo.SKU_Details')}
                                    onOk={()=>this.UpdateSLOC()}
                                    onCancel={this.handleCancelSLOCPopUp}
                                    footer={[
                                        <Button key="save" onClick={() => this.UpdateSLOC()}>
                                            Update<SaveOutlined />
                                        </Button>
                                    ]}
                                >
                                <Row>
                                    <Col className="gutter-row" span={24}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.SLocDropDown}
                                                onValueSelect={this.onSelectStorageLocation}
                                                defaultValue={this.state.MD_StorageLocationCode}
                                                AutocompleteOnChange={this.StorageLocationAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.MD_StorageLocationCode}
                                                label={this.props.t('SalesOrderInfo.Storage_Location')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                                </Modal>
                                </Fragment>
                            </Card>
                        </div>
                    </Content>
                </div>
            </Spin>
        )
    }
}
export default withTranslation()(SalesOrderInfo);