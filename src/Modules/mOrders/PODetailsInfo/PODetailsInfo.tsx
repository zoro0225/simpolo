import React, { MouseEventHandler } from 'react';
import { Layout, Collapse, Row, Col, Button, Table, Tooltip, Modal, Checkbox, Spin } from 'antd';
import { SearchOutlined, RollbackOutlined, PlusOutlined, ArrowsAltOutlined, FileExcelOutlined, ClearOutlined, CalendarOutlined, SaveOutlined, EditOutlined, DeleteOutlined, CloseOutlined, FilePdfOutlined } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import { PODetailsStoreCreation } from './PODetailsStore.store';
import { PODetailsService } from './PODetailsServices.serivece'
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { Fragment } from 'react';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import ImportExcel from '../../../common/ImportExcel/ImportExcel';
import XLSX from 'xlsx-color';
import { DateFormatStoreCreation } from './../../../common/Stores/DateFormatStore.store'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { ItemMasterRequestStoreCreation } from './../../mMaterialManagement/ItemMasterRequest/ItemMasterRequestStore.store';
import { Excel, pageSizeOptions } from './../../../Auth/Api/Env';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import {
    IKeyValueData,
    IPODetails,
    CancelPOEntityObject
} from './PODetailsUtils';
import { withTranslation } from 'react-i18next';
import autoTable from 'jspdf-autotable';
import jsPDF from 'jspdf';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

const { Panel } = Collapse;
const { Content } = Layout;

@observer
class PODetailsInfo extends React.Component<any, IPODetails> {
    data1: any = [];
    Service: Service;
    PODetailsSerivesObj: PODetailsService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    PO_Material_Details_Columns: any = [];
    Supplier_Invoice_Details_ByPOId: any = [];
    SupplierInvoiceMaterialListByPOIdEntityObject: any = [];
    LoadUoMWithQtyEntityObject: any = [];
    LoadKitIDEntityObject: any = [];
    SaveUpadteInwardHeaderDataEntityObject: any = [];
    SaveUpdateMaterialDetailsEntityObject: any = [];
    PopUpSaveUpdateSupplierInvoiceDetailsEntityObject: any = [];
    CountriesEntityObject: any = [];
    TenantDataEntityObject: any = [];
    PartNumberEntityObject: any = [];
    SearchMaterialEntityObject: any = [];
    Supplier_Inv_Details_Columns: any = [];
    SupplierInvoiceDetailsEntityObject: any = [];
    GetInvoiceBySIDEntityObject: any = [];
    POHeaderDetailsEntityObject: any = [];
    DeleteSupplierInvoiceEntityObject: any = [];
    DeleteSupplierInvoiceEntityObject_SID: any = [];
    SaveUpdateSupplierInvoiceDetailsEntityObject: any = [];
    LoadCheckboxDataEntityObject: any = [];
    ExcelDownloadEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    handleOkMD: () => void;
    handleCancelMD: MouseEventHandler<HTMLElement> | undefined;
    handleOkSID: () => void;
    handleCancelSID: MouseEventHandler<HTMLElement> | undefined;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.PODetailsSerivesObj = new PODetailsService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            selectedKey: 0,
            loading: false,
            visible: false,
            spin_loading: false,
            excelData: [],
            POHeaderID: 0,
            PONumber: '',
            PODate: '',
            POStatusID: 0,
            StatusName: '',
            POTypeID: 0,
            POType: '',
            SupplierID: 0,
            SupplierName: '',
            RequestedBy: 0,
            CurrencyID: 0,
            Currency: '',
            CreatedBy: 1,
            TenantID: this.props.match.params.tid,
            TenantName: '',
            IsActive: 0,
            CompanyName: '',
            IsReceived: 0,
            TotalValue: 0,
            Instructions: '',
            Remarks: '',
            MaterialMasterID: 0,
            MCode: '',
            Material: '',
            LineNumber: 0,
            MMID: 0,
            DateRequested: '',
            DateDue: '',
            SM_MaterialMasterID: 0,
            SM_MCode: '',
            CountryMasterID: 0,
            CountryName: '',
            CreatedOn: '',
            //////////////////////Pannel 2
            MD_POHeaderID: 0,
            MD_LineNumber: 0,
            MD_visible: false,
            MD_loading: false,
            MD_MCode: '',
            MD_BUoM: '',
            MD_BUoMQty: 0,
            MD_BUoM1: '',
            MD_KitPlannerID: 0,
            MD_KitQty: 0,
            MD_POQuantity: 0,
            MD_InvoiceIDs: '',
            MD_PODetailsID: 0,
            MD_MaterialMasterID: 0,
            MD_BUoMID: 0,
            MD_BatchNo_Static: 0,
            MD_ExpDate_Static: '',
            MD_IsKitParent: '',
            MD_KitCode: '',
            MD_MaterialMaster_PUoMID: 0,
            MD_MfgDate_Static: '',
            MD_PUoM: '',
            MD_PUoMID: 0,
            MD_PUoMQtY: 0,
            MD_ParameterName: '',
            MD_ProjectRefNo_Static: '',
            MD_RequirementNumber: 0,
            MD_SerialNo_Static: '',
            MD_Value: '',
            MD_oempartno: 0,
            MD_StoreParameterIDS: '',
            MD_StoreParameterValues: '',
            MD_PODetailsIDs: '',
            MD_PODetailsIDs_A: [],
            DeleteMessage: '',
            DeleteMessageTitle: '',
            ///////////////////////    Pop up of pannel 2
            MSID_visible: true,
            MSID_InvoiceNumber: '',
            MSID_InvUoMQty: '',
            MSID_InvoiceQuantity: 0,
            MSID_InvDiscountInPercentage: 0,
            MSID_PODetailsID: 0,
            MSID_UnitPrice: 0,
            MSID_Tax: 0,
            MSID_HUSize: 0,
            MSID_StoreRefNo: '',
            MSID_MfgDate: '',
            MSID_ExpDate: '',
            MSID_BatchNo: '',
            MSID_MRP: 0,
            MSID_ProjectRefNo: "",
            MSID_SerialNo: '',
            MSID_InboundID: 0,
            MSID_InvCountryofOrigin: '',
            MSID_InvCountryofOriginID: 0,
            MSID_IsInInbound: 0,
            MSID_MaterialMaster_InvUoMID: 0,
            MSID_POType: '',
            MSID_SupplierInvoiceDetailsID: 0,
            MSID_SupplierInvoiceID: 0,
            SupplierInvoiceDetailsIDs_SID: [],
            SIDids_SID: '',
            LineNumber_P2: 0,
            SupplierInvoiceID_P2: 0,
            SIDMaterialDetailsDeleteConfirmationShow: false,
            MSID_SupplierLot:"",
            //////////////////pannel 3
            SID_visible: false,
            SID_loading: false,
            SID_InvoiceNumber: '',
            SID_InvoiceValue: 0,
            SID_InvoiceDate: '',
            SID_Code: '',
            SID_InvCountryofOrigin: '',
            SID_NoofPackages: 0,
            SID_GrossWeight: 0,
            SID_NetWeight: 0,
            SID_SupplierInvoiceID: 0,
            SID_CurrencyID: 0,
            SID_InvCountryofOriginID: 0,
            SID_IsInInbound: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            SODetailsIDs_P3: [],
            SOIds_P3: '',
            SIDetailsDeleteConfirmationShow: false,

            MfgDateIsTrue: false,
            ExpDateIsTrue: false,
            SerialNoIsTrue: false,
            BatchNoIsTrue: false,
            MRPIsTrue: false,
            ProjectRefNoIsTrue: false,

            ExcelClear: false,


