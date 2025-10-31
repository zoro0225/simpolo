import { Row, Col, Layout, Button, Table, Card, Pagination } from 'antd'
import { SearchOutlined, FileExcelOutlined, CalendarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { IKeyValueData } from '../../mInventory/CycleCountList/CycleCountListUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundDetailsStoreCreation } from '../../mReports/OutboundDetails_Report/OutboundDetailsReportStore.store'
import XLSX from 'xlsx-color';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { DeliveryCreationService } from '../../mOutbound/DeliveryCreation/DeliveryCreationService.service';
import { PickListService } from '../../mOutbound/PickList/PickListService.service';

const { Content } = Layout;


interface IOutboundSummary {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    CustomerDropdownData: IKeyValueData[],
    LoadSheetNoDropdownData: IKeyValueData[],
    OutboundNoDropdownData: IKeyValueData[],
    SoNoDropdownData: IKeyValueData[],
    OrderTypeDropDown: IKeyValueData[],
    VehicleNumberDropdownData: IKeyValueData[],
    GroupOBDDropdownData : IKeyValueData[],
    //
    WarehouseID: number
    WHCode: string
    //
    TenantID: number
    TenantCode: string
    //
    MaterialMasterID: number
    MCode: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
    //
    CustomerName: string
    CustomerID: number
    //
    LoadSheetId: number
    LoadSheetNo: string
    //
    SOHeaderID: number
    SONumber: string
    //
    OutboundID: number
    OBDNumber: string
    FromTime: string
    ToTime: string
    PageSize: number,
    PageIndex: number,
    TotalCount: number
    OrderTypeID: number
    OrderType:string,
    VehicleNumber : string,
    GroupOBD : string,
    TokenNumberDropdownData : IKeyValueData[],
    TokenNumber : '',
    LoadingPoint : '',
    LoadingPointID : 0,
    LoadingPointDropdownData : IKeyValueData[]
}
@observer
class OutboundDetailsReport extends React.Component<any, IOutboundSummary> {
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    CustomerEntityObject: any = [];
    TenantEntityObject: any = [];
    SONumbersEntityObject: any = [];
    SOutBoundEntityObject: any = [];
    SheetNumberEntityObject: any = [];
    OutboundSummaryServiceEntityObj: any = [];
    OutboundServiceobj: DeliveryCreationService;
    outboundServiceobj: PickListService;
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundServiceobj = new DeliveryCreationService();
        this.outboundServiceobj = new PickListService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            CustomerDropdownData: [],
            LoadSheetNoDropdownData: [],
            OutboundNoDropdownData: [],
            SoNoDropdownData: [],
            OrderTypeDropDown:[],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FromDate: '',
            ToDate: '',
            CustomerName: '',
            CustomerID: 0,
            LoadSheetId: 0,
            LoadSheetNo: '',
            SOHeaderID: 0,
            SONumber: '',
            OutboundID: 0,
            OBDNumber: '',
            FromTime: '',
            ToTime: '',
            PageSize: 25,
            PageIndex: 1,
            TotalCount: 0,
            OrderTypeID: 0,
            OrderType: "",
            VehicleNumber : '',
            VehicleNumberDropdownData: [],
            GroupOBD : '',
            GroupOBDDropdownData : [],
            TokenNumberDropdownData : [],
            TokenNumber : '',
            LoadingPoint : '',
            LoadingPointID : 0,
            LoadingPointDropdownData : []
        }
        this.columns = [
            { title: `${this.props.t('OutboundSummary.S_No')}`, align: 'right', dataIndex: 'RID', width: 10 },
            { title: `${this.props.t('OutboundSummary.WH_Code')}`, dataIndex: 'WHCode' },
            { title: `${this.props.t('OutboundSummary.Tenant_Code')}`, dataIndex: 'TenantCode' },
            { title: 'Order Type', dataIndex: 'OrderType' },
            { title: `${this.props.t('OutboundSummary.Customer')}`, dataIndex: 'CustomerName',render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('OutboundSummary.SO_NO')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('OutboundSummary.VLPD_Number')}`, dataIndex: 'VLPDNumber' },
            { title: `${this.props.t('OutboundSummary.OBD_NO')}`, dataIndex: 'OBDNumber' },
            // { title: 'OrderID', dataIndex: 'OrderID' },
            { title: `${this.props.t('OutboundSummary.OBD_Status')}`, dataIndex: 'DeliveryStatus' },
            { title: `${this.props.t('OutboundSummary.Shipment_Type')}`, dataIndex: 'ShipmentType' },
            // { title: `${this.props.t('OutboundSummary.AWB_No')}`, dataIndex: 'AWBNo' },
            // { title: `${this.props.t('OutboundSummary.Courier')}`, dataIndex: 'courier' },
            { title: `${this.props.t('OutboundSummary.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('OutboundSummary.Description')}`, dataIndex: 'MDescription' },
            { title: 'SLOC', dataIndex: 'Code' },
            { title: `${this.props.t('OutboundSummary.Mfg_Date')}`, dataIndex: 'MfgDate', render: (text: any) => <span className='Nowrap'>{text?.split('T')[0]}</span> },
            { title: `${this.props.t('OutboundSummary.Exp_Date')}`, dataIndex: 'ExpDate', render: (text: any) => <span className='Nowrap'>{text?.split('T')[0]}</span> },
            { title: `${this.props.t('OutboundSummary.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('OutboundSummary.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('OutboundSummary.Vehicle_Number')}`, dataIndex: 'VehicleNumber' },
            { title: "Token Number", dataIndex: 'TokenNumber' },
            { title: "Load Point", dataIndex: 'LoadingPoint' },
            { title: `${this.props.t('OutboundSummary.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('OutboundSummary.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: "Order Qty", dataIndex: 'InvoiceQty', align: 'right' },
            // { title: `${this.props.t('OutboundSummary.Assigned_Qty')}`, dataIndex: 'AssignedQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Release_Qty')}`, dataIndex: 'AssignedQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Sorting_Qty')}`, dataIndex: 'SortingQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Loaded_Qty')}`, dataIndex: 'LoadQty', align: 'right' },
            { title: `${this.props.t('OutboundSummary.PGI_Qty')}`, dataIndex: 'PGIQuantity', align: 'right' },
            { title: `${this.props.t('OutboundSummary.Delivery_Doc_Time')}`, dataIndex: 'DeliveryDocTime', render: (text: any, record: any, index: any) => <span> {text === null ? '' : text?.split('T')[0]}</span> },
            { title: `${this.props.t('OutboundSummary.PGI_Updated_Time')}`, dataIndex: 'PGIUpdatedTime', render: (text: any, record: any, index: any) =><span> {text === null ? '' : (text)}</span> },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            CustomerDropdownData: [],
            LoadSheetNoDropdownData: [],
            OutboundNoDropdownData: [],
            GroupOBDDropdownData : [],
            VehicleNumberDropdownData : []
        })
    }
    export = async () => {

        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime);
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_From_Date'));
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_To_Date'));
            return false;
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "OrderTypeID": this.state.OrderTypeID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": 250000,
            "PageIndex": 1,
            "SOHeaderId": 0,
            "LoadSheetID": 0,
            "IsForExcel": 1,
        }
        const res: any = await OutboundDetailsStoreCreation.WarehouseOperatorDataExportStore(this.OutboundSummaryServiceEntityObj);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 16 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 17 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "OutboundDetailsReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.No_data_to_export'));
            this.componentDidMount();
        }
    }
    OutBoundTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '' })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: any = {
            UserId: this.UserInfo.UserID,
            prefix: prefix,
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        const getData = JSON.parse(res.data.result)
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData })
    }
    onSelectOutBound = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundTenantTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('IBSummaryReport_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let TenantEntityObject: any = {
            whid: this.state.WarehouseID,
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(TenantEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectOutBoundTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundCustomerAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (prefix === '') {
            this.setState({
                CustomerID: 0, CustomerName: ''
            })
        }
        this.ClearDropdownData();
        this.CustomerEntityObject = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCustmerData_RPRTService(this.CustomerEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerID, value: getData[i].CustomerName })
            }
        }
        this.setState({ CustomerDropdownData: tempData })
    }
    onSelectOutBoundCustomer = (data: IKeyValueData[]) => {
        this.setState({ CustomerID: data[0].key, CustomerName: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundSheetNoAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({

            })
        }
        this.ClearDropdownData();
        this.SheetNumberEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "TenantId": this.state.TenantID,
            "prefix": prefix
        }
        // const res: any = await this.DropdownServiceobj.getSheetNumberService(this.SheetNumberEntityObject);
        // const getData = JSON.parse(res.data.entityObject.result);
        // const tempData = []
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].LoadSheetId, value: getData[i].LoadSheetNo })
        //     }
        // }
        // this.setState({ LoadSheetNoDropdownData: tempData })
    }
    onSelectOutBoundSheetNo = (data: IKeyValueData[]) => {
        this.setState({ LoadSheetId: data[0].key, LoadSheetNo: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundNoAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (prefix === '') {
            this.setState({})
        }
        this.ClearDropdownData();
        this.SOutBoundEntityObject = {
            "tenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID,
            "prefix": prefix,
            "Isreport":1
        }
        const res: any = await this.DropdownServiceobj.GetLoadOBDNumbersDropDownService(this.SOutBoundEntityObject);
        const getData = JSON.parse(res.data.result).Table;
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].OutBoundID, value: getData[i].OBDNumber })
            }
        }
        this.setState({ OutboundNoDropdownData: tempData })
    }
    onSelectOutBoundNo = (data: IKeyValueData[]) => {
        this.setState({ OutboundID: data[0].key, OBDNumber: data[0].value })
        this.ClearDropdownData();
    }
    OutBoundSonoAutoComplete = async (prefix: string) => {
        if (this.state.OutboundID === undefined || this.state.OutboundID === null || this.state.OutboundID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Outbound_No'));
            return false;
        }
        if (prefix === '') {
            this.setState({})
        }
        this.SONumbersEntityObject = {
            "outboundID": this.state.OutboundID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetSONumbers_RPRTService(this.SONumbersEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SOHeaderID, value: getData[i].SONumber })
            }
        }
        this.setState({ SoNoDropdownData: tempData })
    }
    onSelectOutBoundSOno = (data: IKeyValueData[]) => {
        this.setState({ SOHeaderID: data[0].key, SONumber: data[0].value })
        this.ClearDropdownData();
    }
    OrderTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ OrderTypeID: 0, OrderType: "" });
        }
        this.ClearDropdownData();
        let SOOrderTypeEntityObject: any = {
            prefix: prefix,
        };
        const res: any =
            await this.DropdownServiceobj.getSO_OrderTypeDropdownService(SOOrderTypeEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].SOTypeID,
                    value: getData[i].SoType,
                });
            }
        }
        this.setState({ OrderTypeDropDown: tempData });
    };
    onSelectOrderType = (data: IKeyValueData[]) => {
        this.setState({ OrderTypeID: data[0].key, OrderType: data[0].value });
        this.ClearDropdownData();
    };
    VehicleNumberAutoComplete = async (prefix: any) => {
            if (prefix === "") {
                this.setState({ VehicleNumber: '' })
            }
            this.ClearDropdownData();
            if (this.state.WarehouseID === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
                return false;
            }
            // if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Tenant')}`);
            //     return false;
            // }
            let SOTypeEntityObject = {
                "tenantid": this.state.TenantID,
                "warehouseid": this.state.WarehouseID,
                "prefix": prefix
            }
            const res: any = await this.OutboundServiceobj.getVehicleNumberForOBDService(SOTypeEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result).Table;
                if (getData.length === 0) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
                }
                else {
                    var tempData: any = [];
                    for (var i = 0; i < getData.length; i++) {
                        tempData.push({ key: i+1, value: getData[i].VehicleNo })
                    }
                    this.setState({ VehicleNumberDropdownData: tempData, sticky_show: false });
                }
            }
        }
    onSelectVehicleNumber = (data: any) => {
        this.setState({ VehicleNumber: data[0].value });
        this.ClearDropdownData();
    }
    GroupOBDAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ GroupOBD: "", GroupOBDDropdownData: [] })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let GroupOBDEntityObject = {
            "warehouseid": this.state.WarehouseID,
            "tenantid": this.state.TenantID,
            "Prefix": prefix
        }
        const res: any = await this.outboundServiceobj.getGroupOBDService(GroupOBDEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData: any = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.NoData')}`);
                return false;
            }
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].id, value: getData[i].vlpdnumber })
            }
        }
        this.setState({ GroupOBDDropdownData: tempData, sticky_show: false });
    }
    onSelectGroupOBD = (data: any) => {
        this.setState({ GroupOBD: data[0]?.value })
        this.ClearDropdownData();
    }

    LoadingPointAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ LoadingPoint: '', LoadingPointID: 0 })
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            "logintenantid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.getLoadingPointsService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LoadingPointID, value: getData[i].LoadingPoint })
                }
                this.setState({ LoadingPointDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectLoadingPoint = (data: any) => {
        this.setState({ LoadingPointID: data[0]?.key, LoadingPoint: data[0]?.value })
        this.ClearDropdownData();
    }
    TokenNumberAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ TokenNumber: '' })
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            "logintenantid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.getTokenNumberService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({
                        key: i + 1,
                        value: getData[i].TokenNumber
                    });
                }
                this.setState({ TokenNumberDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectTokenNumber = (data: any) => {
        this.setState({ TokenNumber: data[0]?.value })
        this.ClearDropdownData();
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_message: message,
            sticky_title: title,
        })
        return false;
    }
    getDatafromChild(val: boolean) {
        this.setState({
            sticky_show: val
        })
    }
    onChangePagination = async (page: any, PageSize: any) => {
        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime)
        if (page === 0) {
            page = 1
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "OrderTypeID": this.state.OrderTypeID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": PageSize,
            "PageIndex": page,
            "SOHeaderId": 0,
            "LoadSheetID": 0
        }
        this.setState({ PageSize: PageSize,PageIndex:page })
        const TotalCount: any = await OutboundDetailsStoreCreation.GetWarehouseOperatorDataStore(this.OutboundSummaryServiceEntityObj);
        if (TotalCount) {

        }
    };
    async ViewReports() {
        const date = this.state.FromDate;
        const time = this.state.FromTime;
        const DateTime = (date + " " + time)
        const TDate = this.state.ToDate;
        const Ttime = this.state.ToTime;
        const TTime = (TDate + " " + Ttime)
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_From_Date'));
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_To_Date'));
            return false;
        }
        this.OutboundSummaryServiceEntityObj = {
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "OrderTypeID": this.state.OrderTypeID,
            "FromDate": DateTime,
            "ToDate": TTime,
            "CustomerID": this.state.CustomerID,
            "OutboundID": this.state.OutboundID,
            "PageSize": this.state.PageSize,
            "PageIndex": this.state.PageIndex,
            "SOHeaderId": 0,
            "LoadSheetID": 0,
            "VehicleNumber":this.state.VehicleNumber,
            "VLPDNumber" : this.state.GroupOBD,
            "TokenNumber" : this.state.TokenNumber,
            "LoadingPointID" : this.state.LoadingPointID
        }
        const TotalCount: any = await OutboundDetailsStoreCreation.GetWarehouseOperatorDataStore(this.OutboundSummaryServiceEntityObj);
        if (TotalCount === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.No_data_found'));
            this.setState({ TotalCount: 0 })
        }
        else {
            this.setState({ TotalCount: TotalCount })
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Outbound Details Report";
        OutboundDetailsStoreCreation.ClearStore()
    }
    public render() {
        const { OutboundSummaryReturns } = OutboundDetailsStoreCreation
        const { TotalCount } = this.state;
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {
                                this.state.sticky_show ?
                                    <StickyText
                                        display={this.state.sticky_show}
                                        sticky_type={this.state.sticky_type}
                                        sticky_title={this.state.sticky_title}
                                        sticky_message={this.state.sticky_message}
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectOutBound}
                                            AutocompleteOnChange={this.OutBoundTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('OutboundSummary.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectOutBoundTenant}
                                            AutocompleteOnChange={this.OutBoundTenantTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantCode}
                                            key={this.state.TenantCode}
                                            label={this.props.t('OutboundSummary.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.CustomerDropdownData}
                                            onValueSelect={this.onSelectOutBoundCustomer}
                                            AutocompleteOnChange={this.OutBoundCustomerAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.CustomerName}
                                            key={this.state.CustomerName}
                                            label={this.props.t('OutboundSummary.Customer')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OutboundNoDropdownData}
                                            onValueSelect={this.onSelectOutBoundNo}
                                            AutocompleteOnChange={this.OutBoundNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.OBDNumber}
                                            key={this.state.OBDNumber}
                                            label={this.props.t('OutboundSummary.Outbound_No')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>

                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SoNoDropdownData}
                                            onValueSelect={this.onSelectOutBoundSOno}
                                            AutocompleteOnChange={this.OutBoundSonoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.SONumber}
                                            key={this.state.SONumber}
                                            label={this.props.t('OutboundSummary.SO_NO')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OrderTypeDropDown}
                                            onValueSelect={this.onSelectOrderType}
                                            defaultValue={this.state.OrderType}
                                            AutocompleteOnChange={this.OrderTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.OrderType}
                                            label="Order Type"
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.From_Date')}</label>
                                        <span className="required-label"></span>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="time"
                                            name="FromTime"
                                            defaultValue={this.state.FromTime} onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('OutboundSummary.From_Time')}</label>
                                        <ClockCircleOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.To_Date')}</label>
                                        <span className="required-label"></span>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="time"
                                            name="ToTime"
                                            defaultValue={this.state.ToTime} onChange={this.handleChange} />
                                        <label>{this.props.t('OutboundSummary.To_Time')}</label>
                                        <ClockCircleOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.VehicleNumberDropdownData}
                                            defaultValue={this.state.VehicleNumber}
                                            onValueSelect={this.onSelectVehicleNumber}
                                            AutocompleteOnChange={this.VehicleNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.VehicleNumber}
                                            label={this.props.t('OutboundSummary.Vehicle_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LoadingPointDropdownData}
                                            defaultValue={this.state.LoadingPoint}
                                            onValueSelect={this.onSelectLoadingPoint}
                                            AutocompleteOnChange={this.LoadingPointAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.LoadingPoint}
                                            label={t('DeliveryCreation.Loading_Point')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TokenNumberDropdownData}
                                            defaultValue={this.state.TokenNumber}
                                            onValueSelect={this.onSelectTokenNumber}
                                            AutocompleteOnChange={this.TokenNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TokenNumber}
                                            label={t('DeliveryCreation.Token_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.GroupOBDDropdownData}
                                                defaultValue={this.state.GroupOBD}
                                                onValueSelect={this.onSelectGroupOBD}
                                                AutocompleteOnChange={this.GroupOBDAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.GroupOBD}
                                                label={this.props.t('PickList.Group_OBD_No')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('OutboundSummary.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('OutboundSummary.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {OutboundSummaryReturns.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="UniqueID"
                                                className="table-striped-rows"
                                                columns={this.columns}
                                                dataSource={OutboundSummaryReturns}
                                                pagination={false}
                                                summary={(pageData) => {
                                                    const totalInvoiceQty = pageData.reduce((sum, row) => sum + (row.InvoiceQty || 0), 0);
                                                    const totalAssignedQty = pageData.reduce((sum, row) => sum + (row.AssignedQty || 0), 0);
                                                    const totalPickedQty = pageData.reduce((sum, row) => sum + (row.PickedQty || 0), 0);
                                                    const totalSortingQty = pageData.reduce((sum, row) => sum + (row.SortingQty || 0), 0);
                                                    const totalLoadQty = pageData.reduce((sum, row) => sum + (row.LoadQty  || 0), 0);
                                                    const totalPGIQuantity = pageData.reduce((sum, row) => sum + (row.PGIQuantity || 0), 0);
                                                    return (
                                                        <>
                                                            <Table.Summary.Row>
                                                                <Table.Summary.Cell index={0}><h3>Total</h3></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={1}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={2}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={3}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={4}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={5}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={6}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={7}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={8}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={9}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={10}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={11}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={12}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={13}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={14}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={15}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={16}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={17}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={18}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={27}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={28}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={29}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={19}><h4 className="align_right">{totalInvoiceQty}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={20}><h4 className="align_right">{totalAssignedQty}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={21}><h4 className="align_right">{totalPickedQty}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={22}><h4 className="align_right">{totalSortingQty}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={23}><h4 className="align_right">{totalLoadQty}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={24}><h4 className="align_right">{totalPGIQuantity}</h4></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={25}></Table.Summary.Cell>
                                                                <Table.Summary.Cell index={26}></Table.Summary.Cell>
                                                            </Table.Summary.Row>
                                                        </>
                                                    );
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
                            {
                                TotalCount < 25 ? "" :
                                    <Pagination
                                        total={TotalCount}
                                        defaultPageSize={this.state.PageSize}
                                        defaultCurrent={this.state.PageIndex}
                                        onChange={this.onChangePagination}
                                        pageSizeOptions={pageSizeOptions}
                                        showSizeChanger
                                    />
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(OutboundDetailsReport);