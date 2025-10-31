import { Layout, Row, Col, Button, Select, Tooltip, Modal, Checkbox, Pagination, Card, Empty } from 'antd';
import { SearchOutlined, FileExcelOutlined, FileSearchOutlined, UnorderedListOutlined, PrinterOutlined, ClearOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React, { MouseEventHandler } from 'react';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import { CurrentStockReportService } from './CurrentStockReportService.service';
import { CurrentStockReportStoreCreation } from './CurrentStockReportStore.store';
import { observer } from 'mobx-react';
import XLSX from 'xlsx-color';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import {
    IDetailsProps,
    IKeyValueData,
    GetColumnOptionsEntityObject,
    ISetColumnOptions,
    PalletDropdownEntityObject,
    WarehouseDropdownEntityObject,
    TenantDropdownEntityObject,
    MaterialDropdownEntityObject,
    MaterialTypeDropdownEntityObject,
    LocationDropdownEntityObject,
    KitCodeDropdownEntityObject,
    IndustryDropdownEntityObject,
    //ISelectedColumnOptions
} from './CurrentStockReportUtils';
import { ItemMasterRequestService } from '../../mMaterialManagement/ItemMasterRequest/ItemMasterRequestService.service';
//import SplitPane from 'react-split-pane';
import { withTranslation } from 'react-i18next';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { LoadPrintScript } from '../../../common/PrintService/PrintService';
import moment from 'moment';
import PrintLabelCommonComponent from '../../../common/PrintService/PrintLabelCommonComponent';
// import Application from './jsfile';

const { Content } = Layout;
const { Option } = Select;

declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}

