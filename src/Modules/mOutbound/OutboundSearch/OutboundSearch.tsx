import { Button, Col, Row, Layout, Table, Tooltip, Select, Card, Pagination, Modal } from 'antd'
import React, { MouseEventHandler } from 'react'
import { FileSearchOutlined, SearchOutlined, FileExcelOutlined, EditOutlined, CalendarOutlined } from '@ant-design/icons';
import { IKeyValueData, IOutboundSearch } from './OutboundSearchUtils';
import { Service } from '../../../common/axiosSetup';
import { OutboundSearchStoreCreation } from './OutboundSearchStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';
import XLSX from 'xlsx-color';
import FileSaver from 'file-saver';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { Adminstration } from '../../../common/Services/AdminstrationAutoComplete/AdministrationAutoComplete';
import { OutboundSearchService } from './OutboundSearchService.service';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { DeliveryCreationService } from '../DeliveryCreation/DeliveryCreationService.service';
const { Content } = Layout;
const { Option } = Select;

declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}
@observer
class OutboundSearch extends React.Component<any, IOutboundSearch> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    PrintDropdownServiceobj: Adminstration;
    SearchOutboundObj: OutboundSearchService
    OutboundServiceobj: DeliveryCreationService;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    OutboundSearchEntityObject: any = [];
    UserInfo: UserInfoEntity;
    checkedIDsTemp: any;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.PrintDropdownServiceobj = new Adminstration();
        this.SearchOutboundObj = new OutboundSearchService()
        this.OutboundServiceobj = new DeliveryCreationService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            OutboundTypeDropdownData: [],
            DeliveryStatusDropDown : [],
            VehicleNumberDropdownData: [],
            show: false,
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            DocumentTypeID: 0,
            DocumentType: '',
            FromDate: '',
            ToDate: '',
            DeliveryStatusID: 0,
            CategoryID: 0,
            SearchText: '',
            AWBNo: '',
            DueDate: '',
            selectedRowKeys: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            checkedIDsTempArray: [],
            checkedIDsTemp: "",
            selectedRecordData: [],
            AWBNoslip: [],
            Addressslip: "",
            Courierslip: "",
            CustomerNameslip: "",
            MobileNoslip: "",
            Notesslip: "",
            SODateslip: "",
            SONumberslip: "",
            ZipCodeslip: "",
            TenantCode: "",
            TotalCount: 0,
            TotalRecords: 0,
            SerialNmberPopUpShow: false,
            LTropdownData: [],
            LabelTypeID: 0,
            LabelType: '',
            Cartons:'',
            DeliveryStatus :'',
            VehicleNumber: '',
            LoadingPointDropdownData : [],
            LoadingPointID : 0,
            LoadingPoint : "",
            TokenNumberDropdownData : [],
            TokenNumber : ""
        }
        this.columns = [
            { title: "Tenant Code", dataIndex: 'TenantCode', width: 90 },
            { title: `${this.props.t('OutboundSearchNew.Delv_Doc_No')}`, dataIndex: 'OBDNumber', width: 130 },
            { title: "Type", dataIndex: 'DocumentType', width: 70 },
            { title: `${this.props.t('OutboundSearchNew.Customer')}`, dataIndex: 'CustomerName', width: 130 },
            { title: "Warehouse", dataIndex: 'Warehouse', width: 90 },
            { title: "SAP PGI No.", dataIndex: 'SAP_PGIRefNo' },
            { title: "PO No.", dataIndex: 'PONumber' },
            { title: "Vehicle No.", dataIndex: 'VehicleNumber' },
            { title: "Token Number", dataIndex: 'TokenNumber' },
            { title: "Load Point", dataIndex: 'LoadingPoint' },
            { title: "SAP Invoice No.", dataIndex: 'SAPInvoice' },
            { title: "SAP OBD No.", dataIndex: "ERP_OBDRefNUmber" },
            { title: "Delv. Doc. Date", dataIndex: 'OBDDate' },
            { title: "PGI Date/Done By", dataIndex: 'PGIDoneOn' },
            { title: `${this.props.t('OutboundSearchNew.Delivery_Date')}`, dataIndex: 'DeliveryDate' },
            { title: `${this.props.t('OutboundSearchNew.So_Number')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('OutboundSearchNew.Status')}`, dataIndex: 'DeliveryStatus' },
            {
                title: `${this.props.t('OutboundSearchNew.Pick_Note')}`,
                dataIndex: '',
                textAlign: 'center',
                fixed: 'right',
                width: 130,
                render: (text: any, record: any, index: any) =>
                    <span >
                        {
                            <Link target="blank" to={`${`/Outbound/DeliveryPickNote`}/${record.OutboundID}`}>
                                <span >{`Pick Note [ ${record.LineCount} ]`} </span>
                            </Link>
                            //${record.LineCount === null ? 0 : record.LineCount}
                        }
                    </span>
            },
            {
                title: `${this.props.t('OutboundSearchNew.Modify')}`,
                dataIndex: '',
                fixed:'right',
                key: 'x',
                width:80,
                render: (text: any, record: any, index: any) => record.DeliveryStatusID === 3 ? <></> :
                    <Link target="blank" to={`${`/Outbound/OutboundDetails`}/${record.OutboundID}`}>
                        <span><Tooltip placement="left" title={this.props.t('OutboundSearchNew.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>
            },
            // {
            //     title: "Invoice",
            //     dataIndex: '',
            //     fixed: 'right',
            //     width: 120,
            //     render: (text: any, record: any, index: any) => (
            //         (record.SAP_PGIRefNo && record.DocumentType !== "Kitting" &&  record.DocumentType !== "DeKitting") ? (
            //         <Button onClick={() => this.GenerateINvoice(record)}>Generate</Button>
            //       ) : (
            //         ""
            //       )
            //     )
            //   }
        ];
        this.handleOk = () => {
            this.setState({
                SerialNmberPopUpShow: false, LabelType: '', LabelTypeID: 0, Cartons: '', sticky_show: false
            })
        }
        this.handleCancel = () => {
            this.setState({
                SerialNmberPopUpShow: false, LabelType: '', LabelTypeID: 0, Cartons: '', sticky_show: false
            })
        }
    }
    GenerateINvoice = async(record:any)=>{
        let GenerateINvoiceEntityObject = {
            "OBDRefNUmber": record.ERP_OBDRefNUmber,
            "OutboundID": record.OutboundID
        }
        const res: any = await this.SearchOutboundObj.GenerateINvoiceService(GenerateINvoiceEntityObject);
        var getData1 = (res.data?.responseCode);
        if (res.data.result.includes('Base64Data')) {
            var getData = JSON.parse(res.data?.result)
        }
        else {
            var getData = res.data?.result;
            if (getData?.includes('Error')) {
                this.stickyText(true, 'warning', 'Warning', getData);
                return false;
            }
        }
        if (getData1?.includes('Error')) {
            this.stickyText(true, 'warning', 'Warning', getData1);
            return false;
        }
        // Decode the base64 string
        const decodedData = atob(getData?.Base64Data);

        // Convert the binary data to a Uint8Array
        const uint8Array = new Uint8Array(decodedData.length);
        for (let i = 0; i < decodedData.length; i++) {
            uint8Array[i] = decodedData.charCodeAt(i);
        }
        // Create a Blob from the Uint8Array
        const blob = new Blob([uint8Array], { type: 'application/pdf' });

        // Create a download link and trigger the download
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${getData?.InvoiceNumber}.pdf`
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            OutboundTypeDropdownData: [],
            DeliveryStatusDropDown: [],
            TokenNumberDropdownData : [],
            LoadingPointDropdownData : [],
            VehicleNumberDropdownData : []
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "" })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "" })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    DeliveryStatusAutocomplete  = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DeliveryStatusID: 0, DeliveryStatus: "" })
        }
        this.ClearDropdownData();
        let GetOBDStatusEntityObj = {}
        const res: any = await this.DropdownServiceobj.GetOBDDeliveryStatusService(GetOBDStatusEntityObj);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DeliveryStatusID, value: getData[i].DeliveryStatus })
            }
        }
        this.setState({ DeliveryStatusDropDown: tempData });
    }
    onSelectDeliveryStatus = (data: IKeyValueData[]) => {
        this.setState({ DeliveryStatusID: data[0].key, DeliveryStatus: data[0].value })
        this.ClearDropdownData();
    }
    VehicleNumberAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ VehicleNumber: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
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
    OutboundTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DocumentTypeID: 0, DocumentType: "" })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            
        }
        const res: any = await this.DropdownServiceobj.GetDocumentTypeService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DocumentTypeID, value: getData[i].DocumentType })
            }
        }
        this.setState({ OutboundTypeDropdownData: tempData });
    }
    onSelectOutboundType = (data: IKeyValueData[]) => {
        this.setState({ DocumentTypeID: data[0].key, DocumentType: data[0].value })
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
    showHide_Advanced_Options() {
        
        this.setState({
            show: !this.state.show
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
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.WarehouseID')}`);
            return false;
        }
        this.OutboundSearchEntityObject =
        {
            "fromDate": this.state.FromDate,
            "toDate": this.state.ToDate,
            "divisionIDs": "",
            "AWBNo": this.state.AWBNo,
            "DueDate": this.state.DueDate,
            "tenantid": this.state.TenantID,
            "tenantID_New": this.state.TenantID,
            "accountID_New": this.UserInfo.AccountID,
            "userID_New": this.UserInfo.UserID,
            "DocumentTypeID": this.state.DocumentTypeID,
            "DeliveryStatusID": this.state.DeliveryStatusID,
            "PageIndex": page,
            "PageSize": PageSize,
            "warehouseid": this.state.WarehouseID,
            "SearchText": this.state.SearchText,
            "SearchField": this.state.CategoryID,
            "userTypeID_New": 0,
            "VehicleNo": this.state.VehicleNumber

        };
        const res: any = await OutboundSearchStoreCreation.getOutboundSearchStore(this.OutboundSearchEntityObject);
        if (res[0].TotalRecords ===0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.NoData')}`);
            this.setState({ TotalCount: 0 })
            return false;
        }
        else {
            this.setState({ TotalCount: res[0].TotalRecords })
        }
    }
   async GetSearchList() {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
       }
       if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === "") {
           this.stickyText(true, 'warning', 'Warning', "Please select from date");
           return false;
       }
        this.OutboundSearchEntityObject =
        {
            "fromDate": this.state.FromDate,
            "toDate": this.state.ToDate,
            "divisionIDs": "",
            "AWBNo": this.state.AWBNo,
            "DueDate": this.state.DueDate,
            "tenantid": this.state.TenantID,
            "tenantID_New": this.state.TenantID,
            "accountID_New": this.UserInfo.AccountID,
            "userID_New": this.UserInfo.UserID,
            "DocumentTypeID": this.state.DocumentTypeID,
            "DeliveryStatusID": this.state.DeliveryStatusID,
            "PageIndex": 1,
            "PageSize": 25,
            "warehouseid": this.state.WarehouseID,
            "SearchText": this.state.SearchText,
            "SearchField": this.state.CategoryID,
            "userTypeID_New":0,
            "VehicleNo": this.state.VehicleNumber,
            "TokenNumber" : this.state.TokenNumber,
            "LoadingPointID" : this.state.LoadingPointID
        };
        const res: any = await OutboundSearchStoreCreation.getOutboundSearchStore(this.OutboundSearchEntityObject);
         if (!res) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.NoData')}`);
            this.setState({ TotalCount: 0 })
            return false;
        }
        else {
            this.setState({ TotalCount: res[0].TotalRecords })
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Outbound Search";
        OutboundSearchStoreCreation.ClearStore();
    }
    public handleChange = (e: any) => {
        const re = /^[+0-9]*$/;
        if (e.target.name === 'Cartons') {
            if (e.target.value === "" || re.test(e.target.value)){
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
    }

    DeliveryStatus = (e: any) => {
        var val = Number(e);
        this.setState({ DeliveryStatusID: val, sticky_show: false })
    }
    Selectcategory(e: any) {
        var val = Number(e);
        this.setState({ CategoryID: val, sticky_show: false })
    }
    // onSelectChange = (selectedRowKeys: any) => {
    //     this.setState({ selectedRowKeys });
    //     this.checkedIDsTemp = selectedRowKeys
    //     var tempdata = []
    //     for (var i = 0; i < selectedRowKeys.length; i++) {
    //         // eslint-disable-next-line no-loop-func
    //         var index = OutboundSearchStoreCreation.ExcelData.findIndex((obj: any) => obj.OutboundID === selectedRowKeys[i]);
    //         if (index >= 0) {
    //             tempdata.push(OutboundSearchStoreCreation.ExcelData[index])
    //         }
    //     }
    //     this.setState({ selectedRecordData: tempdata, sticky_show: false })
    // };
    //..............................//
    // SelectAllOutbond = (event: any) => {
    //     if (event.target.checked) {
    //         this.setState({ selectedRecordData: OutboundSearchStoreCreation.ExcelData, sticky_show: false })
    //     } else {
    //         this.setState({ selectedRecordData: [], sticky_show: false })
    //     }
    // // }
    // outboundCheck = (event: any, record: any, index: any) => {
    //     var id = record.OutboundID;
    //     var array = this.state.checkedIDsTempArray;
    //     if (event.target.checked) {
    //         array.push(id);
    //     } else {
    //         var index1 = array.indexOf(id);
    //         array.splice(index1, 1);
    //     }
    //     var checkedIDsTemp = array;
    //     this.checkedIDsTemp = array
    //     this.setState({ checkedIDsTemp: checkedIDsTemp, checkedIDsTempArray: array });
    //     let length = this.checkedIDsTemp.length;
    //     var tempdata = []
    //     for (var j = 0; j < length; j++) {
    //         // eslint-disable-next-line no-loop-func
    //         var index2 = OutboundSearchStoreCreation.ExcelData.findIndex((obj: any) => obj.OutboundID === this.checkedIDsTemp[j]);
    //         if (index2 >= 0) {
    //             tempdata.push(OutboundSearchStoreCreation.ExcelData[index])
    //         }
    //     }
    //     this.setState({ selectedRecordData: tempdata, sticky_show: false })
    // }

   


    PrintSerialNmber = async () => {

        if (this.state.LabelTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select label type');
            return false;
        }
        if (this.state.Cartons === '' || this.state.Cartons === '0') {
            this.stickyText(true, 'warning', 'Warning', 'Please enter no. of packslips');
            return false;
        }
        
       let GenerateSerialNumberEntityObject = {
           "warehouseid": this.state.WarehouseID,
        //    "AccountID": this.UserInfo.AccountID,
           "userID": this.UserInfo.UserID,
           "TenantBarcodeTypeID": this.state.LabelTypeID,
           "count": Number(this.state.Cartons),
        }
        const res: any = await this.SearchOutboundObj.OutboundGenaratedSerialNumber(GenerateSerialNumberEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
            this.stickyText(true, 'warning', 'Warning', 'Error while printing');
            return false;
        }
        else {
            var PrintCMD = res.data.entityObject;
            window.printLables(PrintCMD);
            //console.log(PrintCMD);
            this.stickyText(true, 'success', 'Success', 'Succesfully printed');
            setTimeout(() => {
                this.setState({ SerialNmberPopUpShow: false, LabelType: '', LabelTypeID: 0, Cartons: '', sticky_show: false })
            }, 2000);
        }
    }

    LBAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.Please_select_warehouse'));
            return false;
        }
        if (prefix === "") {
            this.setState({ LabelTypeID: 0, LabelType: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let LableDropdownEntityObject = {
        };
        const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
            LableDropdownEntityObject
        );
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PalletManagement_StickyMsg.Please_Add_Label_In_Warehouse')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].TenantBarcodeTypeID,
                    value: getData[i].LB,
                });
            }
        }
        this.setState({ LTropdownData: tempData });
    };
    onSelectLabel = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value, sticky_show: false });
        this.ClearDropdownData();
    };

    
    export = async () => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.selectedRecordData.length === 0) {
            const fileExtension = ".xlsx";
            const fileType =
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
            this.OutboundSearchEntityObject =
            {
            "fromDate": this.state.FromDate,
            "toDate": this.state.ToDate,
            "divisionIDs": "",
            "AWBNo": this.state.AWBNo,
            "DueDate": this.state.DueDate,
            "tenantid": this.state.TenantID,
            "tenantID_New": this.state.TenantID,
            "accountID_New": this.UserInfo.AccountID,
            "userID_New": this.UserInfo.UserID,
            "DocumentTypeID": this.state.DocumentTypeID,
            "DeliveryStatusID": this.state.DeliveryStatusID,
            "PageIndex": 1,
            "PageSize": 1000000,
            "warehouseid": this.state.WarehouseID,
            "SearchText": this.state.SearchText,
            "SearchField": this.state.CategoryID,
            "userTypeID_New":0,
            "VehicleNo": this.state.VehicleNumber
            };
            const res: any = await OutboundSearchStoreCreation.OutboundSearchExportStore(this.OutboundSearchEntityObject);
            if (res.length) {
                const ws = XLSX.utils.json_to_sheet(res);
                var len = Object.keys(res[0]).length + 65;
                for (let i = 65; i < len; i++) {
                    ws[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                }
                ws['!cols'] = [{ width: 15 }, { width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 10 },
                { width: 15 }, { width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 10 }];
                const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
                const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
                const data = new Blob([excelBuffer], { type: fileType });
                FileSaver.saveAs(data, "OutboundSearch" + fileExtension);
            }

        }
        else {
            const tempdata: any = []
            let length = this.checkedIDsTemp.length;
            for (var x = 0; x < length; x++) {
                // eslint-disable-next-line no-loop-func
                var index2 = this.state.selectedRecordData.findIndex((obj: any) => obj.OutboundID === this.checkedIDsTemp[x]);

                if (index2 >= 0) {
                    tempdata.push({
                        DelvDocNo: this.state.selectedRecordData[index2].DelvDocNo,
                        Customer: this.state.selectedRecordData[index2].Customer,
                        WHCode: this.state.selectedRecordData[index2].Warehouse,
                        DelvDocDate: this.state.selectedRecordData[index2].DelvDocDate,
                        DeliveryDate: this.state.selectedRecordData[index2].DeliveryDate,
                        PGIDone: this.state.selectedRecordData[index2].PGIDone,
                        SONumber: this.state.selectedRecordData[index2].SONumber,
                        Status: this.state.selectedRecordData[index2].DeliveryStatus,
                        AWBNo: this.state.selectedRecordData[index2].AWBNo,
                        Courier: this.state.selectedRecordData[index2].Courier,
                        DueDate: this.state.selectedRecordData[index2].DueDate
                    })
                }
            }
            const fileExtension = ".xlsx";
            const fileType =
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
            const ws = XLSX.utils.json_to_sheet(tempdata);
            len = Object.keys(tempdata[0]).length + 65;
            for (let i = 65; i < len; i++) {
                ws[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            // ws['K1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            ws['!cols'] = [{ width: 15 }, { width: 15 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 10 },
            { width: 15 }, { width: 15 }, { width: 15 }];
            const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
            const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
            const data = new Blob([excelBuffer], { type: fileType });
            FileSaver.saveAs(data, "OutboundSearch" + fileExtension);
        }
    }

    public render() {
        const { OutboundSearchData } = OutboundSearchStoreCreation;
        const {  TotalRecords } = this.state;
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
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
                                        sendData={this.getDataFromSticky}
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
                                            defaultValue={this.state.WHCode}
                                            onValueSelect={this.onSelectwarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('OutboundSearchNew.Warehouse')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            defaultValue={this.state.TenantName}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('OutboundSearchNew.Tenant_Name')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            value={this.state.FromDate}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('OutboundSearchNew.From_Date')}</label>
                                        <span className="required-label"></span>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            value={this.state.ToDate}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('OutboundSearchNew.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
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
                                            label={t('DeliveryCreation.Vehicle_Number')}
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
                            {/* </Row> */}
                            {
                                this.state.show ?
                                    <>
                                        {/* <Row gutter={16}> */}
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select
                                                        showSearch
                                                        style={{ fontSize: 11 }}
                                                        placeholder="Select Category"
                                                        optionFilterProp="children"
                                                        onSelect={(event: any) => this.Selectcategory(event)}
                                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                                    >
                                                        <Option value="0">All</Option>
                                                        <Option value="1">{t('OutboundSearchNew.Delv_Doc_Number')}</Option>
                                                        <Option value="2">{t('OutboundSearchNew.Customer_Name')}</Option>
                                                        {/* <Option value="5">{t('OutboundSearchNew.Customer_PONumber')}</Option> */}
                                                        {/* <Option value="6">{t('OutboundSearchNew.Invoice_Number')}</Option> */}
                                                        <Option value="7">{t('OutboundSearchNew.SO_Number')}</Option>
                                                        {/* <Option value="8">{t('OutboundSearchNew.PO_Number')}</Option> */}
                                                    </Select>
                                                    <label className="required-label-dropdown-label">{t('OutboundSearchNew.Category')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required
                                                        name="SearchText"
                                                        autoComplete='off'
                                                        value={this.state.SearchText}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('OutboundSearchNew.Search_Text')}</label>
                                                </div>
                                            </Col>
                                            {/* <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select
                                                        showSearch
                                                        style={{ fontSize: 11 }}
                                                        defaultValue={t('OutboundSearchNew.All')}
                                                        optionFilterProp="children"
                                                        onChange={(event) => this.DeliveryStatus(event)}
                                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                                    >
                                                        <Option value="0" selected>{t('OutboundSearchNew.All')}</Option>
                                                        <Option value="1">{t('OutboundSearchNew.Sent_to_Store')}</Option>
                                                        <Option value="6">Sent to Packing</Option>
                                                        <Option value="2">{t('OutboundSearchNew.On_Hold')}</Option>
                                                        <Option value="7">{t('OutboundSearchNew.PGI_DoneSent_to_Delivery')}</Option>
                                                        <Option value="4">{t('OutboundSearchNew.Delivered')}</Option>
                                                        <Option value="3">{t('OutboundSearchNew.Cancelled')}</Option>
                                                    </Select>
                                                    <label className="required-label-dropdown-label">{t('OutboundSearchNew.Delivery_Status')}</label>
                                                </div>
                                            </Col> */}
                                             <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.DeliveryStatusDropDown}
                                                        defaultValue={this.state.DeliveryStatus}
                                                        onValueSelect={this.onSelectDeliveryStatus}
                                                        AutocompleteOnChange={this.DeliveryStatusAutocomplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.DeliveryStatus}
                                                        label={t('OutboundSearchNew.Delivery_Status')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.OutboundTypeDropdownData}
                                                        defaultValue={this.state.DocumentType}
                                                        onValueSelect={this.onSelectOutboundType}
                                                        AutocompleteOnChange={this.OutboundTypeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.DocumentType}
                                                        label={t('OutboundSearchNew.Outbound_Type')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                        {/* </Row> */}
                                    </> : null
                            }
                            {/* <Row gutter={16}> */}
                                {/* <Col className="gutter-row" span={10}></Col> */}
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Button onClick={() => this.GetSearchList()}>{t('OutboundSearchNew.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.showHide_Advanced_Options()}>{t('OutboundSearchNew.Advanced_Search')}<FileSearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{t('OutboundSearchNew.Export_Excel')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            <Col className="gutter-row" span={6}>
                                <label><b>{t('OutboundSearchNew.Total_Records')} {this.state.TotalCount === undefined ? 0 : this.state.TotalCount}</b></label>
                            </Col>
                            {OutboundSearchData.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="OutboundID"
                                                columns={this.columns}
                                                // rowSelection={rowSelection}
                                                 scroll={{ x: 2500 }}
                                                className='table-striped-rows '
                                                dataSource={OutboundSearchData}
                                                pagination={false}
                                            />
                                            {/* <Table rowKey="OutboundID" columns={this.columns} dataSource={OutboundSearchData} rowSelection={rowSelection} scroll={{x:1300}} className='OutboundSearchTable' onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}}/> */}
                                        </Col>
                                    </Row>
                                    {
                                        this.state.TotalCount < 25 ? "" :
                                            <Pagination
                                                total={this.state.TotalCount}
                                                defaultPageSize={25}
                                                defaultCurrent={1}
                                                onChange={this.onChangePagination}
                                                pageSizeOptions={pageSizeOptions}
                                                //disabled={TotalCount < 10}
                                                showSizeChanger
                                            />
                                    }

                                </>
                            }
                            <div >
                            </div>
                            <Modal
                                visible={this.state.SerialNmberPopUpShow}
                                title="Generate Serial Nmber"
                                onCancel={this.handleCancel}
                                onOk={this.handleOk}
                                footer={[
                                    <>
                                        <Button onClick={() => this.PrintSerialNmber()}>Print</Button>
                                        {/* <Button onClick={}><CheckOutlined style={{ fontSize: '10px' }} />Print</Button> */}
                                    </>
                                ]}
                            >
                                <Row gutter={18} >
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <select id="lstPrinters">
                                                <option >{this.props.t('PalletManagement.ListOfPrinter')}</option>
                                            </select>
                                            {/* <label className="required-label-dropdown-label">Printer</label> */}
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.LTropdownData}
                                                onValueSelect={this.onSelectLabel}
                                                defaultValue={this.state.LabelType}
                                                AutocompleteOnChange={this.LBAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.LabelType}
                                                label={this.props.t('MaterialMasterList.Label_Type')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>

                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input
                                                required
                                                type='text'
                                                name='Cartons'
                                                onChange={this.handleChange}
                                                value={this.state.Cartons}
                                                autoComplete='off'
                                                maxLength={10}
                                            />
                                            <label>Count</label>
                                            <span className="required-label"></span>
                                        </div>

                                    </Col>
                                </Row>
                            </Modal>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(OutboundSearch)