            OrderTypeDropDown: [],
            TenantDropDown: [],
            SupplierDropDown: [],
            CurrencyDropDown: [],
            PartNoDropDown: [],
            MaterialDropDown: [],
            POUoMQtyDropDown: [],
            KitDropDown: [],
            SID_CountryDropDown: [],
            SID_CurrencyDropDown: [],
            InvoiceDropDown: [],
            InvUoMQtyDropDown: [],
            Pdfdata: []
        }

        //////////////// pannel 2 table

        this.PO_Material_Details_Columns = [
            { key: '1', title: `${this.props.t('PODetailsInfo.Line_No')}`, dataIndex: 'MD_LineNumber', render: (text: any, record: any, index: any) => (index + 1) },
            { key: '2', title: `${this.props.t('PODetailsInfo.SKU')}`, dataIndex: 'MD_MCode' },
            { key: '8', title: `Grade`, dataIndex: 'MD_Grade' },
            { key: '3', title: `${this.props.t('PODetailsInfo.UoM_QTY')}`, dataIndex: 'MD_BUoM1', align: 'center' },
            { key: '4', title: `${this.props.t('PODetailsInfo.Kit_ID')}`, dataIndex: 'MD_KitCode' },
            { key: '5', title: `${this.props.t('PODetailsInfo.Kit_Qty')}`, dataIndex: 'MD_KitQty', align: 'right' },
            { key: '6', title: `${this.props.t('PODetailsInfo.Quantity')}`, dataIndex: 'MD_POQuantity', align: 'right' },
            {
                title: `${this.props.t('PODetailsInfo.Invoice')}`,
                dataIndex: 'MD_InvoiceIDs',
                key: '7',
                render: (text: any, record: any, index: any) =>
                    text === 'Add Invoice' && record.MD_IsKitParent === 0 ? <></> :
                        <span onClick={(event) => this.showModal(record)} style={{ color: 'blue', cursor: 'pointer' }}>
                            {text} <ArrowsAltOutlined />
                        </span>,
            },
            // {
            //     title: `${this.props.t('PODetailsInfo.Edit')}`,
            //     dataIndex: 'MD_InvoiceIDs',
            //     key: '8',
            //     render: (text: string, record: any, index: any) =>
            //         <>
            //             {text === 'Add Invoice' && record.MD_IsKitParent !== 0 ?
            //                 <span>
            //                     <Tooltip placement="left" title={this.props.t('PODetailsInfo.Edit')} >
            //                         <EditOutlined onClick={() => this.showAddMaterialModal(record)} />
            //                     </Tooltip>
            //                 </span>
            //                 : null
            //             }
            //         </>
            // },
            // {
            //     title: <DeleteOutlined onClick={() => this.DeletePOMaterialDetailsConfirmation()} />,
            //     dataIndex: 'MD_InvoiceIDs',
            //     textAlign: 'center',
            //     align: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <>
            //             {text === 'Add Invoice' && record.MD_IsKitParent !== 0 ?
            //                 <span >
            //                     <Checkbox onChange={(event) => this.CheckPODeleteMaterialDetails(event, record)}></Checkbox>
            //                 </span>
            //                 : null
            //             }
            //         </>
            // },

        ];

        //////////////// pop up table of pannel 2
        this.Supplier_Invoice_Details_ByPOId = [
            { key: "1", title: `${this.props.t('PODetailsInfo.Invoice_NO')}`, dataIndex: 'InvoiceNumber' },
            { key: "2", title: `${this.props.t('PODetailsInfo.Inv_UoM_Qty')}`, dataIndex: 'InvUoMQty', align: 'center' },
            { key: "3", title: `${this.props.t('PODetailsInfo.Invoice_Qty')}`, dataIndex: 'InvoiceQuantity', align: 'right' },
            { key: "4", title: `${this.props.t('PODetailsInfo.Discount_In_Percentage')}`, dataIndex: 'InvDiscountInPercentage', align: 'right' },
            { key: "5", title: `${this.props.t('PODetailsInfo.Unit_Price')}`, dataIndex: 'UnitPrice', align: 'right' },
            { key: "6", title: `${this.props.t('PODetailsInfo.Tax')}`, dataIndex: 'Tax' },
            {
                key: "7", title: `${this.props.t('PODetailsInfo.Store_Ref_No')}`, dataIndex: 'StoreRefNo',
                render: (text: any, record: any, index: any) =>
                    <span >
                        <Link to={`${`/Inbound/InboundDetails`}/${record.InboundID}`}>
                            <span> {text}</span>
                        </Link>
                    </span>
            },
            { key: "8", title: `${this.props.t('PODetailsInfo.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { key: "9", title: `${this.props.t('PODetailsInfo.Exp_Date')}`, dataIndex: 'ExpDate' },
            { key: "10", title: `${this.props.t('PODetailsInfo.Batch_No')}`, dataIndex: 'BatchNo' },
            {
                key: "11", title: `${this.props.t('PODetailsInfo.MRP')}`, dataIndex: 'MRP', align: 'right',
                render: (text: any, record: any, index: any) =>
                    <span>{text === '0' || text === 0 || text === null || text === undefined ? "" : text}</span>
            },
            { key: "12", title: `${this.props.t('PODetailsInfo.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { key: "13", title: `${this.props.t('PODetailsInfo.Serial_No')}`, dataIndex: 'SerialNo' },
            // { key: "13", title: "SupplierLot", dataIndex: 'SupplierLot', align: 'right' },
            // {
            //     title: <DeleteOutlined onClick={() => this.DeleteSIDMaterialDetails_SIDConfirmation()} />,
            //     dataIndex: '',
            //     textAlign: 'center',
            //     align: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             {
            //                 record.StoreRefNo ? "" : <Checkbox onChange={(event) => this.CheckSIDDeleteMaterialDetails_SID(event, record)}></Checkbox>
            //             }
            //         </span>
            // },
            // {
            //     title: `${this.props.t('PODetailsInfo.Edit')}`,
            //     dataIndex: '',
            //     key: 'x',
            //     render: (text: any, record: any, index: any) =>
            //         <span onClick={(event) => this.Edit_MD_SupplierDetails_Popup(record)}>
            //             {
            //                 record.StoreRefNo ? "" :
            //                     <Tooltip placement="left" title={this.props.t('PODetailsInfo.Edit')}>
            //                         <EditOutlined />
            //                     </Tooltip>
            //             }
            //         </span>
            // },
        ]
        ///////////////////pannel 3 table
        this.Supplier_Inv_Details_Columns = [
            { key: '1', title: `${this.props.t('PODetailsInfo.Invoice_NO')}`, dataIndex: 'SID_InvoiceNumber' },
            { key: '2', title: `${this.props.t('PODetailsInfo.Invoice_Date')}`, dataIndex: 'SID_InvoiceDate' },
            { key: '3', title: `${this.props.t('PODetailsInfo.Invoice_Value')}`, dataIndex: 'SID_InvoiceValue', align: 'right' },
            { key: '4', title: `${this.props.t('PODetailsInfo.Currency')}`, dataIndex: 'SID_Code' },
            { key: '5', title: `${this.props.t('PODetailsInfo.Country_of_Origin')}`, dataIndex: 'SID_InvCountryofOrigin' },
            { key: '6', title: `${this.props.t('PODetailsInfo.No_Of_Packages')}`, dataIndex: 'SID_NoofPackages', align: 'right' },
            { key: '7', title: `${this.props.t('PODetailsInfo.Gross_Weight_kg')}`, dataIndex: 'SID_GrossWeight', align: 'right' },
            { key: '8', title: `${this.props.t('PODetailsInfo.Net_Weight_kg')}`, dataIndex: 'SID_NetWeight', align: 'right' },
            // {
            //     title: `${this.props.t('PODetailsInfo.Edit')}`,
            //     dataIndex: '',
            //     key: '9',
            //     render: (text: any, record: any, index: any) =>
            //         <span>
            //             {
            //                 record.Tcount === 0 ?
            //                     <Tooltip placement="left" title={this.props.t('PODetailsInfo.Edit')} >
            //                         <EditOutlined onClick={() => this.showAddInvoiceModal(record)} />
            //                     </Tooltip>
            //                     : ""
            //             }
            //         </span>,
            // },
            // {
            //     title: <DeleteOutlined onClick={() => this.DeleteSupplierInvoiceDetailsConfirmation()} />,
            //     dataIndex: '',
            //     textAlign: 'center',
            //     align: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span >
            //             {
            //                 record.Tcount === 0 ?
            //                     <Checkbox onChange={(event) => this.CheckDeleteSupplierInvoiceDetails(event, record)}></Checkbox>
            //                     : ""
            //             }
            //         </span>
            // },
        ];

        ////////////
        this.handleOkMD = () => {
            this.setState({
                MD_MaterialMasterID: 0,
                MD_MaterialMaster_PUoMID: 0,
                MD_POQuantity: 0,
                MD_MCode: '',
                MD_BUoM1: '',
                MD_KitPlannerID: 0,
                MD_KitCode: '',
                MD_KitQty: 0,
                sticky_show: false
            });
        };
        this.handleCancelMD = () => {
            this.setState({
                MD_MCode: '',
                MD_BUoM1: '',
                MD_MaterialMaster_PUoMID: 0,
                MD_KitPlannerID: 0,
                MD_KitCode: '',
                MD_KitQty: 0,
                MD_POQuantity: 0,
                MD_visible: false,

                sticky_show: false
            });
        };
        //////////////
        this.handleOk = () => {
            this.setState({
                SID_Code: "",
                SID_CurrencyID: 0,
                SID_GrossWeight: 0,
                SID_InvCountryofOrigin: "",
                SID_InvCountryofOriginID: 0,
                SID_InvoiceDate: "",
                SID_InvoiceNumber: "",
                SID_InvoiceValue: 0,
                SID_IsInInbound: 1,
                SID_NetWeight: 0,
                SID_NoofPackages: 0,
                SID_SupplierInvoiceID: 20,
                loading: false,
                visible: false,
                MSID_visible: false
            });
        };
        this.handleCancel = () => {
            this.setState({
                SID_InvoiceNumber: '',
                SID_InvoiceDate: '',
                SID_InvoiceValue: 0,
                SID_Code: '',
                SID_InvCountryofOrigin: '',
                SID_NoofPackages: 0,
                SID_GrossWeight: 0,
                SID_NetWeight: 0,
                visible: false,
                sticky_show: false,
                MSID_visible: false,
                MSID_SupplierLot:""
            });
        };
        ///////////
        this.handleOkSID = () => {
            this.setState({
                SID_loading: false,
                sticky_show: false,
                SID_Code: "",
                SID_CurrencyID: 0,
                SID_GrossWeight: 0,
                SID_InvCountryofOrigin: "",
                SID_InvCountryofOriginID: 0,
                SID_InvoiceDate: "",
                SID_InvoiceNumber: "",
                SID_InvoiceValue: 0,
                SID_IsInInbound: 0,
                SID_NetWeight: 0,
                SID_NoofPackages: 0,
                SID_SupplierInvoiceID: 0,
                visible: false
            });
        };
        this.handleCancelSID = () => {
            this.setState({ SID_visible: false, SID_CurrencyID: 0, SID_InvCountryofOriginID: 0, sticky_show: false });
        };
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
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            OrderTypeDropDown: [],
            TenantDropDown: [],
            SupplierDropDown: [],
            CurrencyDropDown: [],
            PartNoDropDown: [],
            MaterialDropDown: [],
            POUoMQtyDropDown: [],
            KitDropDown: [],
            SID_CountryDropDown: [],
            SID_CurrencyDropDown: [],
            InvoiceDropDown: [],
            InvUoMQtyDropDown: [],
        })
    }

    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    showAddMaterialModal = async (record: any) => {
        if (record.MD_PODetailsID) {
            this.setState({
                ...record,
                MD_visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                MD_MCode: '',
                MD_BUoM1: '',
                MD_KitPlannerID: 0,
                MD_KitCode: '',
                MD_MaterialMaster_PUoMID: 0,
                MD_KitQty: 0,
                MD_POQuantity: 0,
                MD_visible: true,
                sticky_show: false,
                MD_PODetailsID: 0
            })
        }
    };

    // Panel 2 Add & update material details Pop Up
    SaveUpdateMaterialDetails = async () => {
        if (this.state.MD_MaterialMasterID === 0 || this.state.MD_MaterialMasterID === undefined || this.state.MD_MaterialMasterID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_SKU'));
            setTimeout(() => {
                window.location.reload();
            }, 2000)
            return false;
        }
        if (this.state.MD_MaterialMaster_PUoMID === 0 || this.state.MD_MaterialMaster_PUoMID === undefined || this.state.MD_MaterialMaster_PUoMID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_PO_UoM_Qty'));
            setTimeout(() => {
                window.location.reload();
            }, 2000)
            return false;
        }
        if (this.state.MD_POQuantity === 0 || this.state.MD_POQuantity === undefined || this.state.MD_POQuantity === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_PO_quantity'));
            setTimeout(() => {
                window.location.reload();
            }, 2000)
            return false;
        }
        if (this.state.MD_POQuantity <= 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_valid_quantity'));
            setTimeout(() => {
                window.location.reload();
            }, 2000)
            return false;
        }
        this.SaveUpdateMaterialDetailsEntityObject = {
            "poDetailsID": this.state.MD_PODetailsID, //
            "poHeaderID": this.state.POHeaderID,
            "lineNumber": this.state.MD_LineNumber,
            "requirementNumber": this.state.MD_RequirementNumber === null ? '' : this.state.MD_RequirementNumber.toString(),
            "materialMasterID": this.state.MD_MaterialMasterID,
            "kitPlannerID": '',
            "materialMaster_PUoMID": this.state.MD_MaterialMaster_PUoMID,
            "poQuantity": this.state.MD_POQuantity,
            "userID": this.UserInfo.UserID,
            "storeParameterIDS": this.state.MD_StoreParameterIDS,
            "storeParameterValues": this.state.MD_StoreParameterValues,
            "mfgDate": this.state.MD_MfgDate_Static === "" ? '' : this.state.MD_MfgDate_Static,
            "expDate": this.state.MD_ExpDate_Static === "" ? '' : this.state.MD_ExpDate_Static,
            "serialNo": this.state.MD_SerialNo_Static === "" ? '' : this.state.MD_SerialNo_Static,
            "batchNo": this.state.MD_BatchNo_Static === 0 ? '' : this.state.MD_BatchNo_Static,
            "projectRefNo": this.state.MD_ProjectRefNo_Static,
            "updatedOn": "",
        }
        const res: any = await this.PODetailsSerivesObj.SaveUpdateMaterialDetailsService(this.SaveUpdateMaterialDetailsEntityObject);
        if (res.status === 200) {
            this.setState({ MD_visible: false, sticky_show: false });
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 2) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Invalid_PO_HederId'));
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Saved_Successfully'));
                setTimeout(() => {
                    this.componentDidMount();
                }, 2000)
            }
            if (ID === 3) {
                this.stickyText(true, "success", "Success", this.props.t('PODetailsInfo_StickyMsg.Update_Successfull'));
                setTimeout(() => {
                    this.componentDidMount();;
                }, 2000)
            }
        }
    }

    Edit_MD_SupplierDetails_Popup = (record: any) => {
        let MfgDate = DateFormatStoreCreation.DateStringToNum(record.MfgDate);
        let ExpDate = DateFormatStoreCreation.DateStringToNum(record.ExpDate);
        this.setState({
            MSID_visible: false,
            MSID_InvoiceNumber: record.InvoiceNumber,
            MSID_InvUoMQty: record.InvUoMQty,
            MSID_InvoiceQuantity: record.InvoiceQuantity,
            MSID_InvDiscountInPercentage: record.InvDiscountInPercentage,
            MSID_UnitPrice: record.UnitPrice,
            MSID_Tax: record.Tax,
            MSID_HUSize: record.HUSize,
            MSID_StoreRefNo: record.StoreRefNo,
            MSID_MfgDate: MfgDate,
            MSID_ExpDate: ExpDate,
            MSID_BatchNo: record.BatchNo,
            MSID_MRP: Number(record.MRP),
            MSID_ProjectRefNo: record.ProjectRefNo,
            MSID_SerialNo: record.SerialNo,
            MSID_InboundID: record.InboundID,
            MSID_InvCountryofOrigin: record.InvCountryofOrigin,
            MSID_InvCountryofOriginID: record.InvCountryofOriginID,
            MSID_IsInInbound: record.IsInInbound,
            MSID_MaterialMaster_InvUoMID: record.MaterialMaster_InvUoMID,
            MSID_POType: record.InvUoMQty,
            MSID_PODetailsID: record.PODetailsID,
            MSID_SupplierInvoiceDetailsID: record.SupplierInvoiceDetailsID,
            MSID_SupplierInvoiceID: record.SupplierInvoiceID,
            sticky_show: false
        })
    }

    SID_SaveUpdateInvoice = async () => {
        if (this.state.SID_InvoiceNumber === null || this.state.SID_InvoiceNumber === undefined || this.state.SID_InvoiceNumber === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Invoice_Number'));
            return false;
        }
        if (this.state.SID_InvoiceDate === null || this.state.SID_InvoiceDate === undefined || this.state.SID_InvoiceDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Invoice_Date'));
            return false;
        }
        this.SaveUpdateSupplierInvoiceDetailsEntityObject = {

            "supplierInvoiceID": this.state.SID_SupplierInvoiceID,
            "poHeaderID": Number(this.props.match.params.poid),
            "invoiceNumber": this.state.SID_InvoiceNumber?.trim(),
            "invoiceDate": this.state.SID_InvoiceDate,
            "currencyID": this.state.SID_CurrencyID === null ? 0 : this.state.SID_CurrencyID,
            "invoiceValue": this.state.SID_InvoiceValue === null ? 0 : Number(this.state.SID_InvoiceValue),
            "netWeight": this.state.SID_NetWeight === null ? 0 : Number(this.state.SID_NetWeight),
            "grossWeight": this.state.SID_GrossWeight === null ? 0 : Number(this.state.SID_GrossWeight),
            "noofPackages": this.state.SID_NoofPackages === null ? 0 : Number(this.state.SID_NoofPackages),
            "invCountryofOriginID": this.state.SID_InvCountryofOriginID === null ? 0 : this.state.SID_InvCountryofOriginID,
            "userID": this.UserInfo.UserID
        }
        const res: any = await this.PODetailsSerivesObj.SaveUpdateSupplierInvoiceDetailsService(this.SaveUpdateSupplierInvoiceDetailsEntityObject);
        if (res.status === 200) {
            this.setState({ SID_visible: false, visible: false, sticky_show: false });
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Supplier_Invoice_Details_Created_Successfully'))
                this.setState({ SID_CurrencyID: 0, SID_InvCountryofOriginID: 0 })
            }
            // else if (ID === 2) {
            //     this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Supplier_Invoice_Details_Updated_Successfully'))
            // }
            // else if (ID === 3) {
            //     this.stickyText(true, 'error', 'Error', this.props.t('PODetailsInfo_StickyMsg.Cannot_insert_same_Invoice_No'))
            // }
            setTimeout(() => {
                this.componentDidMount();
            }, 2000)

        }
    }
    showModal = async (record: any) => {

        this.SupplierInvoiceMaterialListByPOIdEntityObject = {
            "poDetailsID": record.MD_PODetailsID
        }
        var res: any = await PODetailsStoreCreation.getSupplierInvoiceMaterialListByPOIdStore(this.SupplierInvoiceMaterialListByPOIdEntityObject);
        //const res: any = await this.PODetailsSerivesObj.getSupplierInvoiceMaterialListByPOIdService(this.SupplierInvoiceMaterialListByPOIdEntityObject);

        if (record) {
            this.setState({
                Material: record.MD_MCode,
                LineNumber: record.MD_LineNumber,
                MMID: record.MD_MaterialMasterID,
                visible: true,
                MD_KitPlannerID: record.MD_KitPlannerID,
                LineNumber_P2: record.MD_LineNumber,
                MD_PODetailsID: record.MD_PODetailsID,
                sticky_show: false,
                MSID_visible: true

            })
        }
        this.LoadCheckboxDataEntityObject = {
            "materialMasterID": record.MD_MaterialMasterID
        }
        const ChechBoxDataValuetemp: any = await ItemMasterRequestStoreCreation.LoadBasicMaterialCheckBoxDataStore(this.LoadCheckboxDataEntityObject);
        var MfgDateIsTrue = false;
        var ExpDateIsTrue = false;
        var SerialNoIsTrue = false;
        var BatchNoIsTrue = false;
        var MRPIsTrue = false;
        var ProjectRefNoIsTrue = false;
        const length = ChechBoxDataValuetemp.length
        for (let i = 0; i < length; i++) {
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "MfgDate") {
                MfgDateIsTrue = true;
            }
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "ExpDate") {
                ExpDateIsTrue = true;
            }
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "SerialNo") {
                SerialNoIsTrue = true;
            }
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "BatchNo") {
                BatchNoIsTrue = true;
            }
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "MRP") {
                MRPIsTrue = true;
            }
            if (ChechBoxDataValuetemp[i]?.IsRequired && ChechBoxDataValuetemp[i]?.ParameterName === "ProjectRefNo") {
                ProjectRefNoIsTrue = true;
            }
        }
        this.setState({
            MfgDateIsTrue: MfgDateIsTrue,
            ExpDateIsTrue: ExpDateIsTrue,
            SerialNoIsTrue: SerialNoIsTrue,
            BatchNoIsTrue: BatchNoIsTrue,
            MRPIsTrue: MRPIsTrue,
            ProjectRefNoIsTrue: ProjectRefNoIsTrue
        });

    };
    // panel 2 -- invoice pop up trkkk
    async PopUpSaveUpdateSupplierInvoiceDetails() {
        if (this.state.MSID_SupplierInvoiceID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Invoice_No'));
            return false;
        }
        if (this.state.MSID_MaterialMaster_InvUoMID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Inv_UoM_Qty'));
            return false;
        }
        var Qty = Number(this.state.MSID_InvoiceQuantity)
        if (Qty === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Invoice_quantity'));
            return false;
        }
        if (Qty <= 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Invoice_quantity'));
            return false;
        }
        var discount = Number(this.state.MSID_InvDiscountInPercentage)
        if (discount < 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Discount_should_be_greater_than_0'));
            return false;
        }
        if (this.state.MfgDateIsTrue === true) {
            if (this.state.MSID_MfgDate === null || this.state.MSID_MfgDate === undefined || this.state.MSID_MfgDate === "") {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Mfg_Dt'));
                return false;
            }
        }
        if (this.state.ExpDateIsTrue === true) {
            if (this.state.MSID_ExpDate === null || this.state.MSID_ExpDate === undefined || this.state.MSID_ExpDate === "") {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Exp_Dt'));
                return false;
            }
        }
        if (this.state.BatchNoIsTrue === true) {
            if (this.state.MSID_BatchNo === null || this.state.MSID_BatchNo === undefined || this.state.MSID_BatchNo === "") {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Batch_No'));
                return false;
            }
        }
        if (this.state.MRPIsTrue === true) {
            if (this.state.MSID_MRP === null || this.state.MSID_MRP === undefined || this.state.MSID_MRP === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Pleas_enter_MRP'));
                return false;
            }
            var MRP = Number(this.state.MSID_MRP);
            if (MRP <= 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.MRP_should_be_greater_than_0'));
                return false;
            }
        }
        else {
            if (this.state.MSID_MRP < 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.MRP_should_be_greater_than_0'));
                return false;
            }
        }
        if (this.state.ProjectRefNoIsTrue === true) {
            if (this.state.MSID_ProjectRefNo === null || this.state.MSID_ProjectRefNo === undefined || this.state.MSID_ProjectRefNo === "") {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Proj_Ref_No'));
                return false;
            }
        }
        if (this.state.SerialNoIsTrue === true) {
            if (this.state.MSID_SerialNo === null || this.state.MSID_SerialNo === undefined || this.state.MSID_SerialNo === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Serial_No'));
                return false;
            }
        }
        if (this.state.MSID_SerialNo.length) {
            if (Qty !== 1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Cannot_Enter_more_than_1_quantity_as_Serial_Exists'));
                return false;
            }
        }
        if (this.state.MSID_MfgDate !== "" && this.state.MSID_ExpDate !== "") {
            const MfgDate = new Date(this.state.MSID_MfgDate);
            const ExpDate = new Date(this.state.MSID_ExpDate);
            if (MfgDate > ExpDate) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_valid_Mfg_date_and_Exp_date'));
                return false;
            }
        }
        var HuSize = Number(this.state.MSID_HUSize);

        this.PopUpSaveUpdateSupplierInvoiceDetailsEntityObject = {
            "supplierInvoiceDetailsID": this.state.MSID_SupplierInvoiceDetailsID,  //
            "supplierInvoiceID": this.state.MSID_SupplierInvoiceID,
            "invoiceQuantity": Qty,
            "invDiscountInPercentage": this.state.MSID_InvDiscountInPercentage === null || this.state.MSID_InvDiscountInPercentage === 0 ? '' : this.state.MSID_InvDiscountInPercentage.toString(),
            "unitPrice": this.state.MSID_UnitPrice === null || this.state.MSID_UnitPrice === 0 ? '' : this.state.MSID_UnitPrice.toString(),
            "tax": this.state.MSID_Tax === null || this.state.MSID_Tax === 0 ? '' : this.state.MSID_Tax.toString(),
            // "HUSize": HuSize === null ? 0 : HuSize,
            "materialMaster_InvUoMID": this.state.MSID_MaterialMaster_InvUoMID,
            "poHeaderID": Number(this.props.match.params.poid),
            "poDetailsID": this.state.MD_PODetailsID,
            "kitPlannerID": this.state.MD_KitPlannerID === null || this.state.MD_KitPlannerID === 0 ? '' : this.state.MD_KitPlannerID.toString(),/////////////////////////
            "mfgDate": this.state.MSID_MfgDate === null ? "" : this.state.MSID_MfgDate,
            "expDate": this.state.MSID_ExpDate === null ? "" : this.state.MSID_ExpDate,
            "batchNo": this.state.MSID_BatchNo === null ? "" : this.state.MSID_BatchNo.trim(),
            "projectRefNo": (this.state.MSID_ProjectRefNo === null) ? "" : this.state.MSID_ProjectRefNo.trim(),
            "serialNo": (this.state.MSID_SerialNo === null || this.state.MSID_SerialNo === '') ? "" : this.state.MSID_SerialNo.trim(),
            "userID": this.UserInfo.UserID,
            "lineNumber": this.state.LineNumber_P2,
            "mrp": (this.state.MSID_MRP === 0 || this.state.MSID_MRP === null) ? 0 : Number(this.state.MSID_MRP),
            "SupplierLot":this.state.MSID_SupplierLot
        }
        const res: any = await this.PODetailsSerivesObj.SaveUpdateMaterialDetailsSupplierInvoiceService(this.PopUpSaveUpdateSupplierInvoiceDetailsEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData);
            if (ID === 1) {
                this.stickyText(true, 'warning', 'Warning', 'Invoice number is received, cannot edit')
                this.closePopup();
            }
            else if (ID === 2) {
                this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Supplier_Invoice_Details_Updated_Successfully'))
                this.closePopup();
            }
            else if (ID === 3) {
                this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Successfully_Updated_but_total_Invoice_Quantity_is_greater_than_PO_Quantity'))
                this.closePopup();
            }
            else {
                this.stickyText(true, 'warning', 'Warning', 'Error while updating')
                this.closePopup();
            }
        }
    }
    closePopup = () => {
        setTimeout(() => {
            this.setState({ SID_visible: false, visible: false, sticky_show: false });
            this.componentDidMount();
        }, 2000)
    }

    showAddInvoiceModal = async (record: any) => {
        if (record) {
            this.setState({
                ...record,
                SID_visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                SID_InvoiceNumber: '',
                SID_InvoiceDate: '',
                SID_InvoiceValue: 0,
                SID_Code: '',
                SID_SupplierInvoiceID: 0,
                SID_InvCountryofOrigin: '',
                SID_NoofPackages: 0,
                SID_GrossWeight: 0,
                SID_NetWeight: 0,
                SID_visible: true,
                sticky_show: false
            })
        }
    }
    ////////////
    OrderTypeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ POTypeID: 0 });
        }
        this.ClearDropdownData();
        let OrderTypeEntityObject: any = {
            prefix: prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetOrderTypeService(OrderTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POTypeID, value: getData[i].POType })
            }
            this.setState({ OrderTypeDropDown: tempData });
        }
    }
    onSelectOrderType = (data: IKeyValueData[]) => {
        this.setState({ POTypeID: data[0].key, POType: data[0].value })
        this.ClearDropdownData();
    }
    ////////////
    TenantDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', SupplierID: 0, SupplierName: '' });
        }
        this.ClearDropdownData();
        let TenantDataEntityObject: any = {
            prefix: prefix,
            accountID: this.UserInfo.AccountID,
            tenantID: this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTenantDropdown_Account_TenantService(TenantDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
            this.setState({ TenantDropDown: tempData });
        }
    }
    onSelectTenantData = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }


    //////////////////////////////////////// START --  ADD MATERIAL POPUP AUTOCOMPLETS   ///////////////////////////////////////////

    SearchMaterialAutoComplete_MD = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_MaterialMasterID: 0, MD_MCode: "", MD_MaterialMaster_PUoMID: 0, MD_BUoM1: "" });
        }
        this.ClearDropdownData();
        this.SearchMaterialEntityObject = {
            "prefix": prefix,
            "suppleirID": this.state.SupplierID,
            "tenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getSearchMaterialService(this.SearchMaterialEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.No_Data_Found'));
                this.setState({ MaterialDropDown: [] });
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
                this.setState({ MaterialDropDown: tempData, sticky_show: false });
            }

        }
    }
    onSelectSearchMaterial_MD = (data: IKeyValueData[]) => {
        this.setState({ MD_MaterialMasterID: data[0].key, MD_MCode: data[0].value })
        this.ClearDropdownData();
    }

    LoadUoMWithQtyAutoComplete_MD = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_MaterialMaster_PUoMID: 0, MD_BUoM1: '' });
        }
        this.ClearDropdownData();
        if (this.state.MD_MaterialMasterID === null || this.state.MD_MaterialMasterID === undefined || this.state.MD_MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_SKU'));
            return false;
        }
        this.LoadUoMWithQtyEntityObject = {
            "materialID": this.state.MD_MaterialMasterID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetUoMQtyDropdownService(this.LoadUoMWithQtyEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.No_Data_Found'));
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMaster_UoMID, value: getData[i].UOM + ' / ' + getData[i].UoMQty })
                }
            }
        }
        this.setState({ POUoMQtyDropDown: tempData });
    }
    //trkkk
    onSelectLoadUoMWithQty_MD = (data: IKeyValueData[]) => {
        this.setState({ MD_MaterialMaster_PUoMID: data[0].key, MD_BUoM1: data[0].value })
        this.ClearDropdownData();
    }
    ///////////////// 
    GetKitIDAutoComplete_MD = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MD_KitPlannerID: 0, MD_KitCode: '' });
        }
        this.ClearDropdownData();
        if (this.state.MD_MaterialMasterID === null || this.state.MD_MaterialMasterID === undefined || this.state.MD_MaterialMasterID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_SKU'));
            return false;
        }
        this.LoadKitIDEntityObject = {
            "MaterialID": this.state.MD_MaterialMasterID,
            "TenantID": this.props.match.params.tid
        }
        // const res: any = await this.OrderAutoCompleteServiceobj.getKitIDService(this.LoadKitIDEntityObject);
        // var getData = JSON.parse(res.data.entityObject.result);
        // if (getData.length === 0) {
        //     this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.No_Kits_are_configured_to_this_SKU'));
        //     return false;
        // }
        // var tempData = [];
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].KitPlannerID, value: getData[i].KitCode })
        //     }
        // }
        // this.setState({ KitDropDown: tempData });
    }
    onSelectKitID_MD = (data: IKeyValueData[]) => {
        this.setState({ MD_KitPlannerID: data[0].key, MD_KitCode: data[0].value })
        this.ClearDropdownData();
    }
    //////////////////////////////////////// END --  ADD MATERIAL POPUP AUTOCOMPLETS   ///////////////////////////////////////////
    SupplierDataAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SupplierID: 0, SupplierName: '' });
        }
        this.ClearDropdownData();
        let SupplierDropdownEntityObject = {
            "prefix": prefix,
            "accountID": this.UserInfo.AccountID,
            "tenantID": this.UserInfo.TenantID,
            "logTenantID": this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSuppliers_POTypeService(SupplierDropdownEntityObject);
        //const res: any = await this.OrderAutoCompleteServiceobj.getSupplierDataService(this.SupplierDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierID, value: getData[i].SupplierName })
            }
            this.setState({ SupplierDropDown: tempData });
        }
    }
    onSelectSupplierData = (data: IKeyValueData[]) => {
        this.setState({ SupplierID: data[0].key, SupplierName: data[0].value })
        this.ClearDropdownData();
    }
    //////////////
    CountriesAutoComplete = async (prefix: string) => {
        // if (prefix === "") {
        //     this.setState({ AutoComplete: [] });
        // }
        this.ClearDropdownData();
        this.CountriesEntityObject = {
            // "prefix": prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getCountriesService(this.CountriesEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CountryMasterID, value: getData[i].CountryName })
            }
        }
        this.setState({ SID_CountryDropDown: tempData });
    }
    onSelectCountries = (data: IKeyValueData[]) => {
        this.setState({ CountryMasterID: data[0].key, CountryName: data[0].value })
        this.ClearDropdownData();
    }
    onSelectCountries_SID = (data: IKeyValueData[]) => {
        this.setState({ SID_InvCountryofOriginID: data[0].key, SID_InvCountryofOrigin: data[0].value })
    }

    ////////
    CurrencyDataAutoComplete = async (prefix: string) => {
        this.ClearDropdownData();
        let CurrencyEntityObject = {
            "prefix": prefix,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCurrencyService(CurrencyEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CurrencyID, value: getData[i].Currency })
            }
            this.setState({ CurrencyDropDown: tempData });
        }
    }
    onSelectCurrencyData = (data: IKeyValueData[]) => {
        this.setState({ CurrencyID: data[0].key, Currency: data[0].value })
        this.ClearDropdownData();
    }
    onSelectCurrency_SID = (data: IKeyValueData[]) => {
        this.setState({ SID_CurrencyID: data[0].key, SID_Code: data[0].value })
        this.ClearDropdownData();
    }
    ////////
    SearchPartNoAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: "" });
        }
        this.ClearDropdownData();
        this.POHeaderDetailsEntityObject = {
            "poHeaderID": Number(this.props.match.params.poid),
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getSearchPartNoService(this.POHeaderDetailsEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ PartNoDropDown: tempData });
    }
    onSelectSearchPartNo = (data: IKeyValueData[]) => {

        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    ////////////
    LoadUoMWithQtyAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MSID_MaterialMaster_InvUoMID: 0, MSID_POType: '' })
        }
        this.ClearDropdownData();
        this.LoadUoMWithQtyEntityObject = {
            "materialID": this.state.MMID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetUoMQtyDropdownService(this.LoadUoMWithQtyEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMaster_UoMID, value: getData[i].UOM + ' / ' + getData[i].UoMQty })
            }
        }
        this.setState({ InvUoMQtyDropDown: tempData });
    }
    onSelectLoadUoMWithQty = (data: IKeyValueData[]) => {
        this.setState({ MSID_MaterialMaster_InvUoMID: data[0].key, MSID_POType: data[0].value })
        this.ClearDropdownData();
    }
    /////// panel 2 supplier details popup invoice autocomplete

    GetInvoiceBySIDAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MSID_SupplierInvoiceID: 0, MSID_InvoiceNumber:'' })
        }
        this.ClearDropdownData();
        this.GetInvoiceBySIDEntityObject = {
            "poHeaderID": this.props.match.params.poid,
            "PODetailsID": this.state.MD_PODetailsID,
            "SupplierInvoiceDetailsID": this.state.MSID_SupplierInvoiceID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetInvoiceNumberBySID(this.GetInvoiceBySIDEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
            }
        }
        this.setState({ InvoiceDropDown: tempData });
    }
    onSelectInvoiceBySID = (data: IKeyValueData[]) => {
        this.setState({ MSID_SupplierInvoiceID: data[0].key, MSID_InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }
    CancelPO = async () => {
        if (this.props.match.params.poid === "0") {
            this.setState({
                POType: "",
                POTypeID: 0,
                PODate: "",
                TenantID: 0,
                CompanyName: "",
                TenantName: "",
                SupplierID: 0,
                SupplierName: "",
                CurrencyID: 0,
                Currency: "",
                TotalValue: 0,
                DateRequested: "",
                DateDue: "",
                Instructions: "",
                Remarks: ""
            })
            this.forceUpdate();
            return false;
        }
        else {
            let CancelPOEntityObject: CancelPOEntityObject = {
                POHeaderID: this.props.match.params.poid,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.PODetailsSerivesObj.CancelPOService(CancelPOEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.entityObject.result);
                var ID = Number(getData[0].N);
                if (ID === 1) {
                    this.stickyText(true, "success", "Success", this.props.t('PODetailsInfo_StickyMsg.PO_Successfully_Canceled'));
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 2000)
                }
            }
        }
    }

    /////////
    SaveUpdateInwardHeaderData = async () => {
        if (this.state.POTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Order_Type'));
            return false;
        }
        if (this.state.PODate === "") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_Inward_Date'));
            return false;
        }
        if (Number(this.state.TenantID) === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.SupplierID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Select_Supplier'));
            return false;
        }

        this.SaveUpadteInwardHeaderDataEntityObject = {
            "poHeaderID": Number(this.props.match.params.poid),
            "poNumber": "", /////////////
            "poDate": this.state.PODate,
            "poStatusID": 1,
            "poTypeID": this.state.POTypeID,
            "supplierID": this.state.SupplierID,
            "dateRequested": this.state.DateRequested === null ? "" : this.state.DateRequested,
            "dateDue": this.state.DateDue === null ? "" : this.state.DateDue,
            "requestedBy": this.UserInfo.UserID,//////////////////////
            "totalValue": this.state.TotalValue === null ? 0 : this.state.TotalValue,
            "currencyID": this.state.CurrencyID === null || this.state.CurrencyID === 0 ? "" : this.state.CurrencyID.toString(),
            "exchangeRate": 0,////////
            "poTax": 0,/////////////
            "instructions": this.state.Instructions?.trim(),
            "remarks": this.state.Remarks?.trim(),
            "lastModifiedBy": this.UserInfo.UserID,///////////////
            "accountID": this.UserInfo.AccountID,
            "tenantID": this.state.TenantID,
            "isActive": 1,
            "isDeleted": 0,
            "userID": this.UserInfo.UserID,
            "updatedOn": "",
            "newPOHeaderID": 0
        }
        //return false;
        const res: any = await this.PODetailsSerivesObj.SaveUpdateInwardHeaderDataService(this.SaveUpadteInwardHeaderDataEntityObject);
        // n 1 PO is mapped to an inbound, cannot updated
        // n 2 insert
        // n 3 update
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var POID = Number(getData);
            if (POID === -1) {
                this.stickyText(true, 'warning', 'Warning', "Error duplicate ponumber generated"); // Error duplicate PONumber generated, regenerate PONumber
                this.componentDidMount();
                return false;
            }
            else if (POID === -2) {
                this.stickyText(true, 'warning', 'Warning', "Error while creation");
                //this.componentDidMount();
                return false;
            }
            else if (POID === -3) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.PO_is_mapped_to_an_inbound_cannot_updated'));
                //this.componentDidMount();
                return false;
            }
            else if (POID > 0) {
                this.stickyText(true, "success", "Success", this.props.t('PODetailsInfo_StickyMsg.Inward_Header_Updated_Successfully'));
                setTimeout(() => {
                    this.props.history.push(`${`/Orders/PODetailsInfo`}/${POID}/${this.state.TenantID}`)
                    this.componentDidMount();
                }, 2000)
                return false;
            }
        }
    }
    clearpop = () => {
        this.setState({
            MSID_visible: false,
            MSID_InvoiceNumber: '',
            MSID_POType: '',
            MSID_InvUoMQty: '',
            MSID_InvoiceQuantity: 0,
            MSID_InvDiscountInPercentage: 0,
            MSID_UnitPrice: 0,
            MSID_Tax: 0,
            MSID_HUSize: 0,
            MSID_StoreRefNo: '',
            MSID_MfgDate: '',
            MSID_ExpDate: '',
            MSID_BatchNo: '',
            MSID_MRP: 0,
            MSID_ProjectRefNo: "",
            MSID_SerialNo: '',
            MSID_InboundID: 0,
            MSID_InvCountryofOrigin: '',
            MSID_InvCountryofOriginID: 0,
            MSID_IsInInbound: 0,
            MSID_MaterialMaster_InvUoMID: 0,
            MSID_SupplierInvoiceDetailsID: 0,
            MSID_SupplierInvoiceID: 0,
            sticky_show: false
        })
    }

    InvPopUpDetailsSaveUpdate = () => {
        this.setState({
            ////////////
            MSID_visible: false,
            MSID_InvoiceNumber: '',
            MSID_InvUoMQty: '',
            MSID_POType: "",
            MSID_MaterialMaster_InvUoMID: 0,
            MSID_InvoiceQuantity: 0,
            MSID_InvDiscountInPercentage: 0,
            MSID_UnitPrice: 0,
            MSID_Tax: 0,
            MSID_HUSize: 0,
            MSID_StoreRefNo: '',
            MSID_MfgDate: '',
            MSID_ExpDate: '',
            MSID_BatchNo: '',
            MSID_MRP: 0,
            MSID_ProjectRefNo: "",
            MSID_SerialNo: '',
            MSID_InboundID: 0,
            MSID_InvCountryofOrigin: '',
            MSID_InvCountryofOriginID: 0,
            MSID_IsInInbound: 0,
            MSID_SupplierInvoiceDetailsID: 0,
            MSID_SupplierInvoiceID: 0,
            sticky_show: false
        })
    }
    /// ravikumar
    InvPopUpDetailsSaveUpdateBack = () => {
        this.setState({
            MSID_visible: true,
            MSID_InvoiceNumber: '',
            MSID_InvUoMQty: '',
            MSID_POType: '',
            MSID_MaterialMaster_InvUoMID: 0,
            MSID_InvoiceQuantity: 0,
            MSID_InvDiscountInPercentage: 0,
            MSID_UnitPrice: 0,
            MSID_Tax: 0,
            MSID_HUSize: 0,
            MSID_StoreRefNo: '',
            MSID_MfgDate: '',
            MSID_ExpDate: '',
            MSID_BatchNo: '',
            MSID_MRP: 0,
            MSID_ProjectRefNo: "",
            MSID_SerialNo: '',
            MSID_InboundID: 0,
            MSID_InvCountryofOrigin: '',
            MSID_InvCountryofOriginID: 0,
            MSID_IsInInbound: 0,
            MSID_SupplierInvoiceDetailsID: 0,
            MSID_SupplierInvoiceID: 0,
            sticky_show: false
        })
    }
    // panel 2 table ravikumar
    async CheckPODeleteMaterialDetails(e: any, record: any) {
        ////console.log(record.MD_PODetailsID)
        let ids = this.state.MD_PODetailsIDs_A;
        if (e.target.checked) {
            ids.push(record.MD_PODetailsID);
        }
        else {
            const index = ids.indexOf(record.MD_PODetailsID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ MD_PODetailsIDs_A: ids });
        var myVar = this.state.MD_PODetailsIDs_A.join();
        this.setState({ MD_PODetailsIDs: myVar, sticky_show: false })
    }

    // DeletePOMaterialDetailsConfirmation = () => {
    //     this.setState({
    //         POMaterialDetailsDeleteConfirmationShow: true,
    //         DeleteMessage: 'Are you sure you want to delete POMaterial ?',
    //         sticky_show: false
    //     })
    // }

    // DeletePOMaterialDetails = async (deleteconfirmation: boolean) => {
    //     let DeleteMaterialDetailsEntityObject: any = {
    //         poHeaderID: this.state.MD_PODetailsIDs,
    //         userID: this.UserInfo.UserID,
    //         supplierInvoiceID: 0,
    //         supplierInvoiceDetailsID: 0,
    //         "lineNumber": 0
    //     }
    //     this.setState({ POMaterialDetailsDeleteConfirmationShow: false })
    //     if (deleteconfirmation) {
    //         if (this.state.MD_PODetailsIDs.length === 0) {
    //             this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_at_least_one_record_to_delete'));
    //         }
    //         else {
    //             const res: any = await this.PODetailsSerivesObj.DeleteMaterialDetailsService(DeleteMaterialDetailsEntityObject);
    //             if (res.status === 200) {
    //                 this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Successfully_Deleted'));
    //                 this.componentDidMount();
    //             }
    //         }
    //     }
    // }

    // panel 2 popup table delete
    CheckSIDDeleteMaterialDetails_SID = (e: any, record: any) => {
        let ids = this.state.SupplierInvoiceDetailsIDs_SID;
        if (e.target.checked) {
            ids.push(record.SupplierInvoiceDetailsID);
        }
        else {
            const index = ids.indexOf(record.SupplierInvoiceDetailsID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ SupplierInvoiceDetailsIDs_SID: ids });
        var myVar = this.state.SupplierInvoiceDetailsIDs_SID.join();
        this.setState({ SIDids_SID: myVar, SupplierInvoiceID_P2: record.SupplierInvoiceID, sticky_show: false })
    }

    DeleteSIDMaterialDetails_SIDConfirmation = () => {
        this.setState({
            SIDMaterialDetailsDeleteConfirmationShow: true,
            DeleteMessage: 'Are you sure you want to delete SIDMaterialDetails ?',
            sticky_show: false
        })
    }

    DeleteSIDMaterialDetails_SID = async (deleteconfirmation: boolean) => {
        this.setState({ SIDMaterialDetailsDeleteConfirmationShow: false })
        if (deleteconfirmation) {
            if (this.state.SupplierInvoiceDetailsIDs_SID.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_at_least_one_record_to_delete'));
                return false;
            }
            else {
                this.DeleteSupplierInvoiceEntityObject_SID = {
                    "supplierInvoiceDetailsID": this.state.SIDids_SID,
                    "poHeaderID": this.props.match.params.poid,
                    "supplierInvoiceID": this.state.SupplierInvoiceID_P2,
                    "userID": this.UserInfo.UserID,
                    "lineNumber": this.state.LineNumber_P2
                }
                const res: any = await this.PODetailsSerivesObj.DeleteSupplierInvoiceService_P2(this.DeleteSupplierInvoiceEntityObject_SID);
                if (res.status === 200) {
                    var message = res.data.result;
                    if (message === 'Invoice number is received, cannot delete') {
                        this.stickyText(true, 'warning', 'Warning', message);
                    }
                    else if (message === '1') {
                        this.stickyText(true, 'warning', 'Warning', 'Invoice number is received, cannot delete');
                    }
                    else if (message === 'Successfully Deleted') {
                        this.stickyText(true, 'success', 'Success', message);
                        this.setState({ visible: false, MSID_visible: false, SIDids_SID: "", SupplierInvoiceID_P2: 0, SupplierInvoiceDetailsIDs_SID:"" })
                        window.location.reload();
                    }
                    else if (message === '2') {
                        this.stickyText(true, 'success', 'Success', 'Successfully deleted');
                        this.setState({ visible: false, MSID_visible: false, SIDids_SID: "", SupplierInvoiceID_P2: 0, SupplierInvoiceDetailsIDs_SID:"" })
                        window.location.reload();
                    }
                    else {
                        this.stickyText(true, 'error', 'error', 'Error while deleting');
                    }
                    this.setState({ visible: false, MSID_visible: false, SIDids_SID: "", SupplierInvoiceID_P2: 0, SupplierInvoiceDetailsIDs_SID:"" })
                }
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
            }
        }
    }
    ///////////// panel 3
    CheckDeleteSupplierInvoiceDetails = (e: any, record: any) => {
        ////console.log(record.SODetailsID)
        let ids = this.state.SODetailsIDs_P3;
        if (e.target.checked) {
            ids.push(record.SID_SupplierInvoiceID);
        }
        else {
            const index = ids.indexOf(record.SID_SupplierInvoiceID);
            if (index > -1) {
                ids.splice(index, 1);
            }
        }
        this.setState({ SODetailsIDs_P3: ids, sticky_show: false });
        var myVar = this.state.SODetailsIDs_P3.join();
        this.setState({ SOIds_P3: myVar, sticky_show: false })
    }

    DeleteSupplierInvoiceDetailsConfirmation = () => {
        this.setState({
            SIDetailsDeleteConfirmationShow: true,
            DeleteMessage: 'Are you sure you want to delete SupplierInvoiceDetails ?',
            sticky_show: false
        })
    }

    DeleteSupplierInvoiceDetails = async (deleteconfirmation: boolean) => {
        this.DeleteSupplierInvoiceEntityObject = {
            "supplierInvoiceID": this.state.SOIds_P3,
            "UserID": this.UserInfo.UserID,
        }
        this.setState({ SIDetailsDeleteConfirmationShow: false })
        if (deleteconfirmation) {
            if (this.state.SODetailsIDs_P3.length === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_select_at_least_one_record_to_delete'));
            }
            else {
                const res: any = await this.PODetailsSerivesObj.DeleteSupplierInvoiceService(this.DeleteSupplierInvoiceEntityObject);
                if (res.status === 200) {
                    var message = JSON.parse(res.data.result);
                    if (Number(message) === 1) {
                        this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Successfully_Deleted'));
                        setTimeout(() => {
                            this.componentDidMount();
                            this.setState({ SODetailsIDs_P3:[] })
                        }, 3000)
                    }
                    else {
                        this.stickyText(true, 'error', 'error', 'Error while deleting');
                    }
                }
            }
        }
    }

    public handleChange = (e: any) => {
        var value = e.target.value.replace(/  +/g, ' ');
        if (e.target.name === 'MSID_InvoiceQuantity' || e.target.name === "MD_POQuantity") {
            const re = /^\d{0,8}(\d\.\d?|\.\d)?\d?$/;// /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else if (e.target.name === "MSID_MRP" || e.target.name === 'MSID_InvDiscountInPercentage' ||
            e.target.name === "MSID_UnitPrice" || e.target.name === "SID_NoofPackages" || e.target.name === "SID_NetWeight" || e.target.name === "SID_GrossWeight" || e.target.name === "SID_InvoiceValue") {
            const re = /^\d{0,9}(\.\d{0,2})?$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else if (e.target.name === "TotalValue" || e.target.name === "MSID_Tax" || e.target.name === "MSID_HUSize") {
            const re = /^[0-9]*$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
        }
        else if (e.target.name === "Remarks" || e.target.name === "Instructions") {
            const re = /^[A-Za-z0-9-!@#$%*?. ]+$/;
            if (e.target.value === " ") {
                this.setState({ ...this.state, [e.target.name]: '', sticky_show: false });
            }
            else if (e.target.value === "" || re.test(value)) {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else if ( e.target.name === "MSID_SerialNo" || e.target.name === "SID_InvoiceNumber") {
            if (e.target.value === " ") {
                this.setState({ ...this.state, [e.target.name]: '', sticky_show: false });
            }
            else {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else if (e.target.name === "MSID_ProjectRefNo") {
            const re = /^[0-9-]*$/;
            if (e.target.value === " ") {
                this.setState({ ...this.state, [e.target.name]: '', sticky_show: false });
            }
            else if (e.target.value === "" || re.test(value)) {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else if (e.target.name === "MSID_BatchNo") {
            const re = /^[A-Za-z0-9-]*$/;
            if (e.target.value === " ") {
                this.setState({ ...this.state, [e.target.name]: '', sticky_show: false });
            }
            else if (e.target.value === "" || re.test(value)) {
                this.setState({ ...this.state, [e.target.name]: value, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
    }


    checkDateFormat3 = (date: any) => {

        if (date !== null || date === undefined || date === "") {
            const dateFormat = 'DD-MM-YYYY';
            var toDateFormat: any;
            if (date.includes("/")) {

                toDateFormat = moment(new Date(date)).format(dateFormat);
            }
            else {
                toDateFormat = date
            }

            var valid = false;
            if (date) {
                valid = moment(toDateFormat, 'DD-MMM-YY', true).isValid();//true
            }
            if (valid === false && date) {
                valid = moment(toDateFormat, 'D-MMM-YY', true).isValid();//true
            }
            if (valid === false && date) {
                valid = moment(toDateFormat, 'DD-MM-YYYY', true).isValid();//true
            }
            return valid;
        }
        else {
            return false;
        }
    }

    getExcelData = async (data: any, sheetName: any) => {

        if (sheetName !== "ASN") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Valid_Excel'));
           
            this.setState({ ExcelClear: true })
            return false;
        }
        if (data.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_PONumber_correctly'));
          
            this.setState({ ExcelClear: true })
            return false;
        }
        var ExcelData = [];
        for (const element of data) {
            var InvDate, MfgDate, Expdate = "";
            var date1 = 0;
            var date2 = 0;
            var InvDateArray, MfgDateArray, ExpdateArray = [];
            if (element.PONumber === undefined || element.PONumber === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_PO_Number'));              
                this.setState({ ExcelClear: true })
                return false;
            }
            if (element.PONumber !== this.state.PONumber) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_PO_Number'));             
                this.setState({ ExcelClear: true })
                return false;
            }
            if (element.LineNumber === undefined || element.LineNumber === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Line_Number'));             
                this.setState({ ExcelClear: true })
                return false;
            }
            if (element.InvoiceNo === undefined || element.InvoiceNo === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Invoice_No'));              
                this.setState({ ExcelClear: true })
                return false;
            }
            const re = /[^A-Za-z 0-9]/g;
            if (re.test(element.InvoiceNo)) {
                this.stickyText(true, 'warning', 'Warning', "Please enter valid invoice number");
                this.setState({ ExcelClear: true })
                return false;
            }
            const regxPrjctNo = /^[0-9-]{1,8}$/;
            if (!regxPrjctNo.test(element.ProjectRefNo) /*|| element.ProjectRefNo.length > 8*/) {
                this.stickyText(true, 'warning', 'Warning', "Please enter valid project ref. no.");
                this.setState({ ExcelClear: true })
                return false;
            }
            const regxBtchNo = /^[a-zA-Z0-9]{1,6}$/;
            if (!regxBtchNo.test(element.BatchNo)) {
                this.stickyText(true, 'warning', 'Warning', "Please enter valid batch no.");
                this.setState({ ExcelClear: true })
                return false;
            }
            if (element.SKU === undefined || element.SKU === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_SKU'));
             
                this.setState({ ExcelClear: true })
                return false;
            }
            if (element.Description === undefined || element.Description === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Description'));
              
                return false;
            }
            if (element.POQuantity === undefined || element.POQuantity === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_PO_quantity'));
               
                return false;
            }
            if (element.InvoiceQuantity === undefined || element.InvoiceQuantity === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_Invoice_quantityntity'));
              
                return false;
            }
            // if (element.NoOfPackages === undefined || element.NoOfPackages === '') {
            //     this.stickyText(true, 'warning', 'Warning', 'Please Enter No Of Packages');
            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     return false;
            // }
            if (element.InvoiceUoM === undefined || element.InvoiceUoM === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Invoice_UoM'));
               
                return false;
            }
            if (element['InvoiceDate(DD-MMM-YYYY)'] === undefined || element['InvoiceDate(DD-MMM-YYYY)'] === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Invoic_Date'));
              
                return false;
            }
            else {
                const res: any = this.checkDateFormat3(element['InvoiceDate(DD-MMM-YYYY)'])
                if (res === false) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_enter_valid_Date'));
                 
                    return false;
                }
                else {
                    const dateFormat = 'DD-MM-YYYY';
                    if (element['InvoiceDate(DD-MMM-YYYY)'].includes("/")) {
                        InvDate = moment(new Date(element['InvoiceDate(DD-MMM-YYYY)'])).format(dateFormat).toString();
                    }
                    else {
                        let date = element['InvoiceDate(DD-MMM-YYYY)'].split("-");
                        if (isNaN(date[1])) {
                            InvDate = moment(new Date(element['InvoiceDate(DD-MMM-YYYY)'])).format(dateFormat);
                        }
                        else {
                            InvDate = element['InvoiceDate(DD-MMM-YYYY)']

                        }

                    }

                }
            }
            if (element['MfgDate(DD-MMM-YYYY)']) {
                const dateFormat = 'DD-MM-YYYY';

                if (element['MfgDate(DD-MMM-YYYY)'].includes("/")) {
                    MfgDate = moment(new Date(element['MfgDate(DD-MMM-YYYY)'])).format(dateFormat)
                }
                else {
                    let date = element['MfgDate(DD-MMM-YYYY)'].split("-");
                    if (isNaN(date[1])) {
                        MfgDate = moment(new Date(element['MfgDate(DD-MMM-YYYY)'])).format(dateFormat);
                        date1 = new Date(MfgDate).getTime();

                    }
                    else {
                        MfgDate = element['MfgDate(DD-MMM-YYYY)']
                        date1 = new Date(MfgDate).getTime();
                    }
                }

            }
            if (element['ExpDate(DD-MMM-YYYY)']) {
                const dateFormat = 'DD-MM-YYYY';
                if (element['ExpDate(DD-MMM-YYYY)'].includes("/")) {
                    Expdate = moment(new Date(element['ExpDate(DD-MMM-YYYY)'])).format(dateFormat);;
                }
                else {
                    let date = element['ExpDate(DD-MMM-YYYY)'].split("-");
                    if (isNaN(date[1])) {
                        Expdate = moment(new Date(element['ExpDate(DD-MMM-YYYY)'])).format(dateFormat);
                        date2 = new Date(Expdate).getTime();

                    }
                    else {
                        Expdate = element['ExpDate(DD-MMM-YYYY)']
                        date2 = new Date(Expdate).getTime();
                    }
                }
            }
            let checkmandatory: any = {
                "MaterialCode": element.SKU
            }
            const res: any = await this.PODetailsSerivesObj.ImportASNCheckMandatory(checkmandatory);
            var responce = JSON.parse(res.data.result).Table
            for (let i = 0; i < responce.length; i++) {
                if (responce[i].ParameterName === "MfgDate" && responce[i].IsRequired === true) {
                    if (element['MfgDate(DD-MMM-YYYY)'] === undefined || element['MfgDate(DD-MMM-YYYY)'] === null || element['MfgDate(DD-MMM-YYYY)'] === "") {
                        this.stickyText(true, 'warning', 'Warning', "Please enter mfgdate in excel");
                     
                        return false
                    }
                    else {
                        const res: any = this.checkDateFormat3(element['MfgDate(DD-MMM-YYYY)'])
                        if (res === false) {
                            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Valid_Mfg_Dt'));
                           
                            return false;
                        }
                        else {
                            const dateFormat = 'DD-MM-YYYY';

                            if (element['MfgDate(DD-MMM-YYYY)'].includes("/")) {
                                MfgDate = moment(new Date(element['MfgDate(DD-MMM-YYYY)'])).format(dateFormat)
                            }
                            else {

                                var date = element['MfgDate(DD-MMM-YYYY)'].split("-")

                                if (isNaN(date[1])) {
                                    MfgDate = moment(new Date(element['MfgDate(DD-MMM-YYYY)'])).format(dateFormat);
                                    date1 = new Date(MfgDate).getTime();

                                }
                                else {
                                    MfgDate = element['MfgDate(DD-MMM-YYYY)']
                                    date1 = new Date(MfgDate).getTime();
                                }

                            }

                        }
                    }
                }
                else if (responce[i].ParameterName === "ExpDate" && responce[i].IsRequired === true) {
                    if (element['ExpDate(DD-MMM-YYYY)'] === undefined || element['ExpDate(DD-MMM-YYYY)'] === "" || element['ExpDate(DD-MMM-YYYY)'] === null) {
                        this.stickyText(true, 'warning', 'Warning', "Please enter expdate in excel");
                        return false
                    }
                    else {
                        const res: any = this.checkDateFormat3(element['ExpDate(DD-MMM-YYYY)'])
                        if (res === false) {
                            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Valid_Exp_Dt'));
                        
                            return false;
                        }
                        else {
                            const dateFormat = 'DD-MM-YYYY';
                            if (element['ExpDate(DD-MMM-YYYY)'].includes("/")) {
                                Expdate = moment(new Date(element['ExpDate(DD-MMM-YYYY)'])).format(dateFormat);;
                            }
                            else {
                                let date = element['ExpDate(DD-MMM-YYYY)'].split("-")
                                if (isNaN(date[1])) {
                                    Expdate = moment(new Date(element['ExpDate(DD-MMM-YYYY)'])).format(dateFormat);
                                    date2 = new Date(Expdate).getTime();

                                }
                                else {
                                    Expdate = element['ExpDate(DD-MMM-YYYY)']
                                    date2 = new Date(Expdate).getTime();
                                }
                            }

                        }
                    }
                }
                else if (responce[i].ParameterName === "BatchNo" && responce[i].IsRequired === true) {
                    if (element.BatchNo === undefined || element.BatchNo === null || element.BatchNo === "") {
                        this.stickyText(true, 'warning', 'Warning', "Please enter batchno in excel");
                        return false
                    }
                }
                else if (responce[i].ParameterName === "ProjectRefNo") {
                    if (element.BatchNo === undefined || element.BatchNo === null || element.BatchNo) {
                        this.stickyText(true, 'warning', 'Warning', "Please enter projectrefno in excel");
                        return false
                    }
                }
                else if (responce[i].ParameterName === "MRP") {
                    if (element.BatchNo === undefined || element.BatchNo === null || element.BatchNo) {
                        this.stickyText(true, 'warning', 'Warning', "Please enter mrp in excel");
                        return false
                    }
                }
                else if (responce[i].ParameterName === "SerialNo") {
                    if (element.BatchNo === undefined || element.BatchNo === null || element.SerialNo === "") {
                        this.stickyText(true, 'warning', 'Warning', "Please enter serialno in excel");
                        return false
                    }
                }
            }
            if (element['ExpDate(DD-MMM-YYYY)'] && element['MfgDate(DD-MMM-YYYY)']) {
                if (date1 > date2) {
                    this.stickyText(true, 'warning', 'Warning', "Exp date should be greater than label date");
                    return false;
                }
            }
            if (element.InvoiceUoMQty === undefined || element.InvoiceUoMQty === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Please_Enter_Invoice_UoM_Qty'));
              
                return false;
            }
            ExcelData.push({
                PONumber: element.PONumber.trim(),
                LineNumber: element.LineNumber,
                InvoiceNo: element.InvoiceNo,
                PartNo: element.SKU,
                Description: element.Description,
                POQuantity: element.POQuantity,
                InvoiceQuantity: element.InvoiceQuantity,
                InvoiceDate: element['InvoiceDate(DD-MMM-YYYY)'] === undefined ? null : InvDate,
                GrossWeight: element['GrossWeight(kg)'],
                NetWeight: element['NetWeight(kg)'],
                NoOfPackages: element.NoOfPackages,
                InvoiceValue: element.InvoiceValue,
                Country: element.Country,
                Currency: element.Currency,
                InvoiceUoM: element.InvoiceUoM,
                InvoiceUoMQty: element.InvoiceUoMQty,
                UnitPrice: element.UnitPrice,
                MfgDate: element['MfgDate(DD-MMM-YYYY)'] === undefined ? null : MfgDate,
                ExpDate: element['ExpDate(DD-MMM-YYYY)'] === undefined ? null : Expdate,
                BatchNo: element.BatchNo,
                ProjectRefNo: element.ProjectRefNo,
                SerialNo: element.SerialNo,
                MRP: element.MRP,
                SupplierLot: element.SupplierLot ? element.SupplierLot : ""
            })
        }

        // encryption
        //  var encryptedText = JSON.stringify(ExcelData);

        let PODetailsInfoEntityObject: any = {
            DataJson: ExcelData,
            AccountID: this.UserInfo.AccountID,
            suppliercode: this.state.SupplierName.split("-")[1],
            Poheaderid: this.state.POHeaderID,
            PONumber: this.state.PONumber,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }

        const res: any = await this.PODetailsSerivesObj.ImportASNService(PODetailsInfoEntityObject);
        if (res.status === 200) {

            if (res.data.result === "Success") {
                this.stickyText(true, 'success', 'Success', this.props.t('PODetailsInfo_StickyMsg.Excel_file_successfully_imported_in_supplier_invoice'));
                setTimeout(() => {
                    PODetailsStoreCreation.getSupplierInvoiceDetailsListStore(this.SupplierInvoiceDetailsEntityObject);
                    PODetailsStoreCreation.getPoMaterialsDetailsListStore(this.SupplierInvoiceDetailsEntityObject, this.state.MaterialMasterID);
                }, 2000)
                this.setState({ visible: false })
            }
            else {
                this.stickyText(true, 'warning', 'warning', res.data.result);
                setTimeout(() => {
                    PODetailsStoreCreation.getSupplierInvoiceDetailsListStore(this.SupplierInvoiceDetailsEntityObject);
                }, 2000)
                this.setState({ visible: false })
            }
            // else if (getData[0].N === "1") {

            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     this.setState({ visible: false })
            // }
            // else if (getData[0].N === "-2") {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Serial_No_already_Exists'));
            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     this.setState({ visible: false })
            //     return false;
            // }
            // else if (getData[0].N === "-9") {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.Unable_to_import_excel_file_in_supplier_invoice'));
            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     this.setState({ visible: false })
            //     return false;
            // }
            // else if (getData[0].N) {
            //     this.stickyText(true, 'warning', 'Warning', getData[0].N);
            //     this.setState({ visible: false })
            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     return false;
            // }
            // else if (getData[0].Error) {
            //     this.stickyText(true, 'warning', 'Warning', getData[0].Error);
            //     setTimeout(() => {
            //         window.location.reload();
            //     }, 2000)
            //     this.setState({ visible: false })
            //     return false;
            // }
            // this.componentDidMount();
        }
        // this.componentDidMount();
    }

    //// Panel 2 -- table search
    SearchPoMaterialsDetailsList() {
        this.SupplierInvoiceDetailsEntityObject =
        {
            "POHeaderID": this.props.match.params.poid,
            "MCode": this.state.MCode,//this.props.match.params.poid
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var MaterialMasterID = this.state.MaterialMasterID;
        PODetailsStoreCreation.getPoMaterialsDetailsListStore(this.SupplierInvoiceDetailsEntityObject, MaterialMasterID);
    }


    //export 
    DownloadASN = async () => {
        this.ExcelDownloadEntityObject = {
            "POHeaderID": Number(this.props.match.params.poid),
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await PODetailsStoreCreation.PoMaterialsDetailsListExcelStore(this.ExcelDownloadEntityObject);
        if (res === 1) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.No_Items_found_to_download_excel'));
        }
        else {
            if (res.length) {
                const workSheet = XLSX.utils.json_to_sheet(res, { cellDates: true, dateNF: 'YYYYMMDD HH:mm:ss' });
                const workBook = XLSX.utils.book_new()
                workSheet['A1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['B1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['C1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true, color: { rgb: Excel.ExcelHeaderMandatoryColor } } }
                workSheet['D1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['E1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['F1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['G1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true, color: { rgb: Excel.ExcelHeaderMandatoryColor } } }
                workSheet['H1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true, color: { rgb: Excel.ExcelHeaderMandatoryColor } } }
                workSheet['I1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['J1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['K1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['L1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['M1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['N1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['O1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['P1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['Q1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['R1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['S1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['T1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['U1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['V1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['W1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['X1'].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                workSheet['!cols'] = [{ width: 15 }, { width: 12 }, { width: 10 }, { width: 15 }, { width: 15 }, { width: 12 }, { width: 16 }, { width: 25 },
                { width: 16 }, { width: 14 }, { width: 15 }, { width: 13 }, { width: 10 }, { width: 12 }, { width: 13 }, { width: 15 },
                { width: 10 }, { width: 21 }, { width: 21 }, { width: 10 }, { width: 15 }, { width: 10 }, { width: 15 }, { width: 10 }];

                XLSX.utils.book_append_sheet(workBook, workSheet, "ASN")
                XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
                XLSX.writeFile(workBook, "PO_Invoice_Material_Data_" + this.state.PONumber + ".xlsx")
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('PODetailsInfo_StickyMsg.No_Data'))
                this.componentDidMount();
            }
        }
    }
    ExportPDF = async () => {
        const { POMaterialDetailsList } = PODetailsStoreCreation
        var Entity = {
            POHeaderID: this.props.match.params.poid
        }
        const res: any = await this.PODetailsSerivesObj.POPDFDataService(Entity);
        const res1 = JSON.parse(res.data.entityObject.result);
        const doc = new jsPDF("portrait", "pt", "A4");
        doc.setFontSize(11);
        doc.setFont('Roboto', 'bold');
        const headers = [["ITEM#", "DESCRIPTION", "QTY", "UNIT PRICE", "TOTAL"]];
        const data = POMaterialDetailsList.map((elt: any) => [elt.MD_MCode, elt.Description, elt.MD_POQuantity, elt.Unit_price, elt.Total]);
        const CompanyHead = [['COMPANY INFORMATION']]
        const Companybody = [['Name : ' + res1[0].tenantname], ['Address: ' + res1[0].tenantaddress + ', ' + res1[0].tenantcity + ', ' + res1[0].tenantstate], ['Phone: ' + res1[0].tenantmobile], ['Pin Code: ' + res1[0].tenantzip]]
        const venderHead = [['VENDOR INFORMATION']]
        const venderbody = [['Name : ' + res1[0].suppliername], ['Address: ' + res1[0].supplieraddress], ['Phone: ' + res1[0].suppliermobile]]
        doc.text("PURCHASE ORDER", 240, 20);
        doc.text("DATE : ", 400, 50);
        var datawidth = doc.getTextWidth('DATE : ')
        doc.text("01/01/90", datawidth + 400, 50,);
        doc.text("PO : ", 400, 70);
        var POwidth = doc.getTextWidth('PO : ')
        doc.text("PO1233423", POwidth + 400, 70,);
        autoTable(doc, {
        });
        autoTable(doc, {
            tableWidth: 240,
            head: venderHead,
            body: venderbody,
            margin: { left: 305 },
            styles: { fontSize: 10 },
            theme: 'plain',
            startY: 100,
            headStyles: { fillColor: '#0082bb', textColor: '#fff' }
        });
        autoTable(doc, {
            tableWidth: 240,
            head: CompanyHead,
            body: Companybody,
            margin: { right: 305 },
            styles: { fontSize: 10 },
            theme: 'plain',
            startY: 100,
            headStyles: { fillColor: '#0082bb', textColor: '#fff' }
        });
        autoTable(doc, {
        });
        let finalY = (doc as any).autoTable.previous.finalY + 15;
        doc.text("SKU Details", 40, finalY);
        autoTable(doc, {
            head: headers,
            body: data,
            theme: 'grid',
            headStyles: { fillColor: '#0082bb', textColor: '#fff' }
        });
        let finalY1 = (doc as any).autoTable.previous.finalY + 20;
        autoTable(doc, {
            tableWidth: 240,
            head: [['Comments or Special instructions']],
            body: [['Thank you for your bussiness']],
            styles: { fontSize: 10 },
            theme: 'grid',
            headStyles: { fillColor: '#a4a5a6', textColor: 'black' },
            startY: finalY1
        });
        autoTable(doc, {
            tableWidth: 140,
            body: [[["SUB TOTAL"], ['2345']], [["TAX"], []], [["SHIPPING"], []], [["OTHER"], []], [["TOTAL"], []]],
            margin: { left: 305 },
            styles: { fontSize: 10 },
            theme: 'grid',
            headStyles: { fillColor: '#a4a5a6', textColor: 'black' },
            startY: finalY1
        });
        doc.save("PODetails.pdf");
    }
    async componentDidMount() {
        document.title = "FalconWMS - PO Details Info";
        if (this.props.match.params.poid !== "0") {
            this.SupplierInvoiceDetailsEntityObject =
            {
                "POHeaderID": this.props.match.params.poid,
                "MCode": this.state.MCode,
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID
            }
            var MaterialMasterID = this.state.MaterialMasterID;
            await PODetailsStoreCreation.getSupplierInvoiceDetailsListStore(this.SupplierInvoiceDetailsEntityObject);
            await PODetailsStoreCreation.getPoMaterialsDetailsListStore(this.SupplierInvoiceDetailsEntityObject, MaterialMasterID);
            const res: any = await this.PODetailsSerivesObj.getPOHeaderDetailsService(this.SupplierInvoiceDetailsEntityObject);
            var getData = JSON.parse(res.data.result);
            if (getData.length) {
                this.setState({ ...this.state, ...getData[0], TenantName: getData[0].CompanyName, SOIds_P3:'' });
            }
            else {
                LoginStoreCreation.ErrorURL(true)
            }
        }
        // PODetailsStoreCreation.ClearStore();
    }
    public render() {
        const { visible } = this.state;
        const { SupplierInvoiceDetailsList, POMaterialDetailsList, SupplierInvoiceDetailsPopUpList } = PODetailsStoreCreation;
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
                                {
                                    this.state.SIDMaterialDetailsDeleteConfirmationShow ?
                                        <DeleteConfirmationComponent
                                            display={this.state.SIDMaterialDetailsDeleteConfirmationShow}
                                            DeleteMessageTitle={this.state.DeleteMessageTitle}
                                            DeleteMessage={this.state.DeleteMessage}
                                            sendData={this.DeleteSIDMaterialDetails_SID}
                                        />
                                        :
                                        <></>
                                }
                                {
                                    this.state.SIDetailsDeleteConfirmationShow ?
                                        <DeleteConfirmationComponent
                                            display={this.state.SIDetailsDeleteConfirmationShow}
                                            DeleteMessageTitle={this.state.DeleteMessageTitle}
                                            DeleteMessage={this.state.DeleteMessage}
                                            sendData={this.DeleteSupplierInvoiceDetails}
                                        />
                                        :
                                        <></>
                                }
                            </>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={18}>
                                    <h1>{this.state.StatusName}</h1>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6} >
                                    {/* {
                                        SupplierInvoiceDetailsList.length > 0
                                            ?
                                            <Button onClick={this.ExportPDF}>{this.props.t('PODetailsInfo.Export_Pdf')}<FilePdfOutlined /></Button>
                                            : ""
                                    } */}

                                    <NavLink className="nav-link" exact to='/Orders/POList'>
                                        <Button><RollbackOutlined />{this.props.t('PODetailsInfo.Back_To_List')}</Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Collapse defaultActiveKey={["1", "2", "3"]}>
                                <Panel header={this.props.t('PODetailsInfo.Inward_Header_Details')} key="1">
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="PONumber"
                                                    value={this.state.PONumber === "" ? this.props.t('PODetailsInfo.New') : this.state.PONumber}
                                                    onChange={this.handleChange}
                                                    disabled
                                                />
                                                <label>{this.props.t('PODetailsInfo.Inward_Order_Ref_No')} </label>
                                            </div>
                                        </Col>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.OrderTypeDropDown}
                                                    onValueSelect={this.onSelectOrderType}
                                                    defaultValue={this.state.POType}
                                                    AutocompleteOnChange={this.OrderTypeAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.POType}
                                                    label={this.props.t('PODetailsInfo.Order_Type')}
                                                /><SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="PODate"
                                                    min={new Date().toISOString().split('T')[0]}
                                                    value={this.state.PODate !== 'Invalid date' || this.state.PODate !== null ? moment(this.state.PODate).format("YYYY-MM-DD") : ''}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Inward_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex" >
                                                <Autocomplete
                                                    options={this.state.TenantDropDown}
                                                    onValueSelect={this.onSelectTenantData}
                                                    defaultValue={this.state.TenantName}
                                                    AutocompleteOnChange={this.TenantDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    disabled={POMaterialDetailsList.length === 0 ? false : true}
                                                    key={this.state.TenantName}
                                                    label={this.props.t('PODetailsInfo.Tenant')}
                                                /><SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.SupplierDropDown}
                                                    onValueSelect={this.onSelectSupplierData}
                                                    defaultValue={this.state.SupplierName}
                                                    AutocompleteOnChange={this.SupplierDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.SupplierName}
                                                    disabled={POMaterialDetailsList.length === 0 ? false : true}
                                                    label={this.props.t('PODetailsInfo.Supplier')}
                                                /><SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.CurrencyDropDown}
                                                    onValueSelect={this.onSelectCurrencyData}
                                                    defaultValue={this.state.Currency}
                                                    AutocompleteOnChange={this.CurrencyDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.Currency}
                                                    label={this.props.t('PODetailsInfo.Currency')}
                                                /><SearchOutlined className="Icon_Align" />

                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="TotalValue"
                                                    maxLength={10}
                                                    value={this.state.TotalValue !== 0 ? this.state.TotalValue : ''}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Total_Value')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="DateRequested"
                                                    value={this.state.DateRequested !== 'Invalid date' || this.state.DateRequested !== null ? moment(this.state.DateRequested).format("YYYY-MM-DD") : ''}
                                                    onChange={this.handleChange} />
                                                <label>{this.props.t('PODetailsInfo.Date_Request')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>

                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="DateDue"
                                                    value={this.state.DateDue !== 'Invalid date' || this.state.DateDue !== null ? moment(this.state.DateDue).format("YYYY-MM-DD") : ''}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Due_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="Instructions"
                                                    value={this.state.Instructions}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Instruction')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="Remarks"
                                                    value={this.state.Remarks}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Remarks')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col className="gutter-row  button-alignment" span={24}>
                                            {
                                                ((this.state.StatusName === 'Closed') || (this.state.StatusName === 'Processing')) ?
                                                    null
                                                    :
                                                    <>
                                                        {
                                                            this.state.StatusName === 'Open' || this.props.match.params.poid === '0' ?
                                                                <Button onClick={() => this.CancelPO()}> {this.props.match.params.poid === '0' ? this.props.t('PODetailsInfo.Clear') : this.props.t('PODetailsInfo.Cancel')} <CloseOutlined /></Button>
                                                                :
                                                                null
                                                        }
                                                        {/* <Button onClick={() => this.SaveUpdateInwardHeaderData()}>{this.props.t('PODetailsInfo.Save')}<SaveOutlined /></Button> */}
                                                    </>
                                            }

                                        </Col>
                                    </Row>
                                </Panel>
                                {
                                    Number(this.props.match.params.poid) && this.state.StatusName !== 'Canceled' ?
                                        <>
                                            <Panel header={this.props.t('PODetailsInfo.SKU_Details')} key="2">
                                                <Row gutter={16}>
                                                    <Col className="gutter-row" span={15}></Col>
                                                    <Col className="gutter-row" span={6}>
                                                        <div className="divFlex">
                                                            <Autocomplete
                                                                options={this.state.PartNoDropDown}
                                                                onValueSelect={this.onSelectSearchPartNo}
                                                                //defaultValue={this.state.SupplierName}
                                                                AutocompleteOnChange={this.SearchPartNoAutoComplete}
                                                                aPICallRequired={true}
                                                                PrefixMinLenght={0}
                                                                key={this.state.SupplierName}
                                                                label={this.props.t('PODetailsInfo.Search_SKU')}
                                                            /><SearchOutlined className="Icon_Align" />
                                                        </div>
                                                    </Col>
                                                    <Col className="gutter-row  button-alignment" span={3}>
                                                        <Button key="Search" onClick={() => this.SearchPoMaterialsDetailsList()}>{this.props.t('PODetailsInfo.Search')} <SearchOutlined /></Button>
                                                        {/* {
                                                            ((this.state.StatusName === 'Closed')) ?
                                                                null
                                                                : */}
                                                                 {/* <> */}
                                                                     {/* <Button key="Add Material" onClick={() => this.showAddMaterialModal(POMaterialDetailsList.length)}>{this.props.t('PODetailsInfo.Add_SKU')}<PlusOutlined /></Button> */}
                                                                    {/* <Button key="Download ASN" onClick={() => this.DownloadASN()}>{this.props.t('PODetailsInfo.Download_ASN')}<FileExcelOutlined /></Button>
                                                                 </> */}
                                                          {/* } */}
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col span={24}>
                                                        <Table
                                                            rowKey="index"
                                                            columns={this.PO_Material_Details_Columns}
                                                            dataSource={POMaterialDetailsList}
                                                            pagination={{
                                                                pageSizeOptions: pageSizeOptions,
                                                                showSizeChanger: true,
                                                                defaultPageSize: 25,
                                                                hideOnSinglePage: POMaterialDetailsList !== undefined ? POMaterialDetailsList.length <= 25 ? true : false : true
                                                            }}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Panel>
                                            <Panel header={this.props.t('PODetailsInfo.Supplier_Invoice_Details')} key="3">
                                                {/* <Row gutter={16}>
                                                    <Col className="gutter-row" span={12}></Col>
                                                    <Col className="gutter-row  button-alignment" span={12}>
                                                        {
                                                            ((this.state.StatusName === 'Closed')) ?
                                                                null
                                                                :
                                                                <>
                                                                    <ImportExcel sendData={this.getExcelData} btnText={this.props.t('PODetailsInfo.Import_ASN')} /> */}
                                                                    {/* <Button onClick={() => this.showAddInvoiceModal(0)}>{this.props.t('PODetailsInfo.Invoice')}<PlusOutlined /></Button> */}
                                                                {/* </>
                                                        }

                                                    </Col>
                                                </Row> */}
                                                <Row gutter={16}>
                                                    <Col span={24} className='Table_Scroll' >
                                                        <Table
                                                            rowKey="SID_InvoiceNumber"
                                                            columns={this.Supplier_Inv_Details_Columns}
                                                            dataSource={SupplierInvoiceDetailsList}
                                                            pagination={{
                                                                pageSizeOptions: pageSizeOptions,
                                                                showSizeChanger: true,
                                                                defaultPageSize: 25,
                                                                hideOnSinglePage: SupplierInvoiceDetailsList !== undefined ? SupplierInvoiceDetailsList.length <= 25 ? true : false : true
                                                            }}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Panel>
                                        </>
                                        : null
                                }

                            </Collapse>
                        </div>
                    </Content>
                    <Fragment>
                        { /* Panel 2 popup in table*/}
                        <Modal
                            visible={visible}
                            title={this.props.t('PODetailsInfo.Supplier_Invoice_Details')}
                            onOk={this.handleOk}
                            onCancel={this.handleCancel}
                            className="POModel"
                            footer={[
                                <Button key="Close" onClick={this.handleCancel}>
                                    {this.props.t('PODetailsInfo.Close')}<CloseOutlined />
                                </Button>
                            ]}
                        >
                            <Row gutter={16}>
                                <Col span={18}>
                                    <h4>{this.props.t('PODetailsInfo.Line_No')} : {this.state.LineNumber} <br />
                                        {this.props.t('PODetailsInfo.SKU')} : {this.state.Material}
                                    </h4>
                                </Col>
                                {/* <Col className="gutter-row button-alignment" span={6} >
                                    {this.state.MSID_visible ? // && SupplierInvoiceDetailsPopUpList.length !==0 ?
                                        <Button onClick={() => this.InvPopUpDetailsSaveUpdate()}>{this.props.t('PODetailsInfo.Add_Invoice_Details')}<PlusOutlined /></Button>
                                        :
                                        null
                                    }
                                </Col> */}
                            </Row>

                            {this.state.MSID_visible ? //&& SupplierInvoiceDetailsPopUpList.length !== 0 ?
                                <Row gutter={16}>
                                    <Col span={24}>
                                        <div className="Table_Scroll">
                                            <Table
                                                rowKey="Invoice"
                                                columns={this.Supplier_Invoice_Details_ByPOId}
                                                dataSource={SupplierInvoiceDetailsPopUpList}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: SupplierInvoiceDetailsPopUpList !== undefined ? SupplierInvoiceDetailsPopUpList.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </div>
                                    </Col>
                                </Row>
                                :
                                <>
                                    {/* ravikumar */}
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.InvoiceDropDown}
                                                    onValueSelect={this.onSelectInvoiceBySID}
                                                    defaultValue={this.state.MSID_InvoiceNumber}
                                                    AutocompleteOnChange={this.GetInvoiceBySIDAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.MSID_InvoiceNumber}
                                                    label={this.props.t('PODetailsInfo.Invoice_NO')}
                                                /><SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.InvUoMQtyDropDown}
                                                    onValueSelect={this.onSelectLoadUoMWithQty}
                                                    defaultValue={this.state.MSID_POType}
                                                    AutocompleteOnChange={this.LoadUoMWithQtyAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.MSID_POType}
                                                    label={this.props.t('PODetailsInfo.Inv_UoM_Qty')}
                                                /><SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_InvoiceQuantity"
                                                    //  maxLength={8}
                                                    value={this.state.MSID_InvoiceQuantity === 0 ? '' : this.state.MSID_InvoiceQuantity}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Invoice_Qty')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_InvDiscountInPercentage"
                                                    maxLength={3}
                                                    value={this.state.MSID_InvDiscountInPercentage === 0 ? '' : this.state.MSID_InvDiscountInPercentage}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Discount_In_Percentage')}</label>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_UnitPrice"
                                                    value={this.state.MSID_UnitPrice === 0 ? '' : this.state.MSID_UnitPrice}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Unit_Price')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_Tax"
                                                    maxLength={10}
                                                    value={this.state.MSID_Tax === 0 ? '' : this.state.MSID_Tax}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Tax')}</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="MSID_MfgDate"
                                                    autoComplete="off"
                                                    value={this.state.MSID_MfgDate !== 'Invalid date' || this.state.MSID_MfgDate !== null ? moment(this.state.MSID_MfgDate).format("YYYY-MM-DD") : ''}
                                                    max={this.state.MSID_ExpDate}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Mfg_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                                {
                                                    this.state.MfgDateIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="date"
                                                    name="MSID_ExpDate"
                                                    autoComplete="off"
                                                    min={this.state.MSID_MfgDate}
                                                    value={this.state.MSID_ExpDate !== 'Invalid date' || this.state.MSID_ExpDate !== null ? moment(this.state.MSID_ExpDate).format("YYYY-MM-DD") : ''}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Exp_Date')}</label>
                                                <CalendarOutlined className="Icon_Align" />
                                                {
                                                    this.state.ExpDateIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_BatchNo"
                                                    maxLength={6}
                                                    value={this.state.MSID_BatchNo}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Batch_No')}</label>
                                                {
                                                    this.state.BatchNoIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_MRP"
                                                    value={this.state.MSID_MRP === 0 ? '' : this.state.MSID_MRP}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.MRP')}</label>
                                                {
                                                    this.state.MRPIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_ProjectRefNo"
                                                    maxLength={8}
                                                    value={this.state.MSID_ProjectRefNo}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Project_Ref_No')}</label>
                                                {
                                                    this.state.ProjectRefNoIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_SerialNo"
                                                    maxLength={10}
                                                    value={this.state.MSID_SerialNo}
                                                    onChange={this.handleChange}
                                                />
                                                <label>{this.props.t('PODetailsInfo.Serial_No')}</label>
                                                {
                                                    this.state.SerialNoIsTrue ?
                                                        <span className="required-label"></span>
                                                        : ""
                                                }
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_HUSize"
                                                    value={this.state.MSID_HUSize === 0 ? '' : this.state.MSID_HUSize}
                                                    onChange={this.handleChange}
                                                    maxLength={2}
                                                />
                                                <label>{this.props.t('PODetailsInfo.HU_Size')}</label>
                                            </div>
                                        </Col>
                                        <Col span={6}>
                                        <div className="divFlex">
                                                <input type="text" required
                                                    autoComplete="off"
                                                    name="MSID_SupplierLot"
                                                    maxLength={10}
                                                    value={this.state.MSID_SupplierLot}
                                                    onChange={this.handleChange}
                                                />
                                                <label>Supplier Lot</label>
                                                </div>
                                        </Col>
                                        <Col className="gutter-row button-alignment" span={12}>
                                            <Button key="Clear" onClick={this.clearpop}>{this.props.t('PODetailsInfo.Clear')}<ClearOutlined /></Button>
                                            <Button key="Save" onClick={() => this.PopUpSaveUpdateSupplierInvoiceDetails()}>{this.props.t('PODetailsInfo.Save')}<SaveOutlined /></Button>
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Modal>
                    </Fragment>
                    {/* panel 2 add material pop up */}
                    {/* <Modal
                        visible={this.state.MD_visible}
                        title={this.props.t('PODetailsInfo.Save_SKU_Details')}
                        onOk={this.handleOkMD}
                        onCancel={this.handleCancelMD}
                        //className="POModel"
                        footer={[

                            <Button key="Close" onClick={this.handleCancelMD}>
                                {this.props.t('PODetailsInfo.Close')}<CloseOutlined />
                            </Button>,
                            <Button key="Clear" onClick={() => this.handleOkMD()}>
                                {this.props.t('PODetailsInfo.Clear')} <ClearOutlined />
                            </Button>,
                            <Button key="Save" onClick={() => this.SaveUpdateMaterialDetails()}>
                                {this.props.t('PODetailsInfo.Save')}<SaveOutlined />
                            </Button>
                        ]}
                    >
                        <>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.MaterialDropDown}
                                            onValueSelect={this.onSelectSearchMaterial_MD}
                                            defaultValue={this.state.MD_MCode}
                                            AutocompleteOnChange={this.SearchMaterialAutoComplete_MD}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MD_MCode}
                                            label={this.props.t('PODetailsInfo.SKU')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.POUoMQtyDropDown}
                                            onValueSelect={this.onSelectLoadUoMWithQty_MD}
                                            defaultValue={this.state.MD_BUoM1}
                                            AutocompleteOnChange={this.LoadUoMWithQtyAutoComplete_MD}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MD_BUoM1}
                                            label={this.props.t('PODetailsInfo.PO_UoM_Qty')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.KitDropDown}
                                            onValueSelect={this.onSelectKitID_MD}
                                            defaultValue={this.state.MD_KitCode}
                                            AutocompleteOnChange={this.GetKitIDAutoComplete_MD}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MD_KitCode}
                                            label={this.props.t('PODetailsInfo.Kit_ID')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="MD_POQuantity"
                                            autoComplete="off"
                                            // maxLength={8}
                                            value={this.state.MD_POQuantity === 0 ? '' : this.state.MD_POQuantity}
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('PODetailsInfo.Quantity')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                        </>
                    </Modal> */}
                    {/* /////////Pop Up of pannel 3 for Add invoice and edit */}
                    <Fragment>
                        <Modal
                            visible={this.state.SID_visible}
                            title={this.props.t('PODetailsInfo.Supplier_Invoice_Details')}
                            onOk={this.handleOkSID}
                            onCancel={this.handleCancelSID}
                            className="POModel"
                            footer={[
                                <Button key="back" onClick={this.handleCancelSID}>
                                    {this.props.t('PODetailsInfo.Close')}<CloseOutlined />
                                </Button>,
                                <Button key="Clear" onClick={this.handleOkSID}>
                                    {this.props.t('PODetailsInfo.Clear')}<ClearOutlined />
                                </Button>,
                                <Button key="Save" onClick={this.SID_SaveUpdateInvoice}>
                                    {this.props.t('PODetailsInfo.Save')} <SaveOutlined />
                                </Button>
                            ]}
                        >
                            <>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete="off"
                                                name="SID_InvoiceNumber"
                                                value={this.state.SID_InvoiceNumber}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.Invoice_NO')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="date"
                                                autoComplete="off"
                                                max={new Date().toISOString().split('T')[0]}
                                                //min={this.state.CreatedOn ? this.state.CreatedOn.slice(0, 10) : ""}
                                                name="SID_InvoiceDate"
                                                value={this.state.SID_InvoiceDate !== 'Invalid date' || this.state.SID_InvoiceDate !== null ? moment(this.state.SID_InvoiceDate).format("YYYY-MM-DD") : ''}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.Invoice_Date')}</label>
                                            <CalendarOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete="off"
                                                name="SID_InvoiceValue"
                                                value={this.state.SID_InvoiceValue === 0 ? '' : this.state.SID_InvoiceValue}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.Invoice_Value')}</label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete="off"
                                                name="SID_NetWeight"
                                                value={this.state.SID_NetWeight === 0 ? '' : this.state.SID_NetWeight}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.Net_Weight_kg')}</label>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.CurrencyDropDown}
                                                onValueSelect={this.onSelectCurrency_SID}
                                                defaultValue={this.state.SID_Code}
                                                AutocompleteOnChange={this.CurrencyDataAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.SID_Code}
                                                label={this.props.t('PODetailsInfo.Currency')}
                                            /><SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.SID_CountryDropDown}
                                                onValueSelect={this.onSelectCountries_SID}
                                                defaultValue={this.state.SID_InvCountryofOrigin}
                                                AutocompleteOnChange={this.CountriesAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.SID_InvCountryofOrigin}
                                                label={this.props.t('PODetailsInfo.Country_of_Origin')}
                                            /><SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete="off"
                                                name="SID_NoofPackages"
                                                value={this.state.SID_NoofPackages === 0 ? '' : this.state.SID_NoofPackages}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.No_Of_Packages')}</label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete="off"
                                                name="SID_GrossWeight"
                                                value={this.state.SID_GrossWeight === 0 ? '' : this.state.SID_GrossWeight}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PODetailsInfo.Gross_Weight_kg')}</label>
                                        </div>
                                    </Col>
                                </Row>
                            </>
                        </Modal>
                    </Fragment>
                    <div id="packingslip" className="packingslipnonne">

                        <div>
                            <div style={{ float: "left", marginLeft: '2px', fontSize: '12px' }}>
                                <b>Company Name</b>
                                {/* {this.state.Table.TenantName} */}
                                <br />
                                <b>Address</b>
                                <br />
                                <b>City </b>
                                <br />
                                <b>Phone </b>
                                <br />
                                <b>Fax</b>
                                <br />
                                <b>Website </b>
                                <br />
                                <br />
                            </div>
                            <div style={{ float: "right", marginRight: "50px", fontSize: '12px' }}>

                                <br />

                                <br />
                                <b>Date </b>
                                <br />
                                <b>PO No. </b>
                                <br />
                                <br />
                                <br />
                            </div>
                        </div>
                        <div>
                            <div style={{ float: "left", marginLeft: '2px', marginTop: "200px", fontSize: '12px' }}>
                                <b style={{ fontSize: '24px' }}>VENDOR</b>
                                <br />
                                <b>Company Name</b>
                                {/* {this.state.Table.TenantName} */}
                                <br />
                                <b>Address</b>
                                <br />
                                <b>City </b>
                                <br />
                                <b>Phone </b>
                                <br />
                                <b>Fax</b>
                                <br />
                                <b>Website </b>
                                <br />
                                <br />
                            </div>
                            <div style={{ float: "right", marginRight: "50px", marginTop: "200px", fontSize: '12px' }}>
                                <b style={{ fontSize: '24px' }}>SHIP TO</b>
                                <br />
                                <b>Company Name</b>
                                {/* {this.state.Table.TenantName} */}
                                <br />
                                <b>Address</b>
                                <br />
                                <b>City </b>
                                <br />
                                <b>Phone </b>
                                <br />
                                <b>Fax</b>
                                <br />
                                <b>Website </b>
                                <br />
                                <br />
                            </div>
                        </div>
                        <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse" }}>


                            <tr style={{ height: "15px", fontSize: '12px' }}>

                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>HU No.</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>HU Size</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>Picked Qty.</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>Total Vol.(m³)</b>
                                </td>
                            </tr>



                            <>
                                {(res: any) => (
                                    <>
                                        <tr style={{ height: "110px", fontSize: '12px' }}>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.HUNo}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.HUSize}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.pickedqty}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                { }
                                            </td>
                                        </tr>
                                    </>
                                )}

                            </>

                        </table>
                        <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse" }}>


                            <tr style={{ height: "15px", fontSize: '12px' }}>

                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>ITEM #</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>DESCRIPTION</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>QTY</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>UNIT PRICE</b>
                                </td>
                                <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                    <b>Total</b>
                                </td>
                            </tr>



                            <>
                                {(res: any) => (
                                    <>
                                        <tr style={{ height: "110px", fontSize: '12px' }}>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.HUNo}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.HUSize}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                {res.pickedqty}
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                { }
                                            </td>
                                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                                { }
                                            </td>
                                        </tr>
                                    </>
                                )}

                            </>

                        </table>

                        <div style={{ float: "right", marginRight: "50px", fontSize: '12px' }}>
                            <b>SUBTOTAL</b>
                            <br />
                            <b>TAX </b>
                            <br />
                            <b>SHIPPING</b>
                            <br />
                            <b>OTHER </b>
                            <br />
                            <b>TOTAL</b>
                            <br />
                        </div>
                    </div>

                </div>
            </Spin>
        )
    }
}
export default withTranslation()(PODetailsInfo);