import { Component } from 'react';
import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Tooltip, Table, Modal, Pagination, Spin, Card, Select } from 'antd';
import { SearchOutlined, FileExcelOutlined, CalendarOutlined, CloseOutlined, PrinterOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { MaterialMasterStoreCreation } from './MaterialMasterStore.store';
import { MaterialMasterService } from './MaterialMasterService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import XLSX from 'xlsx-color';
import { Excel, pageSizeOptions } from './../../../Auth/Api/Env'
import StickyText from '../../../common/StickyText/StickyText';
import {
    IDetailsProps,
    IKeyValueData,
    IMaterialMaster,
    ImportExcelEntityObject,
} from "./MaterialMasterUtils";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { withTranslation } from 'react-i18next';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { LoadPrintScript } from '../../../common/PrintService/PrintService';
import { ItemMasterExcelSampleTemplate } from '../../../common/SampleTemplates/MaterialExcelSampleTemplate';
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
import moment from 'moment';
const { Content } = Layout;
const { Option } = Select;
declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}
@observer
class MaterialMasterList extends Component<any, IDetailsProps, IMaterialMaster> {
    DropdownServiceobj: DropdownService;
    MaterialMasterListColumns: any = [];
    MaterialMasterListObj: MaterialMasterService;
    UserInfo: UserInfoEntity;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    handleCancel: () => void;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.MaterialMasterListObj = new MaterialMasterService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            sticky_show: true,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TenantID: 0,
            TenantName: '',
            CustomerID: 0,
            searchText: '',
            SupplierID: 0,
            SupplierName: '',
            materialmasterid: 0,
            MCode: '',
            MDescription: '',
            MTypeDesc: '',
            MTypeID: 0,
            PageSize: 25,
            PageIndex: 1,
            visible: false,
            PTypeID: 0,
            PTypeID_Value: '',
            LTypeID_Value: '',
            P_MfgDate: '',
            P_ExpDate: '',
            P_BatchNo: '',
            P_SerialNo: "",
            P_ProjectRefNo: "",
            P_MRP: 0,
            P_PrintQuantity: 0,
            P_HUNo: 0,
            P_HUSize: 0,
            P_PrintersIPAddress: 0,
            P_PrintersPort: 0,
            P_InstalledPrinter: 0,
            P_DefaultPrinter: 0,
            P_SelectLable: 0,
            SelectPrintType: "Use Default Printer",
            SelectLType: "Select Label",
            textDisable: false,
            spin_loading: false,
            TenantDropdownData: [],
            SupplierDropdownData: [],
            MaterialDropdownData: [],
            MaterialTypeDropdownData: [],
            LabelDropdownData: [],
            LabelTypeID: 0,
            LabelType: "",
            printdesc: "",
            PrintersDropdownData: [],
            PrinterName: "",
            PrinterIP: "0",
            PrintersPort: 0,
            WarehouseID: 0
        }
        // this.MaterialMasterListColumns = [
          
        //     { key: '1', title: `${this.props.t('MaterialMasterList.SKU')}`, dataIndex: 'MCode' },
        //     { key: '2', title: `${this.props.t('MaterialMasterList.Description')}`, dataIndex: 'MDescription' },
        //     { key: '3', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Type')}>{this.props.t('MaterialMasterList.M_Type')}</Tooltip>, dataIndex: 'Type' },
        //    // { key: '4', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Group')}>{this.props.t('MaterialMasterList.M_Group')}</Tooltip>, dataIndex: 'MaterialGroup', },
        //     { key: '5', title: `${this.props.t('MaterialMasterList.Tenant_Code')}`, dataIndex: 'TenantCode' },
        //     { key: '6', title: `${this.props.t('MaterialMasterList.Supplier_Code')}`, dataIndex: 'SupplierCode' },
        //    // { key: '7', title: `${this.props.t('MaterialMasterList.BUoM')}`, dataIndex: 'BUoM' },
        //     {
        //         title: `${this.props.t('MaterialMasterList.Print')}`,
        //         dataIndex: 'Print',
        //         align: "center",
        //         render: (text: any, record: any, index: any) =>
        //             <span onClick={() => this.showmodalPrint(record)} ><Tooltip placement="left" title={this.props.t('MaterialMasterList.Print')}>
        //                 <PrinterOutlined />
        //             </Tooltip>
        //             </span>
        //     },
        //     {
        //         title: `${this.props.t('MaterialMasterList.Edit')}`,
        //         dataIndex: 'Edit',
        //         align: "center",
        //         render: (text: any, record: any, index: any) =>
        //             <Link to={`${`/MasterData/EditItemMasterRequest`}/${record.MaterialMasterID}`}>
        //                 <span><Tooltip placement="left" title={this.props.t('MaterialMasterList.Edit')}>
        //                     <EditOutlined />
        //                 </Tooltip>
        //                 </span>
        //             </Link>,
        //     },
        //     // {
        //     //     title: `${this.props.t('MaterialMasterList.Copy')}`,
        //     //     dataIndex: 'Copy',
        //     //     align: "center",
        //     //     render: (text: any, record: any, index: any) =>
        //     //         <Link to={`${`/MasterData/CopyItemMasterRequest`}/${record.MaterialMasterID}/copy`}>
        //     //             <span><Tooltip placement="left" title={this.props.t('MaterialMasterList.Copy')}>
        //     //                 <CopyOutlined />
        //     //             </Tooltip>
        //     //             </span>
        //     //         </Link>,
        //     // },
        // ];
        this.MaterialMasterListColumns = [
            {
                key: '1', title: <div>{this.props.t('MaterialMasterList.SKU')}<div className="SKUDesc">{this.props.t('MaterialMasterList.Description')}</div></div>,
                dataIndex: 'MCode',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {record.MCode}<br /><span className='SKUDesc'> {record.MDescription} </span>
                    </span>
            },
            { key: '3', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Type')}>{this.props.t('MaterialMasterList.M_Type')}</Tooltip>, dataIndex: 'Type' },
            { key: '4', title: <Tooltip title={this.props.t('MaterialMasterList.Material_Group')}>{this.props.t('MaterialMasterList.M_Group')}</Tooltip>, dataIndex: 'MaterialGroup', },
            { key: '5', title: `${this.props.t('MaterialMasterList.Tenant_Code')}`, dataIndex: 'TenantCode' },
            { key: '6', title: `${this.props.t('MaterialMasterList.Supplier_Code')}`, dataIndex: 'SupplierCode' },
            { key: '7', title: `${this.props.t('MaterialMasterList.BUoM')}`, dataIndex: 'UoM' },
            // { key: '8', title: `${this.props.t('MaterialMasterList.Status')}`, dataIndex: 'IsActive',render:(text:any)=>text ? 'Active' : 'In Active' },
            {
                title: `${this.props.t('MaterialMasterList.Print')}`,
                dataIndex: 'Print',
                align: "center",
                render: (text: any, record: any, index: any) =>
                    <span onClick={() => this.showmodalPrint(record)} ><Tooltip placement="left" title={this.props.t('MaterialMasterList.Print')}>
                        <PrinterOutlined />
                    </Tooltip>
                    </span>
            },
            {
                title: `${this.props.t('MaterialMasterList.View')}`,
                dataIndex: 'Edit',
                align: "center",
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`/MasterData/EditItemMasterRequest`}/${record.MaterialMasterID}/${record.TenantID}`}>
                        <span><Tooltip placement="left" title={this.props.t('MaterialMasterList.View')}>
                            <EyeOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            }
        ];

        this.handleCancel = () => {
            this.setState({ visible: false, MCode: '', P_MfgDate: "", P_ExpDate: "", P_BatchNo: "", P_SerialNo: "", P_ProjectRefNo: "", P_MRP: 0, PrinterIP: "0", PrinterName: "", LabelType: "", LabelTypeID: 0, PrintersPort: 0, PTypeID: 0, PrintersDropdownData: [], P_PrintQuantity: 0, sticky_show: false },
                () => { this.forceUpdate(); }
            );
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropdownData: [],
            SupplierDropdownData: [],
            MaterialDropdownData: [],
            MaterialTypeDropdownData: [],
            LabelDropdownData: [],
            PrintersDropdownData:[]
        })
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
    getExcelData = async (data: any, sheetName: any) => {
         
        if (sheetName !== "ItemMaster") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Excel')}`);
            return false;
        }
        if (data.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Data')}`);
            return false;
        }
        var tempExcelData: any = [];
        var index = 0;
        for (const element of data) {
            index += 1;
            if (element.SKU === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_SKU_at_row_no')}` + index);
                return false;
            }
            // else {
            //     var PartNumber = element.SKU;
            //     // var resultPartNumberAT = PartNumber.indexOf('&');
            //     var resultPartNumberHash = PartNumber.indexOf('#');
            //     var resultPartNumberDollor = PartNumber.indexOf('$');
            //     var resultPartNumberStrar = PartNumber.indexOf('*');
            //     if (/*resultPartNumberAT >= 0 || */resultPartNumberHash >= 0 || resultPartNumberDollor >= 0 || resultPartNumberStrar >= 0) {
            //         this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Contains_special_character_in_SKU_at_row_no')}` + index);
            //         return false;
            //     }
            // }
            else {
                var PartNumber = element.SKU;
                var regex = /[%\[\]'";^~]/;
                if (regex.test(PartNumber)) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Contains_special_character_in_SKU_at_row_no')}` + index);
                    return false;
                }
            }
            if (element.MaterialType === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Material_Type_at_row_no')}` + index);
                return false;
            }
            else {
                var MaterialType = element.MaterialType;
                var resultMaterialType = MaterialType.indexOf('&');
                if (resultMaterialType >= 0) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Valid_Material_Type_at_row_no')}` + index);
                    return false;
                }
            }
            if (element.StorageCondition === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Storage_Condition_at_row_no')}` + index);
                return false;
            }
            if (element.ItemDescriptionShort === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Item_Description_Short_at_row_no')}` + index);
                return false;
            }
            if (element.BUoM === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_BUoM_at_row_no')}` + index);
                return false;
            }
            if (element.BUoM_Quantity === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_BUoM_Quantity_at_row_no')}` + index);
                return false;
            }
            else {
                if (isNaN(parseInt(element.BUoM_Quantity))) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_BUoM_Quantity_at_row_no')}` + index);
                    return false;
                }
            }
            if (element.MUoM === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_MUoM_at_row_no')}` + index);
                return false;
            }
            if (element.MUoM_Quantity === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_MUoM_Quantity_at_row_no')}` + index);
                return false;
            }
            // if (element.SupplierCode === undefined) {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Supplier_Code_at_row_no')}` + index);
            //     return false;
            // }
            if (element.TenantCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Tenant_Code_at_row_no')}` + index);
                return false;
            }
            if (element["MultiPackage(Yes/No)"] === undefined ||(element["MultiPackage(Yes/No)"] !== "Yes" && element["MultiPackage(Yes/No)"] !== "No")|| element["MultiPackage(Yes/No)"] === null || element["MultiPackage(Yes/No)"] === '') {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_MultiplePackage_at_row_no')}` + index);
                return false;
            }
            if (element.MaterialGroupCode === undefined) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter_Material_Group_Code_at_row_no')}` + index);
                return false;
            }
            // if (element.CapacityPerBin === undefined) {
            //     this.stickyText(true, 'warning', 'Warning', 'Please Enter Capacity Per Bin at row no. ' + index);
            //     return false;
            // }
            tempExcelData.push({
                PartNumber: element.SKU,
                OEMPartNumber: element.OEMPartNumber === undefined ? "" : element.OEMPartNumber,
                MaterialType: element.MaterialType,
                ProductCategory: element.ProductCategory === undefined ? "" : element.ProductCategory,
                StorageCondition: element.StorageCondition,
                ItemDescriptionShort: element.ItemDescriptionShort,
                ItemDescriptionLong: element.ItemDescriptionLong === undefined ? "" : element.ItemDescriptionLong,
                BUoM: element.BUoM,
                BUoM_Quantity: element.BUoM_Quantity,
                MUoM: element.MUoM,
                MUoM_Quantity: element.MUoM_Quantity,
                SupplierCode: element.SupplierCode === undefined ? "" : element.SupplierCode,
                TenantCode: element.TenantCode,
                ishurequired: element["MultiPackage(Yes/No)"],
                MLength: element["MLength(cm)"] === undefined ? 0 : element["MLength(cm)"],
                MWidth: element["MWidth(cm)"] === undefined ? 0 : element["MWidth(cm)"],
                MHeight: element["MHeight(cm)"] === undefined ? 0 : element["MHeight(cm)"],
                MWeight: element["MWeight(gm)"] === undefined ? 0 : element["MWeight(gm)"],
                GroupCode: element.MaterialGroupCode,
                CapacityPerBin: element.CapacityPerBin === undefined ? "0" : element.CapacityPerBin,
                TenantName: element.TenantName === undefined ? "0" : element.TenantName,
                SupplierName: element.SupplierName === undefined ? "0" : element.SupplierName,
                MCodeAlternative1: element.MCodeAlternative1 === undefined ? "0" : element.MCodeAlternative1,
                MCodeAlternative2: element.MCodeAlternative2 === undefined ? "0" : element.MCodeAlternative2,
                IsActive: 1,
                IsDeleted: 0,
                CreatedBy: this.UserInfo.UserID,
                UpdatedBy: this.UserInfo.UserID
            })
        }
        LoginStoreCreation.SpinLoading(true)
        var encryptedText = AesEncryption.encrypt(tempExcelData);
        let ImportExcelEntityObject: ImportExcelEntityObject = {
            DataJson: encryptedText,
            UserID: this.UserInfo.UserID,
            AccountID: this.UserInfo.AccountID,
            TenantId: this.UserInfo.TenantID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.MaterialMasterListObj.UploadExcelService(ImportExcelEntityObject);
        var ExcelRes = JSON.parse(res.data.entityObject.result);
        if (res.status === 200) {
            //var Error = ExcelRes.Table ?  ExcelRes.Table  : [];
            if (ExcelRes.Table[0].N === "3") {
                this.stickyText(true, 'error', 'Error', `${this.props.t('MaterialMasterList_StickyMsg.Please_check_the_uploaded_template')}`);
                this.WindoReload();
                return false
            }
            if (ExcelRes.Table[0].N === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('MaterialMasterList_StickyMsg.Successfully_Imported')}`);
                this.WindoReload();
                return false
            }
            if (ExcelRes.Table[0].N === -1 || ExcelRes.Table[0].N === -2) {
                ExcelRes = ExcelRes.Table1;
                if (ExcelRes.length) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.ItemMaster_imported_failed_please_check_the_details_in_excel')}`);
                    var excelFailureData: any = [];
                    for (var i = 0; i < ExcelRes.length; i++) {
                        excelFailureData.push({
                            SKU: ExcelRes[i].PartNumber,
                            'SKUName Fail': ExcelRes[i].PartNumberFail,
                            'Material Type Fail': ExcelRes[i].MaterialTypeFail,
                            'Storage Condition Fail': ExcelRes[i].StorageConditionFail,
                            'Prodcut Category Fail': ExcelRes[i].ProdcutCategoryFail,
                            'BUoM Fail': ExcelRes[i].BUoMFail,
                            'MUoM Fail': ExcelRes[i].MUoMFail,
                            'Tenant Name Fail': ExcelRes[i].TenantNameFail,
                            'Supplier Name Fail': ExcelRes[i].SupplierNameFail,
                            'Group Code Fail': ExcelRes[i].GroupCodeFail,
                            'SKU Description Short Fail': ExcelRes[i].ItemDescriptionShortFail,
                            'BUoM Quantity Fail': ExcelRes[i].BUoM_QuantityFail,
                            'MUoM Quantity Fail': ExcelRes[i].MUoM_QuantityFail,
                            'MLength Fail': ExcelRes[i].MLengthFail,
                            'MWidth Fail': ExcelRes[i].MWidthFail,
                            'MHeight Fail': ExcelRes[i].MHeightFail,
                            'MWeight Fail': ExcelRes[i].MWeightFail,
                            'Capacity Per Bin Fail': ExcelRes[i].CapacityPerBinFail
                        })
                    }
                    if (excelFailureData.length) {
                    const workSheet = XLSX.utils.json_to_sheet(excelFailureData);
                    const workBook = XLSX.utils.book_new();
                    var len = Object.keys(excelFailureData[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
                    // workSheet['R1'].s  = { fill:{ patternType: "solid", fgColor: { rgb: Excel1.ExcelHeaderBGColor1 }}, font: { bold :true}}
                    workSheet['!cols'] = [{ width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 },
                    { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }
                        , { width: 22 }, { width: 22 }, { width: 22 }, { width: 22 }];
                    XLSX.utils.book_append_sheet(workBook, workSheet, "Failure");
                    //Buffer
                    //let buf = XLSX.write(workBook, { bookType: "xlsx", type: "buffer" });
                    //Binary string
                    XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
                    //Download
                    XLSX.writeFile(workBook, "ItemMasterResult.xlsx");
                }
            }
                this.WindoReload();
                return false
            }
        }
    }
    WindoReload = () => {
        setTimeout(() => {
            window.location.reload();
        }, 3000)
    }

    export = async () => {
        let ExportMaterialMasterEntityObject = {
            OEMPartNumber: "",
            SupplierID: this.state.SupplierID,
            Supplier: this.state.SupplierName,
            MCode: this.state.MCode,
            Description: this.state.searchText,
            IsMMAdminApproved: 2,
            MTypeID: this.state.MTypeID,
            TenantName: "",
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            PageIndex: 1,
            PageSize: 1000000000,
            SearchText: this.state.searchText
        };
        const res: any = await MaterialMasterStoreCreation.getMaterialMasterStoreExport(ExportMaterialMasterEntityObject);
         
        if (res.length) {
            //var MaterialMasterData = JSON.parse(res.data.entityObject.result);
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 25 }, { width: 35 }, { width: 30 }, { width: 30 }, { width: 25 }, { width: 25 }];

            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "MaterialMasterData.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_to_Export')}`)
            this.componentDidMount();
        }
    }
    showmodalPrint(record: any) {
        if (record) {
            this.setState({
                MCode: record.MCode,
                MDescription: record.MDescription,
                TenantID: record.TenantID,
                P_PrintQuantity: 0,
                P_HUNo: 0,
                P_HUSize: 0,
                P_MRP: 0,
                P_ProjectRefNo: '',
                P_SerialNo: '',
                P_BatchNo: '',
                P_ExpDate: '',
                P_MfgDate: '',
                PTypeID: 0,
                PTypeID_Value: '1',
                LTypeID_Value: '0',
                SelectPrintType: "Use Default Printer",
                SelectLType: "Select Lable",
                P_PrintersIPAddress: 0,
                P_PrintersPort: 0,
                visible: true,
                sticky_show: false,
                WarehouseID: record.WarehouseID
            })
        }
        window.getPrintersListManually()
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: '', MCode: '', MTypeID: 0, MTypeDesc: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let TenantEntityObject: any = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            TenantID: 0,
            UserID:this.UserInfo.UserID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_User_Tenant_Service(TenantEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
            this.setState({ TenantDropdownData: tempData, sticky_show: false });
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }

    SupplierAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SupplierID: 0, SupplierName: '', sticky_show: false });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let SupplierEntityObject: any = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            TenantID: this.UserInfo.TenantID
        }
        const res : any = await this.CommonAutoCompleteServicesObj.GetSupplierDropdown_TenantService(SupplierEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_Found')}`);
                this.setState({ SupplierDropdownData: [], sticky_show: true });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].SupplierID, value: getData[i].SupplierName })
                }
                this.setState({ SupplierDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectSupplier = (data: IKeyValueData[]) => {
         
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }

    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let MaterialDataEntityObject: any = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            SupplierID: this.state.SupplierID
        }
        const res : any = await this.CommonAutoCompleteServicesObj.GetMCodeDropdownService(MaterialDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_Found')}`);
                this.setState({ MaterialDropdownData: [], sticky_show: true });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i, value: getData[i].MCode })
                }
                this.setState({ MaterialDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }

    MaterialTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MTypeID: 0, MTypeDesc: '', sticky_show: false });
        }
        this.ClearDropdownData();
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let MaterialTypeDataEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID
        }
        const res : any = await this.CommonAutoCompleteServicesObj.GetMTypeDropdownService(MaterialTypeDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.No_Data_Found')}`);
                this.setState({ MaterialTypeDropdownData: [], sticky_show: true });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MTypeID, value: getData[i].MTypeDesc })
                }
                this.setState({ MaterialTypeDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectMaterialType = (data: IKeyValueData[]) => {
        this.setState({ MTypeID: data[0].key, MTypeDesc: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    PrinterAutoComplete = async (prefix:any) => {
        if (prefix === "") {
            this.setState({ PrinterIP: "0", PrinterName: "" });
        }
        let PrinterDropdownEntityObject = {
        };
        const res: any = await this.CommonAutoCompleteServicesObj.GetPrinterListService(PrinterDropdownEntityObject);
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
    onSelectPrinter = (data: any) => {
        this.setState({ PrinterIP: data[0].key, PrinterName: data[0].value });
    }
    LBAutoComplete = async (prefix: string) => {
         
        if (prefix === "") {
            this.setState({ LabelTypeID: 0, LabelType: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let LableDropdownEntityObject = {
            ActionType: 4,
            TenantID: this.state.TenantID
        };
        const res: any = await this.CommonAutoCompleteServicesObj.getBarCodeLabelDropdownService(LableDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Add_Label_In_Tenant')}`);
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
        this.setState({ LabelDropdownData: tempData });
    };
    onSelectLabel = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value, sticky_show: false });
        this.ClearDropdownData();
    };
    onChangePagination = async(page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        let MaterialMasterEntityObject = {
            OEMPartNumber: "",
            SupplierID: this.state.SupplierID,
            Supplier: this.state.SupplierName,
            MCode: this.state.MCode,
            Description: this.state.searchText,
            IsMMAdminApproved: 2,
            MTypeID: this.state.MTypeID,
            TenantName: "",
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            PageIndex: page,
            PageSize: PageSize
        };
        await MaterialMasterStoreCreation.getMaterialMasterStore(MaterialMasterEntityObject);
    };

    GetListBySearch = async () => {
        MaterialMasterStoreCreation.clearData();
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        // this.componentDidMount();
        let MaterialMasterEntityObject = {
            oemPartNumber: "",
            supplierID: this.state.SupplierID,
            supplier: this.state.SupplierName,
            mCode: this.state.MCode,
            description: this.state.searchText,
            isMMAdminApproved: 2,
            mTypeID: this.state.MTypeID,
            tenantName: "",
            accountID_New: this.UserInfo.AccountID,
            tenantID_New: this.state.TenantID,
            pageIndex: this.state.PageIndex,
            pageSize: this.state.PageSize,
        };
        const temp = await MaterialMasterStoreCreation.getMaterialMasterStore(MaterialMasterEntityObject);
        if (temp === 0) {
            this.stickyText(true, 'warning', 'Warning', 'No data found');
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Material Master List";
        setTimeout(function () {
            LoadPrintScript()
        }, 3000);
        // let MaterialMasterEntityObject = {
        //     oemPartNumber: "",
        //     supplierID: this.state.SupplierID,
        //     supplier: this.state.SupplierName,
        //     mCode: this.state.MCode,
        //     description: this.state.searchText,
        //     isMMAdminApproved: 2,
        //     mTypeID: this.state.MTypeID,
        //     tenantName: "",
        //     accountID_New: this.UserInfo.AccountID,
        //     tenantID_New: this.state.TenantID,
        //     pageIndex: this.state.PageIndex,
        //     pageSize: this.state.PageSize,
        // };
        // const temp = await MaterialMasterStoreCreation.getMaterialMasterStore(MaterialMasterEntityObject);
        // if (temp === 0) {
        //     this.stickyText(true, 'warning', 'Warning', 'No data found');
        // }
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
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "P_PrintQuantity" || e.target.name === "P_MRP") {
            if (input === "") {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
            else {
                const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
            }
        }
        else if (e.target.name === "MCode") {
            const v = input.toString().replace(/ /g, '');
            if (v.length === 0 && e.which === 32) e.preventDefault();
            else if (input[0] === ' ') input = input.replace(/ /, '');
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });

        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    handleok = () => {
        this.setState({
            visible: false,
            MCode: ''
        })
    }
    PrintMaterial = async () => {         
        if (this.state.PTypeID === 2) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please select Printer");
                return false;
            }
        }
        if (this.state.PTypeID === 3) {
            if (this.state.PrinterIP === "0") {
                this.stickyText(true, 'warning', 'Warning', "Please enter Printer IP Address");
                return false;
            }
            if (this.state.PrintersPort === 0) {
                this.stickyText(true, 'warning', 'Warning', "Please enter Printer Port Number");
                return false;
            }
        }
        if (this.state.PTypeID === 4) {
            const PrinterValue: any = document.getElementById('lstPrinters');
            if (PrinterValue.value === "List of Printers") {
                this.stickyText(true, 'warning', 'Warning', "Please select Printer");
                return false;
            }
        }
        if (this.state.P_MfgDate === "" || this.state.P_MfgDate === null|| this.state.P_MfgDate === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_Enter__Mfg_Dt')}`);
            return false;
        }
        if (this.state.LabelTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_select_label')}`);
            return false;
        }
        if (this.state.P_PrintQuantity === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('MaterialMasterList_StickyMsg.Please_enter_Print_Quantity')}`);
            return false;
        }

        let PrintEnityObject = {
            MCode: this.state.MCode,
            MDesc: this.state.MDescription,
            SerialNo: this.state.P_SerialNo.trim(),
            BatchNo: this.state.P_BatchNo.trim(),
            MfgDate: moment(this.state.P_MfgDate).format('DD-MMM-YYYY'),
            ExpDate: this.state.P_ExpDate,
            ProjectRefNo: this.state.P_ProjectRefNo.trim(),
            LabelID: this.state.LabelTypeID,
            PrintQty: this.state.P_PrintQuantity,
            MRP: this.state.P_MRP === 0 ? "" : this.state.P_MRP,
            ipaddress: this.state.PrinterIP.toString(),
            printername: this.state.PrinterName,
            warehouseID: this.state.WarehouseID,
            printertype: this.state.PTypeID,
            port: this.state.PrintersPort
        }
        const res: any = await this.MaterialMasterListObj.PrintService(PrintEnityObject);
        if (res.data.isError || res.data.result === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('MaterialMasterList_StickyMsg.Error_while_printing')}`);
            return false;
        }
        if (this.state.PTypeID !== 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('Location_StickyMsg.Successfully_printed')}`);
        }
        else {
            var PrintCMD = res.data.result;
            window.printLables(PrintCMD);
            this.stickyText(true, 'success', 'Success', `${this.props.t('MaterialMasterList_StickyMsg.Successfully_printed')}`);

        }
        setTimeout(() => {
            // this.setState({ visible: false, PrintersDropdownData: [], LabelDropdownData: [], MCode: '', P_MfgDate: "", P_ExpDate: "", P_BatchNo: "", P_SerialNo: "", P_ProjectRefNo: "", P_MRP: 0, PrinterIP: "0", PrinterName: "", LabelType: "", LabelTypeID: 0, P_PrintQuantity: 0 })
            this.handleCancel()
            this.componentDidMount()
        }, 3000)
    }
    public render() {
        const { MaterialMasterList, TotalCount } = MaterialMasterStoreCreation;
        const { t } = this.props;
        // 
        return (
            <Spin spinning={this.state.spin_loading}>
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
                                                options={this.state.TenantDropdownData}
                                                onValueSelect={this.onSelectTenant}
                                                defaultValue={this.state.TenantName}
                                                AutocompleteOnChange={this.TenantAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.TenantName}
                                                label={t('MaterialMasterList.Tenant')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                             <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.SupplierDropdownData}
                                                onValueSelect={this.onSelectSupplier}
                                                defaultValue={this.state.SupplierName}
                                                key={this.state.SupplierName}
                                                AutocompleteOnChange={this.SupplierAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                label={t('MaterialMasterList.Supplier')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row " span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.MaterialDropdownData}
                                                onValueSelect={this.onSelectMaterial}
                                                defaultValue={this.state.MCode}
                                                key={this.state.MCode}
                                                AutocompleteOnChange={this.MaterialAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                label={t('MaterialMasterList.SKU')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row " span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.MaterialTypeDropdownData}
                                                onValueSelect={this.onSelectMaterialType}
                                                defaultValue={this.state.MTypeDesc}
                                                key={this.state.MCode}
                                                AutocompleteOnChange={this.MaterialTypeAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                label={t('MaterialMasterList.Material_Type')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row " span={6}>
                                        <div className="divFlex">
                                            <input type="text" required autoComplete="off"
                                                name="searchText"
                                                onChange={this.handleChange}
                                                value={this.state.searchText}
                                            />
                                            <label>{t('MaterialMasterList.Search_Description')}</label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={18}>
                                        <Button onClick={() => this.GetListBySearch()}>{t('MaterialMasterList.Search')} <SearchOutlined /></Button>
                                        <Button onClick={() => this.export()} style={{ padding: '5px 8px' }}>{t('MaterialMasterList.Export_Excel')}<FileExcelOutlined /></Button>
                                        <NavLink className="nav-link IsButtonRequired" exact to='./CreateItemMasterRequest'>
                                            <Button style={{ padding: '5px 8px' }}>{t('MaterialMasterList.Add_SKU')}<PlusOutlined /></Button>
                                        </NavLink>
                                    </Col>
                                </Row>
                                <Row gutter={22}>
                                    <Col className="gutter-row" span={6}>
                                        {MaterialMasterList.length > 0 ? <span className="font_weight_500">{t('MaterialMasterList.Total_Materials')} [ {TotalCount} ]</span> : null}
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={18}>
                                        {/* <Button style={{ padding: '5px 8px' }}>Import Excel<FileExcelOutlined /></Button> */}
                                        {/* <ImportExcel textDisable={this.state.textDisable} sendData={this.getExcelData} btnText={t('MaterialMasterList.Import')} /> */}
                                        {/* <ItemMasterExcelSampleTemplate text={t('MaterialMasterList.Sample_Template')} /> */}
                                    </Col>
                                </Row>
                                {MaterialMasterList.length > 0 ? 
                                <Row>
                                    <Col span={24}>
                                        <Table
                                            rowKey="R_ID"
                                            columns={this.MaterialMasterListColumns}
                                            dataSource={MaterialMasterList}
                                            pagination={false}
                                        />
                                    </Col>
                                    </Row>
                                : null}
                                {
                                    TotalCount < 25 ? "" :
                                        <Pagination
                                            total={TotalCount}
                                            defaultPageSize={this.state.PageSize}
                                            defaultCurrent={this.state.PageIndex}
                                            onChange={this.onChangePagination}
                                            pageSizeOptions={pageSizeOptions}
                                            //disabled={TotalCount < 10}
                                            showSizeChanger
                                        />
                                }
                            </Card>
                        </div>
                    </Content>
                    <Modal
                        //..........................Print Modal..................................
                        title={t('MaterialMasterList.Print_New_Labels')}
                        visible={this.state.visible}
                        onOk={this.handleok}
                        onCancel={this.handleCancel}
                        footer={[
                            <Button key="close" onClick={this.handleCancel}>
                                {t('MaterialMasterList.Cancel')}<CloseOutlined />
                            </Button>,
                            <Button key="ok" onClick={this.PrintMaterial}>
                                {t('MaterialMasterList.Print')}<PrinterOutlined />
                            </Button>
                        ]}
                    >
                        <Row gutter={24}>
                            <Col className="gutter-row" span={12}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="MCode"
                                        value={this.state.MCode}
                                        onChange={this.handleChange}
                                        disabled={true}
                                    />
                                    <label>{t('MaterialMasterList.SKU')}</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter_row " span={12}>
                                <div className="divFlex">
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="MDescription"
                                            value={this.state.MDescription}
                                            onChange={this.handleChange}
                                            disabled={true}
                                        />
                                        <label>{t('MaterialMasterList.SKU_Description')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={24}>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="P_MfgDate"
                                        autoComplete="off"
                                        max={this.state.P_ExpDate}
                                        onChange={this.handleChange}
                                        value={this.state.P_MfgDate}
                                    />
                                    <label>{t('MaterialMasterList.Mfg_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter_row " span={8}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="P_ExpDate"
                                        autoComplete="off"
                                        min={this.state.P_MfgDate}
                                        onChange={this.handleChange}
                                        value={this.state.P_ExpDate}
                                    />
                                    <label>{t('MaterialMasterList.Exp_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <div className="divFlex">
                                        <input type="text" required autoComplete="off"
                                            name="P_BatchNo"
                                            value={this.state.P_BatchNo === '' ? '' : this.state.P_BatchNo}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('MaterialMasterList.Batch_No')}</label>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={24}>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="P_SerialNo"
                                        value={this.state.P_SerialNo === '' ? '' : this.state.P_SerialNo}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('MaterialMasterList.Serial_No')}</label>
                                </div>
                            </Col>
                            <Col className="gutter_row " span={8}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="P_ProjectRefNo"
                                        value={this.state.P_ProjectRefNo === '' ? '' : this.state.P_ProjectRefNo}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('MaterialMasterList.Project_Ref_No')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="text" required autoComplete="off"
                                        name="P_MRP"
                                        value={this.state.P_MRP === 0 ? '' : this.state.P_MRP}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('MaterialMasterList.MRP')}</label>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={24}>
                            <Col className="gutter-row" span={8}>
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
                                        onValueSelect={this.onSelectLabel}
                                        defaultValue={this.state.LabelType === null ? "" : this.state.LabelType}
                                        AutocompleteOnChange={this.LBAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.LabelTypeID}
                                        label={t('MaterialMasterList.Label_Type')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="text" required
                                        name="P_PrintQuantity"
                                        autoComplete="off"
                                        onChange={this.handleChange}
                                        value={this.state.P_PrintQuantity === 0 ? '' : this.state.P_PrintQuantity}
                                    />
                                    <label>{t('MaterialMasterList.Print_Quantity')}</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                        </Row>
                    </Modal>
                </div>
            </Spin>
        )
    }
}
export default withTranslation()(MaterialMasterList)