@observer
class CurrentStockReport extends React.Component<any, IDetailsProps> {
    PrintColumns: any = [];
    GetExtendedAttributes: any = [];
    FirtLevelTble_Columns: any = [];
    CurrentStockReportServiceobj: CurrentStockReportService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    Service: Service;
    UserInfo: UserInfoEntity;
    StockReportEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    handleOkPrint: () => void;
    handleOkSKU: () => void;
    handleCancelPrint: () => void;
    LableDropdownEntityObject: any = [];
    handleCancelSKU: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.CurrentStockReportServiceobj = new CurrentStockReportService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            WHdropdownData: [],
            TNdropdowndownData: [],
            SKUdropdownData: [],
            MTdropdownData: [],
            LCTNdropdownData: [],
            KITdropdownData: [],
            INDRYdropdownData: [],
            PLTdropdownData: [],
            SRCTdropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            Item1: 0,
            UserId: this.UserInfo.UserID,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            MTypeID: 0,
            MTypeDesc: '',
            AccountID: 0,
            LocationID: 0,
            Location: '',
            KitCode: '',
            KitPlannerID: 0,
            IndustryID: 0,
            IndustryName: "",
            CartonID: 0,
            CartonCode: "",
            ID: 0,
            SearchType: "",
            TenantBarcodeTypeID: 0,
            BatchNo: '',
            OEMPartNo: '',
            Data: '',
            SearchText: '',
            LB: "",
            show: false,
            visible: false,
            PrintVisible: false,
            print: 0,
            AllColumnOptions: [],
            SelectedColumnOptions: [],
            SetColumnOptions: [],
            PageSize: 25,
            PageIndex: 1,
            PageSize1: 25,
            PageIndex1: 1,
            TotalCount: 0,
            TotalCount1: 0,
            PrintArray: [],
            P_Part: "",
            P_Tenant: "",
            P_TenantID: 0,
            P_PrintQty: 0,
            P_MaterialMasterID: 0,
            LTypeID: 0,
            SelectLType: "Select Lable",
            LTypeID_Value: "",
            TenantShow: true,
            DropdownList: [],
            DropdownListData: [],
            DropdownListDataTemp: [],
            DropdownListDefaultValue: [],
            UpdateExtendedAttributesArray: [],
            CurrentStckData: [],
            CurrentStockDataKeys: [],
            CurrentStckData1: [],
            CurrentStockDataKeys1: [],
            SKUModal: false,
            selectedRowKeys: [],
            isActive: null,
            LabelTypeID: 0,
            LabelType: "",
            LabelDropdownData: [],
            printdesc: '',
            MDrawType: '',
            MdrawtypedropdownData: [],
            SLOCdropdownData: [],
            SLOC: '',
            MDrawTypeID: 0,
            SLOCID: 0,
            SearchingType: '',
            PrintersDropdownData: [],
            PrinterName: "",
            PrinterIP: "0",
            SelectPrintType: "Use Default Printer",
            PTypeID_Value: '',
            PrintersPort: 0,
            PTypeID: 0,
            MGrade: '',
            MGradeID: 0,
            MGradedropdownData: [], 
            activeStockDetailsID :0, 
            MovementStockData : [],
            MovementStockReport  :[],
            DeleteMessage: "",
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            record :[]
        }
        this.FirtLevelTble_Columns = [
            { key: "1", title: `${this.props.t('CurrentStock.Tenant')}`, dataIndex: 'Tenant' },
            { key: "2", title: `${this.props.t('CurrentStock.SKU')}`, dataIndex: 'SKU' },
            { key: "3", title: `${this.props.t('CurrentStock.Open_Qty')}`, dataIndex: 'Available Qty.', align: 'right' },
            { key: "4", title: `${this.props.t('CurrentStock.In_Qty')}`, dataIndex: 'GRNPending Qty.', align: 'right' },
            { key: "5", title: `${this.props.t('CurrentStock.Out_Qty')}`, dataIndex: 'Reserved Qty.', align: 'right' },
        ]

        this.PrintColumns = [
            { title: 'SKU', dataIndex: 'SKU' },
            { title: 'Batch No.', dataIndex: 'Batch' },
            { title: 'Serial No.', dataIndex: 'Serial' },
            { title: 'Label Date', dataIndex: 'Label Date' },
            { title: 'Exp. Date', dataIndex: 'Exp.Dt.' },
            { title: 'Project Ref. No.', dataIndex: 'Project.Ref.No' },
            { title: 'MRP', dataIndex: 'MRP', align: 'right' },
            { title: 'SAP Ref. No.', dataIndex: 'GRN Number' },
            {
                title: 'HU No.', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span>1</span>
            },
            {
                title: 'HU Size', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span>1</span>
            },
            { title: 'Quantity', dataIndex: 'Available Qty.', align: 'right' },
            {
                title: 'No. of Prints', dataIndex: 'PrintQty', align: 'right',
                render: (text: any, record: any) => (
                    <input
                        type="number"
                        name="P_PrintQty"
                        value={this.state.P_PrintQty === 0 ? "" : this.state.P_PrintQty}
                        className="table_input_text"
                        min={0}
                        onChange={(e) => { this.handleChangeQty(e) }}
                    />
                )
            },
            {
                title: 'Action',
                render: (text: any, record: any, index: any) =>
                    <span><Tooltip placement="left" title="Print">
                        {/* <PrinterOutlined onClick={(event) => this.Print()} /> */}
                    </Tooltip>
                    </span>
            },
        ];
        this.handleOk = () => {
            this.setState({ visible: false, sticky_show: false });
        };
        this.handleCancel = () => {
            this.setState({ visible: false, sticky_show: false, AllColumnOptions: [], SelectedColumnOptions: [], SetColumnOptions: [] });
        };
        this.handleOkPrint = () => {
            this.setState({ PrintVisible: false, LTypeID_Value: "", SelectLType: "", LTypeID: 0, sticky_show: false, P_PrintQty: 0 });
        };
        this.handleOkSKU = () => {
            this.setState({ SKUModal: false, sticky_show: false });
        };
        this.handleCancelPrint = () => {
            this.setState({ PrintVisible: false, LTypeID_Value: "", SelectLType: "", LTypeID: 0, sticky_show: false, P_PrintQty: 0, PrinterIP: "0", PrintersPort: 0, PTypeID: 0, PrinterName: "", PrintersDropdownData: [], LabelType: "", LabelTypeID: 0, LabelDropdownData: [] },
                () => { this.forceUpdate(); }
            );
        };
        this.handleCancelSKU = () => {
            this.setState({ SKUModal: false, sticky_show: false });
        };
    }
    showPrintModal = (record: any) => {

        var PrintTempArray = [];
        PrintTempArray.push(record)
        this.setState({
            PrintVisible: true,
            sticky_show: false,
            PrintArray: PrintTempArray,
            P_Part: record.SKU,
            P_Tenant: record.Tenant,
            P_TenantID: record.TenantID,
            PTypeID: 0,
            PTypeID_Value: '1',
            LTypeID_Value: '0',
            SelectPrintType: "Use Default Printer",
            SelectLType: "Select Lable",
            PrintersPort: 0,
            PrinterIP: "0",
            PrinterName: ""
        });
        window.getPrintersListManually()
    };
    handleChangeQty = (e: any) => {
        // 
        const re = /^([1-9][0-9]*)$/;
        if (re.test(e.target.value)) {
            var ReturnQty = Number(e.target.value);
            this.setState({ ...this.state, [e.target.name]: ReturnQty, sticky_show: false });
        }
        else {
            this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
        }
    }

    onChangeSearchingType = (e: any) => {
        this.setState({ SearchingType: e, sticky_show: false })
    }
    SelectPrinterType = (event: any) => {
        if (event === "1") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "2") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_installed_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "3") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_IPEthernet_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
        }
        else if (event === "4") {
            this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_JS_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
            window.getPrintersListManually()
        }
    }
    Print = async (data: any, printerData: any) => {
        // if (this.state.PTypeID === 2) {
        //     if (this.state.PrinterIP === "0") {
        //         this.stickyText(true, 'warning', 'Warning', "Please select Printer");
        //         return false;
        //     }
        // }
        // if (this.state.PTypeID === 3) {
        //     if (this.state.PrinterIP === "0") {
        //         this.stickyText(true, 'warning', 'Warning', "Please enter Printer IP Address");
        //         return false;
        //     }
        //     if (this.state.PrintersPort === 0) {
        //         this.stickyText(true, 'warning', 'Warning', "Please enter Printer Port Number");
        //         return false;
        //     }
        // }
        // if (this.state.PTypeID === 4) {
        //     const PrinterValue: any = document.getElementById('lstPrinters');
        //     if (PrinterValue.value === "List of Printers") {
        //         this.stickyText(true, 'warning', 'Warning', "Please select Printer");
        //         return false;
        //     }
        // }
        // if (this.state.LabelTypeID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_select_label_type')}`);
        //     return false;
        // }
        // if (this.state.P_PrintQty === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_enter_print_quantity')}`);
        //     return false;
        // }
        var RTR_ReportPrintLabels = [];
        RTR_ReportPrintLabels.push({
            MfgDate: this.state.PrintArray[0]['Label Date'] === null || this.state.PrintArray[0]['Label Date'] === undefined ? "" : moment(this.state.PrintArray[0]['Label Date']).format('DD-MMM-YYYY'),
            ExpDate: this.state.PrintArray[0]['Exp.Dt.'] === null || this.state.PrintArray[0]['Exp.Dt.'] === undefined ? "" : DateFormatStoreCreation.DateStringFormatCurrentStock(this.state.PrintArray[0]['Exp.Dt.']),
            SerialNo: this.state.PrintArray[0].Serial === null || this.state.PrintArray[0].Serial === undefined ? "" : this.state.PrintArray[0].Serial,
            BatchNo: this.state.PrintArray[0]['BatchNo.'] === null || this.state.PrintArray[0]['BatchNo.'] === undefined ? "" : this.state.PrintArray[0]['BatchNo.'],
            Grade: this.state.PrintArray[0].Grade === null || this.state.PrintArray[0].Grade === undefined ? "" : this.state.PrintArray[0].Grade,
            ProjectRefNo: this.state.PrintArray[0]?.ProjRefNo === null || this.state.PrintArray[0]?.ProjRefNo === undefined ? "" : this.state.PrintArray[0]?.ProjRefNo,
            MCode: this.state.PrintArray[0].SKU === null || this.state.PrintArray[0].SKU === undefined ? "" : this.state.PrintArray[0].SKU,
            MRP: this.state.PrintArray[0].MRP === null || this.state.PrintArray[0].MRP === undefined ? "" : this.state.PrintArray[0].MRP,
            KitCode: this.state.PrintArray[0]['Kit Code'] === null || this.state.PrintArray[0]['Kit Code'] === undefined ? "" : this.state.PrintArray[0]['Kit Code'],
            PrintQty: printerData?.P_PrintQty,
            LabelType: this.state.LTypeID,
            LineNo: "",
            Size:this.state.PrintArray[0]?.Size || ""
        })
        let PrintServiceEntityObject = {
            currentStock_report: RTR_ReportPrintLabels,
            currentstocksecondlabelprint: data,
            labelID: printerData?.LabelTypeID,
            ipaddress: printerData?.PrinterIP,
            printername: printerData?.PrinterName,
            printertype: printerData?.PTypeID,
            port: printerData?.PrintersPort,
            isSecondaryLabelprint: printerData?.isSecondaryLabelprint
        }
        const res: any = await this.CurrentStockReportServiceobj.PrintService(PrintServiceEntityObject);
        if (res.data.isError || res.data.entityObject === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('CurrentStockReport_StickyMsg.Error_while_printing')}`);
            return false;
        }
        if (this.state.PTypeID !== 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
        else {
            var PrintCMD = res.data.result;
            window.printLables(PrintCMD);
            this.stickyText(true, 'success', 'Success', `${this.props.t('CurrentStockReport_StickyMsg.Successfully_printed')}`);
        }
        setTimeout(() => {
            this.handleCancelPrint()
        }, 3000)
    }

    ClearDropdownData = () => {
        this.setState({
            dropdownData: [],
            WHdropdownData: [],
            TNdropdowndownData: [],
            SKUdropdownData: [],
            MTdropdownData: [],
            LCTNdropdownData: [],
            KITdropdownData: [],
            INDRYdropdownData: [],
            PLTdropdownData: [],
            SRCTdropdownData: [],
            sticky_show: false
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantCode: "", PageIndex: 1, sticky_show: false });
        }
        this.ClearDropdownData();
        let WarehouseDropdownEntityObject: WarehouseDropdownEntityObject = {
            Prefix: prefix,
            UserId: this.UserInfo.UserID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetWHDropdown_UserDropdownService(WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHdropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, PageIndex: 1, TenantID: 0, TenantCode: "", sticky_show: false, dropdownData: [] })
    }
    ///
    TenantAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantCode: "", MaterialMasterID: 0, MCode: "", MTypeID: 0, MTypeDesc: "", KitPlannerID: 0, KitCode: "", sticky_show: false });
        }

        let TenantDropdownEntityObject: TenantDropdownEntityObject = {
            prefix: prefix,
            whid: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetTenantsDropdown_WarehouseService(TenantDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
                this.setState({ TNdropdowndownData: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
                }
            }
            this.setState({ TNdropdowndownData: tempData, sticky_show: false });
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value, sticky_show: false, TNdropdowndownData: [] })
    }
    ///
    MaterialAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "", KitPlannerID: 0, KitCode: "", sticky_show: false });
        }
        this.ClearDropdownData();

        let MaterialDropdownEntityObject: MaterialDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetCC_MaterialsDropDownService(MaterialDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUdropdownData: tempData, sticky_show: false });
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value, sticky_show: false, dropdownData: [] })
    }
    ///
    MaterialTypeAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ MTypeID: 0, MTypeDesc: "", sticky_show: false });
        }

        let MaterialTypeDropdownEntityObject: MaterialTypeDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMaterialTypeDropdownService(MaterialTypeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MTypeID, value: getData[i].MType })
            }
        }
        this.setState({ MTdropdownData: tempData, sticky_show: false });
    }
    onSelectMaterialType = (data: IKeyValueData[]) => {
        this.setState({ MTypeID: data[0].key, MTypeDesc: data[0].value, sticky_show: false, dropdownData: [] })
    }
    MaterialGradeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MGradeID: 0, MGrade: "", sticky_show: false });
        }
        let MaterialGradeDropdownEntityObject: any = {
            prefix: prefix,
            MaterialMasterID: this.state.MaterialMasterID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getMGrades(MaterialGradeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].GradeId, value: getData[i].Grade })
            }
        }
        this.setState({ MGradedropdownData: tempData, sticky_show: false });
    }
    onSelectMaterialGrade = (data: IKeyValueData[]) => {
        this.setState({ MGradeID: data[0].key, MGrade: data[0].value, sticky_show: false, MGradedropdownData: [] })
    }

    MDrawTypeAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ MDrawTypeID: 0, MDrawType: "", sticky_show: false });
        }
        let MDrawTypeDropdownEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLoadMaterialDrawTypesDropdownService(MDrawTypeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DrawID, value: getData[i].Code })
            }
        }
        this.setState({ MdrawtypedropdownData: tempData, sticky_show: false });
    }

    onSelectMDrawType = (data: IKeyValueData[]) => {
        this.setState({ MDrawTypeID: data[0].key, MDrawType: data[0].value, sticky_show: false, dropdownData: [] })
    }

    SLOCAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ SLOCID: 0, SLOC: "", sticky_show: false });
        }
        let SLOCDropdownEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getSLOCDropdownService(SLOCDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ SLOCdropdownData: tempData, sticky_show: false });
    }

    onSelectSLOC = (data: IKeyValueData[]) => {
        this.setState({ SLOCID: data[0].key, SLOC: data[0].value, sticky_show: false, dropdownData: [] })
    }
    ///
    LocationAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ LocationID: 0, Location: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let LocationDropdownEntityObject: LocationDropdownEntityObject = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLocationDropdowncurrentstockService(LocationDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location === null ? "" : getData[i].Location })
            }
        }
        this.setState({ LCTNdropdownData: tempData, sticky_show: false });
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value, sticky_show: false, LCTNdropdownData: [] })
    }
    ///
    KitCodeAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ KitPlannerID: 0, KitCode: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let KitCodeDropdownEntityObject: KitCodeDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getKitPlannerIdService(KitCodeDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
                this.setState({ KITdropdownData: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].KitPlannerID, value: getData[i].KitCode })
                }
                this.setState({ KITdropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectKitCode = (data: IKeyValueData[]) => {
        this.setState({ KitPlannerID: data[0].key, KitCode: data[0].value, sticky_show: false, KITdropdownData: [] })
    }
    ///
    IndustryAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ IndustryID: 0, IndustryName: "", sticky_show: false, DropdownList: [], DropdownListData: [], UpdateExtendedAttributesArray: [] });
        }
        this.ClearDropdownData();
        let IndustryDropdownEntityObject: IndustryDropdownEntityObject = {
            prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getIndustryDropdownService(IndustryDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].IndustryID, value: getData[i].IndustryName })
            }
        }
        this.setState({ INDRYdropdownData: tempData, sticky_show: false });
    }
    onSelectIndustry = async (data: IKeyValueData[]) => {
        var IndustryID = data[0].key;
        this.setState({
            IndustryID: data[0].key,
            IndustryName: data[0].value,
            INDRYdropdownData: [],
            sticky_show: false,
            UpdateExtendedAttributesArray: []
        })

        this.GetExtendedAttributes = {
            "MaterialMasterID": this.state.MaterialMasterID,
            "LanguageType": 'en',
            "GEN_IndustryID": IndustryID,
            "AccountID": this.UserInfo.AccountID,
            "TenantId": this.state.TenantID === 0 ? this.UserInfo.TenantID : this.state.TenantID
        }
        const res: any = await this.ItemMasterRequestServiceObj.GetExtendedAttributesService(this.GetExtendedAttributes);

        var getData = JSON.parse(res.data.entityObject.result);
        this.setState({
            DropdownList: getData.Table, DropdownListData: getData.Table1,
            sticky_show: false
        });
    }
    DataFilter = async (mapData: any, lookUpdata: any) => {
        //// 
        var FilterdData = lookUpdata.filter(function (data: any) {
            return data.MM_MST_Attribute_ID === mapData.MM_MST_Attribute_ID;
        });
        //// 
        this.setState({
            DropdownListDataTemp: FilterdData, sticky_show: false
        })
        this.forceUpdate();

    }
    SelectIndustry = (event: any, DropdownListDataTemp: any) => {
        var index = DropdownListDataTemp.findIndex((item: any) => item.KeyValue === event);
        var tempData = DropdownListDataTemp[index];
        var array = DropdownListDataTemp[index];
        var tempArray = this.state.UpdateExtendedAttributesArray;
        if (tempArray.length === 0) {
            tempArray.push({
                "MM_MST_Material_ID": this.state.MaterialMasterID,
                "MM_MST_AttributeLookup_ID": array.KeyValue,
                "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                "AttributeValue": array.KeyText
            })
            this.setState({
                UpdateExtendedAttributesArray: tempArray,
                sticky_show: false
            })
        }
        else {
            var i = this.state.UpdateExtendedAttributesArray.findIndex((item: any) => item.KeyValue === event);
            if (i === -1) {
                var id = this.state.UpdateExtendedAttributesArray.findIndex((item: any) => item.MM_MST_Attribute_ID === tempData.MM_MST_Attribute_ID);
                if (id === -1) {
                    tempArray.push({
                        "MM_MST_Material_ID": this.state.MaterialMasterID,
                        "MM_MST_AttributeLookup_ID": array.KeyValue,
                        "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                        "AttributeValue": array.KeyText
                    });
                    this.setState({
                        UpdateExtendedAttributesArray: tempArray,
                        sticky_show: false
                    })
                }
                else {
                    tempArray.splice(i, 1);
                    tempArray.push({
                        "MM_MST_Material_ID": this.state.MaterialMasterID,
                        "MM_MST_AttributeLookup_ID": array.KeyValue,
                        "MM_MST_Attribute_ID": array.MM_MST_Attribute_ID,
                        "AttributeValue": array.KeyText
                    });
                    this.setState({
                        UpdateExtendedAttributesArray: tempArray,
                        sticky_show: false
                    })
                }
            }
            else {
                tempArray.splice(i, 1);
                this.setState({
                    UpdateExtendedAttributesArray: tempArray,
                    sticky_show: false
                })
            }
        }
    }
    ///
    PalletAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ CartonID: 0, CartonCode: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let PalletDropdownEntityObject: PalletDropdownEntityObject = {
            prefix: prefix,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CommonAutocompleteServiceobj.getPalletDropdownService(PalletDropdownEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
            }
        }
        this.setState({ PLTdropdownData: tempData, sticky_show: false });
    }
    onSelectPallet = (data: IKeyValueData[]) => {
        this.setState({ CartonID: data[0].key, CartonCode: data[0].value, sticky_show: false, PLTdropdownData: [] })
    }
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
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

    showHide_Advanced_Options = async () => {
        //// 
        this.setState({
            show: !this.state.show,
            sticky_show: false
        })
    }
    PrinterAutoComplete = async () => {
        let PrinterDropdownEntityObject = {
        };
        const res: any = await this.CommonAutocompleteServiceobj.GetPrinterListService(PrinterDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].DeviceIP,
                    value: getData[i].ClientResourceName,
                });
            }
        }
        this.setState({ PrintersDropdownData: tempData });
    }
    onSelectPrinter = (data: any[]) => {
        this.setState({ PrinterIP: data[0].key, PrinterName: data[0].value });
    }
    LBAutoComplete = async (prefix: string) => {

        if (prefix === "") {
            this.setState({
                LabelTypeID: 0,
                LabelType: ""
            });
        }
        this.LableDropdownEntityObject = {
        };
        const res: any = await this.CommonAutocompleteServiceobj.getBarCodeLabelDropdownService(
            this.LableDropdownEntityObject
        );
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].TenantBarcodeTypeID,
                    value: getData[i].LB,
                });
            }
        }
        this.setState({ LabelDropdownData: tempData });
    };
    onSelectLabel1 = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value });
    };
    Clear_page = () => {
        this.setState({
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            MTypeID: 0,
            MTypeDesc: '',
            TotalCount: 0,
            TotalCount1: 0,
            sticky_show: false,
            LocationID: 0,
            Location: "",
            KitPlannerID: 0,
            KitCode: "",
            IndustryID: 0,
            IndustryName: "",
            CartonID: 0,
            CartonCode: "",
            ID: 0,
            SearchType: "",
            BatchNo: "",
            OEMPartNo: "",
            Data: "",
            UpdateExtendedAttributesArray: [],
            DropdownList: [],
            DropdownListData: [],
            DropdownListDataTemp: []
        })
        this.forceUpdate()
        CurrentStockReportStoreCreation.ClearStore();
    }
    async GetSearchList() {
        CurrentStockReportStoreCreation.ClearStore();
        if (this.state.WarehouseID === 0 || this.state.WarehouseID === null || this.state.WarehouseID === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`)
            return false;
        }
        // if (this.state.TenantID === 0 || this.state.TenantID === null || this.state.TenantID === undefined) {
        //     this.stickyText(true, "error", "Error", "Please select Tenant")
        //     return false;
        // }
        this.StockReportEntityObject = {
            "searchType": Number(this.state.SearchingType),
            "searchText": this.state.Data,
            "tenantID": this.state.TenantID,
            "materialMasterID": this.state.MaterialMasterID,
            "mTypeID": this.state.MTypeID,
            "batchNo": this.state.BatchNo,
            "locationID": this.state.LocationID,
            "kitID": this.state.KitPlannerID,
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "userID_New": this.UserInfo.UserID,
            "industryXML": "",
            "geN_MST_Industry_ID": this.state.IndustryID,
            "warehouseID": this.state.WarehouseID,
            "oemPartNo": this.state.OEMPartNo,
            "menuID": 7245,
            "rownumber": 1,
            "nofRecordsPerPage": this.state.PageSize,
            "IsExcel": 0,
            "cartonID": this.state.CartonID,
            "slocid": this.state.SLOCID,
            "drawTypeID": this.state.MDrawTypeID,
            "GradeID": this.state.MGradeID
        }
        const getData: any = await CurrentStockReportStoreCreation.getCurrentStockReportStore(this.StockReportEntityObject);
        if (getData[0].length) {
            var keys: any = [];
            getData[1].forEach((x: any) => keys.push(x.DynamicColumn));
            this.setState({
                CurrentStckData: getData[0],
                CurrentStockDataKeys: keys,
                TotalCount: getData[2],
                sticky_show: false,
            });
            this.forceUpdate();
        }
        else {
            this.setState({
                CurrentStckData: [],
                CurrentStockDataKeys: [],
                TotalCount: 0,
                P_MaterialMasterID: 0,
            });
            this.forceUpdate();
        }
        if (getData[0].length === 0) {
            this.setState({
                CurrentStckData: [],
                CurrentStockDataKeys: [],
                TotalCount: 0,
                selectedRowKeys: [],
                P_MaterialMasterID: 0,
            });
            this.forceUpdate();
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
            return false;
        }
    }
    
    onChangePagination = async (page: any, PageSize: any) => {
        var page1 = page - 1;
        if (page === 0) {
            page = 1
        }
        this.StockReportEntityObject =
        {
            "searchType": Number(this.state.SearchingType),
            "searchText": this.state.Data,
            "tenantID": this.state.TenantID,
            "materialMasterID": this.state.MaterialMasterID,
            "mTypeID": this.state.MTypeID,
            "batchNo": this.state.BatchNo,
            "locationID": this.state.LocationID,
            "kitID": this.state.KitPlannerID,
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "userID_New": this.UserInfo.UserID,
            "industryXML": "",
            "geN_MST_Industry_ID": this.state.IndustryID,
            "warehouseID": this.state.WarehouseID,
            "oemPartNo": this.state.OEMPartNo,
            "menuID": 7245,
            "rownumber": page,
            "nofRecordsPerPage": PageSize,
            "IsExcel": 0,
            "cartonID": this.state.CartonID,
            "slocid": this.state.SLOCID,
            "drawTypeID": this.state.MDrawTypeID,
            "GradeID": this.state.MGradeID
        };
        const getData: any = await CurrentStockReportStoreCreation.getCurrentStockReportStore(this.StockReportEntityObject);
        if (getData[0].length) {
            var keys: any = [];
            getData[1].forEach((x: any) => keys.push(x.DynamicColumn));
            this.setState({
                CurrentStckData: getData[0],
                CurrentStockDataKeys: keys,
                TotalCount: getData[2],
                sticky_show: false,
                PageIndex: page,
                PageSize: PageSize
            });
            this.forceUpdate();
        }
        else {
            this.setState({
                CurrentStckData: [],
                CurrentStockDataKeys: [],
                TotalCount: 0,
                P_MaterialMasterID: 0,
            });
            this.forceUpdate();
        }
        if (getData[0].length === 0) {
            this.setState({
                CurrentStckData: [],
                CurrentStockDataKeys: [],
                TotalCount: 0,
                selectedRowKeys: [],
                P_MaterialMasterID: 0,
            });
            this.forceUpdate();
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.No_data_found')}`);
            return false;
        }
    };
    ColumnOptions = async () => {
        this.setState({ visible: true, sticky_show: false })
        let GetColumnOptionsEntityObject: GetColumnOptionsEntityObject = {
            TenantID: this.UserInfo.TenantID,
            AccountID: this.UserInfo.AccountID,
            UserId: this.UserInfo.UserID,
            MenuID: 7245
        }
        const res: any = await this.CurrentStockReportServiceobj.GetColumnsWithMenuIDService(GetColumnOptionsEntityObject);

        if (res.status === 200) {
            var getData = res.data.result;
            getData = getData ? JSON.parse(getData) : [];
            if (getData.Table.length) {
                // 
                var SetColumnOptions: ISetColumnOptions[] = [];
                var AllColumnOptions1: any = [];
                if (!getData.Table1.length) {
                    var newArray = getData.Table.filter(function (el: any) {
                        return el.IsMandatory === true
                    });
                    getData.Table.forEach(function (item: any, index: number) {
                        AllColumnOptions1.push({
                            DisplayText: item.DisplayText,
                            GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                            IsDisplayedByDefault: item.IsDisplayedByDefault,
                            IsMandatory: item.IsMandatory,
                            IsDisplay: item.IsMandatory
                        })
                        // newArray.forEach(function(el:any, index:number){
                        //     if(el.GEN_MST_DynamicColumn_ID === item.GEN_MST_DynamicColumn_ID) {
                        //         AllColumnOptions1.push({
                        //             DisplayText: item.DisplayText,
                        //             GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                        //             IsDisplayedByDefault: item.IsDisplayedByDefault,
                        //             IsMandatory: item.IsMandatory,
                        //             IsDisplay:el.IsDisplay
                        //         })
                        //     }
                        // });
                    })
                    newArray.forEach(function (item: any, index: number) {
                        SetColumnOptions.push({
                            GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                            IsDisplay: 1,
                            DisplaySequence: index + 1,
                            IsSort: 0,
                            SortSequence: 0,
                            SortType: 0
                        })
                    });
                    this.setState({ AllColumnOptions: AllColumnOptions1, SelectedColumnOptions: newArray, SetColumnOptions: SetColumnOptions, sticky_show: false })
                }
                else {
                    getData.Table.forEach(function (item: any, index: number) {
                        AllColumnOptions1.push({
                            DisplayText: item.DisplayText,
                            GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                            IsDisplayedByDefault: item.IsDisplayedByDefault,
                            IsMandatory: item.IsMandatory,
                            IsDisplay: item.IsMandatory
                        })
                    })
                    getData.Table.forEach(function (item: any, index: number) {
                        getData.Table1.forEach(function (el: any, index: number) {
                            if (el.GEN_MST_DynamicColumn_ID === item.GEN_MST_DynamicColumn_ID) {
                                var index1 = AllColumnOptions1.findIndex((item: any) => item.GEN_MST_DynamicColumn_ID === el.GEN_MST_DynamicColumn_ID);
                                if (index1 >= 0) {
                                    AllColumnOptions1[index1].IsDisplay = true
                                }
                            }
                        })
                    })
                    getData.Table1.forEach(function (item: any, index: number) {
                        SetColumnOptions.push({
                            GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                            IsDisplay: 1,
                            DisplaySequence: index + 1,
                            IsSort: 0,
                            SortSequence: 0,
                            SortType: 0
                        })
                    });
                    this.setState({ AllColumnOptions: AllColumnOptions1, SelectedColumnOptions: getData.Table1, SetColumnOptions: SetColumnOptions, sticky_show: false })
                }
            }
        }
        // console.log(res);
    }
    export = async () => {
        if (this.state.WarehouseID === 0 || this.state.WarehouseID === null || this.state.WarehouseID === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('CurrentStockReport_StickyMsg.Please_Select_Warehouse')}`)
            return false;
        }
        this.StockReportEntityObject = {
            "searchType": Number(this.state.SearchingType),
            "searchText": this.state.Data,
            "tenantID": this.state.TenantID,
            "materialMasterID": this.state.MaterialMasterID,
            "mTypeID": this.state.MTypeID,
            "batchNo": this.state.BatchNo,
            "locationID": this.state.LocationID,
            "kitID": this.state.KitPlannerID,
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "userID_New": this.UserInfo.UserID,
            "industryXML": "",
            "geN_MST_Industry_ID": this.state.IndustryID,
            "warehouseID": this.state.WarehouseID,
            "oemPartNo": this.state.OEMPartNo,
            "menuID": 7245,
            "rownumber": 1,
            "nofRecordsPerPage": 100000000,
            "IsExcel": 0,
            "cartonID": this.state.CartonID,
            "slocid": this.state.SLOCID,
            "drawTypeID": this.state.MDrawTypeID,
            "GradeID": this.state.MGradeID
        }
        const tempData: any = await CurrentStockReportStoreCreation.getCurrentStockReportExcelStore(this.StockReportEntityObject);
        
        const workSheet = XLSX.utils.json_to_sheet(tempData);
        const workBook = XLSX.utils.book_new();
        var colLen = Object.keys(tempData[0]).length;
        var lastNo = 65 + colLen;
        for (let i = 65; i < lastNo; i++) {
            workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            if (i === 90) {
                break
            }
        }
        if (colLen > 26) {
            var lastNo1 = 65 + (colLen - 26);
            for (let i = 65; i < lastNo1; i++) {
                workSheet[`A${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
        }
        workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 },
        { width: 20 }, { width: 20 }, { width: 20 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 20 }, { width: 15 },
        { width: 15 }, { width: 15 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 40 }];

        XLSX.utils.book_append_sheet(workBook, workSheet, "CurrentStock");
        //Buffer
        //let buf = XLSX.write(workBook, { bookType: "xlsx", type: "buffer" });
        //Binary string
        XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
        //Download
        XLSX.writeFile(workBook, "CurrentStockReportExcel.xlsx");
    }
    SelectLableType = (event: any) => {
        if (event === "0") {
            this.setState({ LTypeID: Number(event), SelectLType: "Select Lable", sticky_show: false })
        }
        else if (event === "4") {
            this.setState({ LTypeID: Number(event), SelectLType: "QRCode 3.00 * 3.00(203.00)", sticky_show: false })
        }
        else if (event === "7") {
            this.setState({ LTypeID: Number(event), SelectLType: "Barcode 3.00 * 3.00(203.00)", sticky_show: false })
        }
        else if (event === "9") {
            this.setState({ LTypeID: Number(event), SelectLType: "QRCode 2.00 * 1.00(203.00)", sticky_show: false })
        }
        else if (event === "10") {
            this.setState({ LTypeID: Number(event), SelectLType: "Location 1.00 * 1.00(203.00)", sticky_show: false })
        }
        else if (event === "11") {
            this.setState({ LTypeID: Number(event), SelectLType: "Container 1.00 * 1.00(203.00)", sticky_show: false })
        }
    }

    public handleChange = (e: any) => {
        if (e.target.name === "print") {
            const re = /^[0-9]*$/;
            if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }

    }
    public handleChange1 = (e: any, item: any) => {

        var index = this.state.SetColumnOptions.findIndex((Setitem: any) => Setitem.GEN_MST_DynamicColumn_ID === item.GEN_MST_DynamicColumn_ID);
        var SetColumnOptions1 = this.state.SetColumnOptions;
        if (e.target.checked) {
            if (index < 0) {
                SetColumnOptions1.push({
                    GEN_MST_DynamicColumn_ID: item.GEN_MST_DynamicColumn_ID,
                    IsDisplay: 1,
                    DisplaySequence: SetColumnOptions1.length + 1,
                    IsSort: 0,
                    SortSequence: 0,
                    SortType: 0
                })
                this.setState({ SetColumnOptions: SetColumnOptions1, sticky_show: false })
            }
            else {
                SetColumnOptions1[index].IsDisplay = 1
                this.setState({ SetColumnOptions: SetColumnOptions1, sticky_show: false })
            }
        }
        else {
            SetColumnOptions1[index].IsDisplay = 0
            this.setState({ SetColumnOptions: SetColumnOptions1, sticky_show: false })
        }
        // 
        // DisplayText: "Tenant"
        // GEN_MST_DynamicColumn_ID: 1
        // IsDisplayedByDefault: true
        // IsMandatory: true
    }
    SetColumnOptions = async () => {
        
        let SetColumnOptionsEntityObject = {
            TenantID: this.UserInfo.TenantID,
            AccountID: this.UserInfo.AccountID,
            UserId: this.UserInfo.UserID,
            MenuID: 7245,
            data: this.state.SetColumnOptions
        }
        const res: any = await this.CurrentStockReportServiceobj.SetColumnOptionsService(SetColumnOptionsEntityObject);
        if (res.status === 200) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('CurrentStockReport_StickyMsg.Column_options_changed_successfully')}`);
            this.setState({ visible: false })
            setTimeout(() => {
                this.setState({ sticky_show: false })
                this.GetSearchList()
            }, 2000)
        }
    }
    componentDidMount() {
        document.title = "FalconWMS - Current Stock";
        setTimeout(function () {
            LoadPrintScript()
        }, 3000);
        this.setState({
            CurrentStckData: [], CurrentStockDataKeys: []
        })
        CurrentStockReportStoreCreation.ClearStore();
    }
    toggleActive = (i: any) => {
        //Remove the if statement if you don't want to unselect an already selected item
        if (i === this.state.isActive) {
            this.setState({
                isActive: null
            });
        } else {
            this.setState({
                isActive: i
            });
        }
    };
    handlingError=(data:any)=>{
        this.stickyText(data.visible,data.Type,data.Types,data.message);
        return false;
    }
    
    public render() {
        const { DropdownList, DropdownListData, DropdownListDataTemp, CurrentStockDataKeys, DropdownListDefaultValue, TotalCount1, CurrentStckData, TotalCount } = this.state;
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
                        <Card className='CurrentStockHeaderCard'>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHdropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('CurrentStock.Warehouse')}
                                        />
                                        <span className="required-label"></span>
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TNdropdowndownData}
                                            onValueSelect={this.onSelectTenant}
                                            defaultValue={this.state.TenantCode}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantCode}
                                            label={t('CurrentStock.Tenant')}
                                        />
                                        {/* <span className="required-label"></span> */}
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUdropdownData}
                                            onValueSelect={this.onSelectMaterial}
                                            defaultValue={this.state.MCode}
                                            AutocompleteOnChange={this.MaterialAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('CurrentStock.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MTdropdownData}
                                            onValueSelect={this.onSelectMaterialType}
                                            defaultValue={this.state.MTypeDesc}
                                            AutocompleteOnChange={this.MaterialTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MTypeDesc}
                                            label={t('CurrentStock.Material_Type')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MGradedropdownData}
                                            onValueSelect={this.onSelectMaterialGrade}
                                            defaultValue={this.state.MGrade}
                                            AutocompleteOnChange={this.MaterialGradeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MGrade}
                                            label={t('CurrentStock.Material_Grade')}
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
                                                    <Autocomplete
                                                        options={this.state.LCTNdropdownData}
                                                        onValueSelect={this.onSelectLocation}
                                                        defaultValue={this.state.Location}
                                                        AutocompleteOnChange={this.LocationAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.Location}
                                                        label={t('CurrentStock.Location')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.KITdropdownData}
                                                        onValueSelect={this.onSelectKitCode}
                                                        defaultValue={this.state.KitCode}
                                                        AutocompleteOnChange={this.KitCodeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.KitCode}
                                                        label={t('CurrentStock.Kit_Code')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="BatchNo"
                                                        maxLength={20}
                                                        value={this.state.BatchNo}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('CurrentStock.Batch_No')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="OEMPartNo"
                                                        maxLength={40}
                                                        value={this.state.OEMPartNo}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('CurrentStock.OEM_SKU_No')}</label>
                                                </div>
                                            </Col>
                                        {/* </Row>
                                        <Row gutter={16}> */}
                                            {/* <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.INDRYdropdownData}
                                                        onValueSelect={this.onSelectIndustry}
                                                        defaultValue={this.state.IndustryName}
                                                        AutocompleteOnChange={this.IndustryAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.IndustryName}
                                                        label={t('CurrentStock.Industry')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col> */}
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.PLTdropdownData}
                                                        onValueSelect={this.onSelectPallet}
                                                        defaultValue={this.state.CartonCode}
                                                        AutocompleteOnChange={this.PalletAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.CartonCode}
                                                        label={t('CurrentStock.Pallet')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Select
                                                        showSearch
                                                        style={{ fontSize: 11 }}
                                                        optionFilterProp="children"
                                                        onSelect={(event: any) => this.onChangeSearchingType(event)}
                                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                                        defaultValue={this.state.SearchType === '1' ? 'PO No.' : this.state.SearchType === '2' ? 'Store Ref. No.' : this.state.SearchType === '3' ? 'SAP Ref. No.' : this.state.SearchType === '4' ? 'Proj. Ref. No.' : this.state.SearchType === '5' ?  "SO No." : 'Select Search Type'}
                                                    >
                                                        <Option value="0">Select Search Type </Option>
                                                        <Option value="1">PO No. </Option>
                                                        {/* <Option value="5">SO No. </Option> */}
                                                        <Option value="2">Store Ref. No.</Option>
                                                        <Option value="3">SAP Ref. No.</Option>
                                                        <Option value="4">Proj. Ref. No.</Option>
                                                    </Select>
                                                    <label style={{ top: '-25px' }} >Search Type</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <input type="text" required autoComplete='off'
                                                        name="Data"
                                                        value={this.state.Data}
                                                        maxLength={40}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('CurrentStock.Data')}</label>
                                                </div>
                                            </Col>
                                        {/* </Row>
                                        <Row gutter={16}> */}
                                            {
                                                DropdownList.length ? DropdownList.map((DL: any) =>
                                                    <>
                                                        {
                                                            <>
                                                                <Col className="gutter-row" span={6}>
                                                                    <div className="divFlex">
                                                                        <Select style={{ width: 120 }} placeholder="" onClick={() => this.DataFilter(DL, DropdownListData)} onChange={(event: any) => this.SelectIndustry(event, DropdownListDataTemp)}>
                                                                            {DropdownListDataTemp.map((DLD: any) =>
                                                                                <Option key={DLD.KeyValue} value={DLD.KeyValue} >{DLD.KeyText}</Option>
                                                                            )}
                                                                        </Select>
                                                                        <SearchOutlined className="Icon_Align" />
                                                                        <label className="required-label-dropdown-label">{DL.UILabelText}</label>
                                                                    </div>
                                                                </Col>
                                                            </>
                                                        }
                                                    </>
                                                )
                                                    :
                                                    null
                                            }
                                        {/* </Row> */}
                                    </> : null
                            }

                            {/* <Row gutter={16}> */}
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MdrawtypedropdownData}
                                            onValueSelect={this.onSelectMDrawType}
                                            defaultValue={this.state.MDrawType}
                                            AutocompleteOnChange={this.MDrawTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MDrawType}
                                            label='MDrawType'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SLOCdropdownData}
                                            onValueSelect={this.onSelectSLOC}
                                            defaultValue={this.state.SLOC}
                                            AutocompleteOnChange={this.SLOCAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SLOC}
                                            label='Storage Location'
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    {/* <div className="divFlex">
                                        <select id="lstPrinters">
                                            <option >List of Printers</option>
                                        </select>
                                        <label className="required-label-dropdown-label">Printer</label>
                                        <span className="required-label"></span>
                                    </div> */}
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    {/* <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LabelDropdownData}
                                            onValueSelect={this.onSelectLabel1}
                                            defaultValue={this.state.printdesc}
                                            AutocompleteOnChange={this.LBAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key="printdesc"
                                            label="Label Type"
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div> */}
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <span className="font_weight_500">Total Records [ {this.state.TotalCount} ]</span>
                                </Col>
                                <Col className="gutter-row button-alignment" span={18}>
                                    <Button onClick={() => this.GetSearchList()}>{t('CurrentStock.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.showHide_Advanced_Options()}>{t('CurrentStock.Advanced_Search')}<FileSearchOutlined /></Button>
                                    <Button onClick={() => this.ColumnOptions()}>{t('CurrentStock.Column_Options')}<UnorderedListOutlined /></Button>
                                    <Button onClick={() => this.export()}>{t('CurrentStock.Export')}<FileExcelOutlined /></Button>
                                    <Button onClick={() => this.Clear_page()}>{t('CurrentStock.Clear')}<ClearOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={24}>
                                    {
                                        TotalCount !== 0 ?
                                            <table className="table table-striped-rows currentstockTable" style={{ tableLayout: "auto" }}>
                                                <thead className="currentstock-table-thead ">
                                                    <tr>
                                                        {/* <th className="Nowrap" style={{ width: "10%" }}>S. No.</th> */}
                                                        {
                                                            CurrentStockDataKeys ?
                                                                CurrentStockDataKeys.map((colName: any, i: any) =>
                                                                    <>
                                                                        {colName === "Tenant" || colName === "WH" ? null :
                                                                            <Tooltip title={colName === "GRN Pen.Qty." ? "GRN Pending Quantity" : null}>
                                                                                <th className={colName === "SKU" || colName === "Label Date" || colName === "Exp.Dt." || colName === "Bin" ? "Nowrap" : ""} key={i} style={{ textAlign: colName === "Qty" || colName === "GRN Pen.Qty." || colName === "Released Qty" ? "right" :"initial"}}>{colName}</th>
                                                                                </Tooltip>
                                                                        }
                                                                    </>
                                                                ) : null
                                                        }
                                                        <th style={{ width: "10%" }}>Print</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="currentstock-table-tbody">
                                                    {
                                                        CurrentStckData.map((rowData: any, i: any) => {
                                                            return (
                                                                <tr key={i}>
                                                                    {/* <td>{i+1}</td> */}
                                                                    {
                                                                        CurrentStockDataKeys ?
                                                                            CurrentStockDataKeys.map((colName: any, i: any) => {
                                                                                return (
                                                                                    <>
                                                                                        {
                                                                                            colName === "TenantID" || colName === "Tenant" || colName === "WH" || colName === "MaterialMasterID" || colName === "RID"  ?
                                                                                                null :
                                                                                                // colName === "Available Qty." || colName === "GRN Pending Qty." || colName === "Reserved Qty." ?
                                                                                                //     <td key={i} className='bold_column'>{rowData[colName]}</td>
                                                                                                //     :
                                                                                                <td key={i} className={colName === "SKU" || colName === "Label Date" || colName === "Exp.Dt." || colName === "Bin" ? "Nowrap" : ""} style={{ textAlign: colName === "Qty" || colName === "GRN Pen.Qty." || colName === "Released Qty" ? "right" : "initial" }}> {rowData[colName]}</td>

                                                                                        }
                                                                                    </>
                                                                                )
                                                                            }
                                                                            ) : null
                                                                    }
                                                                    <td>
                                                                        <span>
                                                                            <Tooltip placement="left" title="Print">
                                                                                <PrinterOutlined onClick={(event) => this.showPrintModal(rowData)} />
                                                                            </Tooltip>
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })
                                                    }
                                                </tbody>
                                            </table>
                                            :
                                            <div className='EmptyData'>
                                                <Empty />
                                            </div>
                                    }
                                    {
                                        TotalCount < 25 ? <div style={{ height: '36px' }}></div> :
                                            <Pagination
                                                total={TotalCount}
                                                // defaultPageSize={25}
                                                // defaultCurrent={1}
                                                pageSize={this.state.PageSize}
                                                current={this.state.PageIndex}
                                                onChange={this.onChangePagination}
                                                pageSizeOptions={pageSizeOptions}
                                                //disabled={TotalCount < 10}
                                                showSizeChanger
                                            />
                                    }
                                </Col>
                            </Row>
                        </Card>
                    </div >
                    <Modal
                        title={"Column Options"}
                        visible={this.state.visible}
                        onOk={this.handleOk}
                        onCancel={this.handleCancel}
                        width={1000}
                        footer={
                            [
                                <Button key="back" onClick={this.handleCancel}>
                                    Close<CloseOutlined />
                                </Button>,
                                <Button key="Save" onClick={() => this.SetColumnOptions()}>
                                    Save <SaveOutlined />
                                </Button>,
                            ]
                        }

                    >
                        <Row>
                            <Col span={24}>
                                {
                                    this.state.AllColumnOptions.length ? this.state.AllColumnOptions.map((item: any, index: number) =>
                                        <>
                                            {index % 5 === 0 ? <br /> : ''}
                                            {
                                                <td style={{ 'width': '190px' }}>
                                                    <label>
                                                        <Checkbox
                                                            onChange={(event) => this.handleChange1(event, item)}
                                                            defaultChecked={item.IsMandatory === true || item.IsDisplay === true ? true : false}
                                                            disabled={item.IsMandatory}
                                                            type="checkbox"
                                                            name={item.DisplayText}
                                                            style={{ 'paddingRight': '5px' }}
                                                        />
                                                        {item.DisplayText}
                                                    </label>
                                                </td>
                                            }

                                        </>
                                    )
                                        : null
                                }
                            </Col>
                        </Row>
                    </Modal>
                    <Modal
                        title={`SKU - ${this.state.P_Part}`}
                        visible={this.state.PrintVisible}
                        onCancel={() => this.handleCancelPrint()}
                        width={900}
                        className="CurrentstockPrintModal HideFooterModal"
                        footer={
                            [
                                // <Button key="back" onClick={()=>this.handleCancelPrint()}>
                                //     Close <CloseOutlined />
                                // </Button>,
                                // <Button key="print" onClick={(event) => this.Print()}>
                                //     Print <PrinterOutlined />
                                // </Button>
                            ]
                        }
                    >
                        {/* <Row gutter={16}> */}
                            <PrintLabelCommonComponent handleError={this.handlingError} onPrint={this.Print} IsPrintQtyRequired={1} />
                            {/* <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Select value={this.state.SelectPrintType}
                                        defaultValue={this.state.PTypeID_Value}
                                        key={this.state.PTypeID_Value}
                                        style={{ width: 120 }}
                                        onChange={(event) => this.SelectPrinterType(event)}
                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                    >
                                        <Option value="1">Use Default Printer</Option>
                                        <Option value="2">Use an installed Printer</Option>
                                        <Option value="3">Use an IP/Ethernet Printer</Option>
                                        <Option value="4">Use JS Printer</Option>
                                    </Select>
                                    <label className="required-label-dropdown-label">Printer</label>
                                </div>
                            </Col>
                            {
                                this.state.PTypeID === 2 ?
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.PrintersDropdownData}
                                                onValueSelect={this.onSelectPrinter}
                                                defaultValue={this.state.PrinterName === null ? "" : this.state.PrinterName}
                                                AutocompleteOnChange={this.PrinterAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.PrinterName}
                                                label={t('RTReport.List_of_Printers')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    :
                                    null
                            }
                            {
                                this.state.PTypeID === 3 ?
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="PrinterIP"
                                                autoComplete="off"
                                                onChange={this.handleChange}
                                                value={this.state.PrinterIP === "0" ? '' : this.state.PrinterIP}
                                            />
                                            <label>Printer's IP Address:</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    :
                                    null
                            }
                            {
                                this.state.PTypeID === 3 ?
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="PrintersPort"
                                                autoComplete="off"
                                                onChange={this.handleChange}
                                                value={this.state.PrintersPort === 0 ? '' : this.state.PrintersPort}
                                            />
                                            <label>Printer's Port:</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    :
                                    null
                            }
                            {
                                this.state.PTypeID === 4 ?
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <select id="lstPrinters">
                                                <option >{t('MaterialMasterList.List_of_Printers')}</option>
                                            </select>
                                            <label className="required-label-dropdown-label">Printer</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    :
                                    null
                            }
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.LabelDropdownData}
                                        onValueSelect={this.onSelectLabel1}
                                        defaultValue={this.state.LabelType === null || this.state.LabelType === undefined || this.state.LabelType === "" ? "" : this.state.LabelType}
                                        AutocompleteOnChange={this.LBAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.LabelType}
                                        label="Label Type"
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input
                                        type="text"
                                        required
                                        autoComplete='off'
                                        name="P_PrintQty"
                                        value={this.state.P_PrintQty === 0 ? "" : this.state.P_PrintQty}
                                        onChange={(e) => { this.handleChangeQty(e) }}
                                    />
                                    <label>Print Qty</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col> */}
                        {/* </Row> */}
                        {/* <Row>
                            <Col span={24} className='Table_Scroll'>
                                <Table
                                    rowKey="UniqueID"
                                    className='CycleCountReport'
                                    columns={this.PrintColumns}
                                    dataSource={PrintArray}
                                    pagination={false}
                                />
                            </Col>
                        </Row> */}
                    </Modal>
                </Content >
            </div >
        )
    }
}
export default withTranslation()(CurrentStockReport)
