import { Button, Col, Row, Layout, Table, Card, Modal, Input, Popover, Tag } from 'antd'
import { SearchOutlined, EyeFilled, CheckCircleFilled, CheckOutlined, PrinterFilled, FileExcelOutlined, FilePdfFilled, DeleteOutlined, CloseOutlined, CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { IKeyValueData, IPickList } from './PickListUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { PickListStoreCreation } from './PickListStore.store';
import { observer } from 'mobx-react';
import { PickListService } from './PickListService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import XLSX from 'xlsx-color';
import { Link } from 'react-router-dom';
// import { END_POINT_S3_Bucket } from '../../../Auth/Api/Endpoint';
import { Adminstration } from '../../../common/Services/AdminstrationAutoComplete/AdministrationAutoComplete';
import outbound from './../../../Assets/Images/release.svg';
import re_release from './../../../Assets/Images/re-release.svg';
import hand_pointer from './../../../Assets/Images/hand_pointer.svg';
import QRCode from "react-qr-code";
import ReleaseConfirmationComponent from '../../../common/ReleaseConfirmationComponent/ReleaseConfirmationComponent';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { DeliveryCreationService } from '../DeliveryCreation/DeliveryCreationService.service';

const { Content } = Layout;

@observer
class PickList extends React.Component<any, IPickList> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    PrintlableDropdownServiceobj: Adminstration;
    OutboundServiceobj: PickListService;
    DelOBDServiceobj: DeliveryCreationService;
    columns: any = [];
    data: any = [];
    UserInfo: UserInfoEntity;
    ViewModalcolumns: any = [];
    ViewSummerizedModalcolumns: any = [];
    PendingSKUListcolumns: any[];
    ReservedSKUListcolumns: any[];
    ReleaseConfirmationcolumns: any[];
    GroupOBDPopUpColumns: any[];
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.PrintlableDropdownServiceobj = new Adminstration();
        this.OutboundServiceobj = new PickListService();
        this.DelOBDServiceobj = new DeliveryCreationService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            VehicleNumberDropdownData: [],
            LoadingPointDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            PopupselectedRowKeys: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FromDate: '',
            ToDate: '',
            GroupOBDDropdownData: [],
            ModalVisible: false,
            SummerizedPickListModalVisible : false,
            PickModalVisible: false,
            GroupOBD: '',
            TableData: [],
            ViewPicklistModalTableData: [],
            ViewSummerizedPicklistModalTableData: [],
            FilterData: [],
            ViewPendingSKUListPicklistModalTableData: [],
            ViewReservedSKUListPicklistModalTableData: [],
            ReleaseConfirmationTable: [],
            ReleaseConfirmationModal: false,
            PendingSKUListModalVisible: false,
            ReservedSKUListModalVisible: false,
            VLPDID: 0,
            VLPDNumber: 0,
            VLPDDate: '',
            GroupOBDPopUpShow: false,
            LabelTypeID: 0,
            LabelType: '',
            LTropdownData: [],
            GroupOBDdetailsPopUpTable: [],
            PDFData: [],
            ReleaseConfirmationShow: false,
            ReReleaseConfirmationShow: false,
            ReleaseMessage: '',
            ReleaseMessageTitle: '',
            ReleaseConfirmationShow1: false,
            ReleaseMessage1: '',
            ReleaseMessageTitle1: '',
            searchText: '',
            vlpdid: 0,
            VehicleNumber: '',
            OBDNumber: '',
            LoadingPointID: 0,
            LoadingPoint: "",
            TokenNumberDropdownData : [],
            TokenNumber : '',
            StatusId : 0
        }

        this.columns = [
            { title: `${this.props.t('PickList.S_No')}`, dataIndex: 'sno' },
            {
                title: `${this.props.t('PickList.Group_OBD_No')}`, dataIndex: 'vlpdnumber', render: (text: any, record: any) =>
                    <span className='Nowrap' onClick={() => { this.GroupOBDdetailsPopUp(record) }} style={{ color: 'blue', cursor: 'pointer' }}>{text}<br /> <p style={{ fontSize: 11 }} >{`[${record.vlpddate}]`}</p></span>
            },
            // { title: `${this.props.t('PickList.Created_Date')}` ,dataIndex: 'vlpddate' },
            // { title: `${this.props.t('PickList.Picklist_Type')}`, dataIndex: 'picklisttype' },
            { title: `${this.props.t('PickList.Sorting_Type')}`, dataIndex: 'sortingtype' },
            { title: `${this.props.t('PickList.No_of_OBDs')}`, dataIndex: 'obdcount', align: 'right' },
            { title: `${this.props.t('PickList.Created_User')}`, dataIndex: 'createdby' },
            { title: `${this.props.t('PickList.Status')}`, dataIndex: 'status' },
            {
                title: `${this.props.t('PickList.ExpectedWeight')}`, dataIndex: 'ExpectedWeight', align: 'right',
                render: (text: any, record: any) =>
                    <Popover content={
                        <ol type='1'>
                            {record?.VehicleWeights?.split(',').length ? record?.VehicleWeights?.split(',').map((item: any, index: number) => (
                                <li key={index}>{item}</li>
                            )) : <li>{record?.VehicleWeights}</li>}
                        </ol>
                    }
                        title="Vehicle wise weights"
                    >
                        {text}
                    </Popover>
            },
            {
                title: `${this.props.t('PickList.Release')}`,
                render: (record: any) =>
                    <>{record.statusid !== 1 ? '' :
                        <span className="Icons" onClick={() => this.ReleaseConfirmPopup(record)}>
                            <img src={outbound} alt="outbound" />
                        </span>
                    }
                    </>,
                align: 'center'
            },
            { title: `${this.props.t('PickList.View')}`, render: (record: any) => <><EyeFilled onClick={() => this.GroupOBDModalVisible(record)} /></>, align: 'center' },
            { title: `${this.props.t('PickList.Summarize_View')}`, render: (record: any) => <span className='PendingSKUEye'><EyeFilled onClick={() => this.GroupOBDSummerizedPickListModalVisible(record)} style={{ color: 'orange' }}/></span>, align: 'center' },
            {
                title: `${this.props.t('PickList.Re_Release')}`,
                render: (record: any) =>
                    <>{record.statusid >= 2 || record.isReReleaseVisible == 1 ?
                        <span className="Icons" onClick={() => this.Re_ReleaseConfirmPopup(record)}>
                            <img src={re_release} alt="re_release" />
                        </span> : ""
                    }
                    </>,
                align: 'center'
            },
            { title: `${this.props.t('PickList.Reserved_SKU_List')}`, render: (record: any) => <><EyeFilled onClick={() => this.ReservedSKUOBDModalVisible(record)} /></>, align: 'center' },
            { title: `${this.props.t('PickList.Pending_SKU_List')}`, render: (record: any) => <span className='PendingSKUEye'>{record.statusid !== 1 ? '' : <EyeFilled onClick={() => this.PendingSKUOBDModalVisible(record)} style={{ color: 'orange' }} />}</span>, align: 'center' },
            // {
            //     title: `${this.props.t('PickList.Pick')}`, render: (record: any) =>
            //         <Link target="_blank" to={`${`/Outbound/BatchPickList/BatchPickList`}/${record.id}`}>
            //             <img src={hand_pointer} alt="Pickimage" className="PickIconImg" style={{ width: '12px' }} />
            //          </Link>,
            //     align: 'center'
            // },
            { title: `${this.props.t('PickList.Verify')}`, render: (record: any) => <>{record.statusid !== 5 ? '' : <CheckCircleFilled onClick={record.status === "Closed" ? () => false : () => this.ReleaseConfirmPopupVerify(record)} style={{ color: record.status === "Closed" ? 'green' : 'orange', cursor: record.status === "Closed" ? 'no-drop' : 'pointer' }} />}</>, align: 'center' },
            // { title: `${this.props.t('PickList.PDF')}`, render: (record: any) => <><FilePdfFilled onClick={() => { this.DownloadPDF(record) }} style={{ color: 'var(--menu)', fontSize: '14px' }} /></>, align: 'center' }
        ];

        this.ViewModalcolumns = [
            // { title: 'S. No.', dataIndex: 'SlNo', align: 'right', width: 10 },
            { title: `${this.props.t('PickList.Vehicle_Number')}`, dataIndex: 'VehicleNo' },
            { title: `${this.props.t('PickList.Loading_Point')}`, dataIndex: 'LoadingPoint', render: (text: any, record : any) => text ? <Tag color={record.IsOlder === 1 ? 'red' : 'geekblue'} key={record.key}>{text}</Tag> : <></>},
            { title: `${this.props.t('PickList.Token_Number')}`, dataIndex: 'TokenNumber' },
            { title: `${this.props.t('PickList.Delivery_No')}`, render: (record: any) => <span className='Nowrap'>{record.OBDNo}<br />  <p style={{ fontSize: 11 }} >{`[${record.sonumber}]`}</p></span> }, 
            { title: `${this.props.t('PickList.Customer_Name')}`, dataIndex: 'Customer' },
            { title: `${this.props.t('PickList.Customer_Code')}`, dataIndex: 'customercode' },
            {
                title: `${this.props.t('PickList.SKU')}`, dataIndex: 'SKU',
                render: (text: any, record: any) =>
                    <span className='Nowrap' style={{ position: 'relative', zIndex: 999 }}>{text}</span>
            },
            { title: `${this.props.t('PickList.Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('PickList.GRADE')}`, dataIndex: 'GRADE' },
            // { title: 'OBD Date', dataIndex: 'OBDDate' },
            // { title: 'SO No.', dataIndex: 'sonumber' },
            // { title: `${this.props.t('PickList.Line_Number')}`, dataIndex: 'LineNumber', align: 'right' },
            { title: `${this.props.t('PickList.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('PickList.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('PickList.Batch_No')}`, dataIndex: 'BatchNo' },
            // { title: `${this.props.t('PickList.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('PickList.Project_RefNo')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('PickList.Location')}`, dataIndex: 'Location' },
            // { title: 'Customer Name', render: (record: any) => <>{record.Customer}<br />{"["}{record.customercode}{"]"}</> },
            // { title: 'Customer Code', dataIndex: 'customercode' },
            { title: `${this.props.t('PickList.OBD_Qty')}`, dataIndex: 'OBDQty', align: 'right' },
            { title: `${this.props.t('PickList.Released_Qty')}`, dataIndex: 'assignedquantity', align: 'right' },
            { title: `${this.props.t('PickList.Picked_Qty')}`, dataIndex: 'pickedqty', align: 'right' },
            { title: `${this.props.t('PickList.Sorting_Qty')}`, dataIndex: 'sortingqty', align: 'right' },
            { title: `Load Qty.`, dataIndex: 'LoadQty', align: 'right' },
            // {
            //     title: `${this.props.t('PickList.Modify_OBD_Qty')}`, dataIndex: 'ModifyQty', align: 'right',
            //     render: (text: any, record: any) => <>
            //         <input type='text' value={text} onChange={(e) => { this.handleChangeQty(e, record) }} style={{ width: '60px', background: 'var(--card)' }} />
            //     </>
            // },
        ];
        this.ViewSummerizedModalcolumns = [
            { title: `${this.props.t('PickList.Loading_Point')}`, dataIndex: 'LoadingPoint', render: (text: any, record : any) => text ? <Tag color={record.IsOlder === 1 ? 'red' : 'geekblue'} key={record.key}>{text}</Tag> : <></>},
            { title: `${this.props.t('PickList.Token_Number')}`, dataIndex: 'TokenNumber' },
            { title: `${this.props.t('PickList.Delivery_No')}`, render: (record: any) => <span className='Nowrap'>{record.OBDNo}<br />  <p style={{ fontSize: 11 }} >{`[${record.sonumber}]`}</p></span> },
            { title: `${this.props.t('PickList.Customer_Name')}`, dataIndex: 'CustomerName' },
            { title: `${this.props.t('PickList.Customer_Code')}`, dataIndex: 'CustomerCode' },
            {
                title: `${this.props.t('PickList.SKU')}`, dataIndex: 'SKU',
                render: (text: any, record: any) =>
                    <span className='Nowrap' style={{ position: 'relative', zIndex: 999 }}>{text}</span>
            },
            { title: `${this.props.t('PickList.Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('PickList.GRADE')}`, dataIndex: 'GRADE' },
            { title: `${this.props.t('PickList.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('PickList.OBD_Qty')}`, dataIndex: 'OBDQty', align: 'right' },
            { title: `${this.props.t('PickList.Released_Qty')}`, dataIndex: 'assignedquantity', align: 'right' },
            { title: `${this.props.t('PickList.Picked_Qty')}`, dataIndex: 'pickedqty', align: 'right' },
            { title: `${this.props.t('PickList.Sorting_Qty')}`, dataIndex: 'sortingqty', align: 'right' },
            { title: `Load Qty.`, dataIndex: 'LoadQty', align: 'right' }
        ];

        this.PendingSKUListcolumns = [
            { title: `${this.props.t('PickList.Loading_Point')}`, dataIndex: 'LoadingPoint',width: 80 },
            { title: `${this.props.t('PickList.SKU')}`, dataIndex: 'sku', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('PickList.Description')}`, dataIndex: 'mdescription' },
            { title: `${this.props.t('PickList.Group_OBD_Qty')}`, dataIndex: 'assignedquantity', align: 'right' },
            { title: `${this.props.t('PickList.Release_Qty')}`, dataIndex: 'pickedqty', align: 'right' },
            { title: `${this.props.t('PickList.Pending_Qty')}`, dataIndex: 'pendingquantity', align: 'right' },
        ];
        this.ReservedSKUListcolumns = [
            { title: `${this.props.t('PickList.Loading_Point')}`, dataIndex: 'LoadingPoint', width : 120 },
            { title: `${this.props.t('PickList.VLPD_Number')}`, dataIndex: 'VLPDNumber', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('PickList.OBDNumber')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('PickList.MCode')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('PickList.MDescription')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('PickList.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('PickList.Grade')}`, dataIndex: 'Grade' },
            { title: `${this.props.t('PickList.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('PickList.Reserved_Quantity')}`, dataIndex: 'ReservedQuantity', align: 'center' }
        ];
        this.ReleaseConfirmationcolumns = [
            //{ title: `${this.props.t('PickList.OBD_Number')}`, dataIndex: 'obdnumber' },
            { title: `${this.props.t('PickList.SKU')}`, dataIndex: 'mcode' },
            { title: `${this.props.t('PickList.SO_Qty')}`, dataIndex: 'soquantity', align: 'right' },
            { title: `${this.props.t('PickList.Available_Qty')}`, dataIndex: 'availablequantity', align: 'right' },
            { title: `${this.props.t('PickList.Pending_Qty')}`, dataIndex: 'pendingquantity', align: 'right' },
        ]

        this.GroupOBDPopUpColumns = [
            { title: `${this.props.t('PickList.OBD_No')}`, dataIndex: 'OBDNo' },
            { title: `${this.props.t('PickList.Customer')}`, dataIndex: 'Customer' },
            // { title: `${this.props.t('PickList.No_of_SKUs')}`, dataIndex: 'NoOfSKU', align: 'right' },
            { title: `${this.props.t('PickList.Total_Qty')}`, dataIndex: 'OBDQty', align: 'right' },
            {
                title: `${this.props.t('PickList.Delete')}`,  align: 'center',render: (record: any) => 
                    <span>{record.StatusId === 1 ? <DeleteOutlined onClick={() => this.DeleteItem(record)} /> : <></>}</span>
            }
        ]
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            VehicleNumberDropdownData :[],
            TokenNumberDropdownData : [],
            LoadingPointDropdownData : []
        })
    }

    handleChangeQty(e: any, record: any) {
        const re = /^\d{0,5}(\.\d{0,4})?$/
        var ModifyQty = (e.target.value);
        if (e.target.value === "" || re.test(e.target.value)) {
            var ReleaseOBDItemsDataTemp = this.state.ViewPicklistModalTableData
            var index = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.outbound_customerpoid === record.outbound_customerpoid);
            if (ModifyQty > record.OBDQty) {
                e.preventDefault()
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Enter_LessThan_OBD_Quantity')}`)
                ReleaseOBDItemsDataTemp[index].ModifyQty = '';
                this.setState({ ViewPicklistModalTableData: ReleaseOBDItemsDataTemp });
            }
            else {
                ReleaseOBDItemsDataTemp[index].ModifyQty = ModifyQty;
                this.setState({ ViewPicklistModalTableData: ReleaseOBDItemsDataTemp, sticky_show: false });
            }
        }
    }

    handleChangeFilter = (e: any) => {
        let searchInput = e.target.value;
        let { FilterData } = this.state;
        let filteredData = FilterData.filter((value: any) => {
            return (
                value.SKU.toLowerCase().includes(searchInput.toLowerCase())
            );
        });
        this.setState({ ...this.state, [e.target.name]: e.target.value, ViewPicklistModalTableData: filteredData, sticky_show: false });
        this.forceUpdate()
    }

    async ReleaseConfirmPopup(record: any) {
        this.setState({
            VLPDID: record.id,
            // UpdatedBy: this.UserInfo.UserID,
            ReleaseConfirmationShow: true,
            ReleaseMessage: `${this.props.t('PickList_StickyMsg.Are_you_sure_you_want_to_release')}`,
            sticky_show: false
        })
    }

    VLPDReleaseItems = async (releaseconfirmation: any) => {
        this.setState({ ReleaseConfirmationShow: false, sticky_show: false })
        if (releaseconfirmation) {
            let VLPDReleaseItemsEntityObject = {
                "vlpdid": this.state.VLPDID,
                "userid": this.UserInfo.UserID,
                "allowpartial": 0
            }
            const res: any = await PickListStoreCreation.getReleaseVLPDItemsStore(VLPDReleaseItemsEntityObject);
            if (res.Table[0]?.Success) {
                this.stickyText(true, 'success', 'Success', res.Table[0]?.Success);
                setTimeout(() => {
                    this.GetPickListData()
                }, 2000)
            }
            else {
                this.stickyText(true, 'warning', 'warning', res.Table[0]?.Error);
                if (res.Table1.length) {
                    const workSheet = XLSX.utils.json_to_sheet(res.Table1);
                    const workBook = XLSX.utils.book_new()
                    var len = Object.keys(res.Table1[0]).length + 65;
                    for (let i = 65; i < len; i++) {
                        workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                    }
                    workSheet['!cols'] = [{ width: 15 }, { width: 18 }, { width: 22 }, { width: 25 }, { width: 15 }, { width: 15 }, { width: 18 }, { width: 22 }, { width: 25 }, { width: 15 }, { width: 15 }, { width: 18 }, { width: 22 }, { width: 25 }, { width: 15 }];

                    XLSX.utils.book_append_sheet(workBook, workSheet, "NoStockSKUList")
                    XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
                    XLSX.writeFile(workBook, "NoStockSKUList.xlsx")
                }
                // this.setState({ ReleaseConfirmationTable: res.Table1, ReleaseConfirmationModal: !this.state.ReleaseConfirmationModal, sticky_show: false })
            }
        }
    }
    async Re_ReleaseConfirmPopup(record: any) {
        this.setState({
            VLPDID: record.id,
            // UpdatedBy: this.UserInfo.UserID,
            ReReleaseConfirmationShow: true,
            ReleaseMessage: `${this.props.t('PickList_StickyMsg.Are_you_sure_you_want_to_Re_release')}`,
            sticky_show: false
        })
    }
    ReReleaseVLPDItems = async (releaseconfirmation: any) => {
        this.setState({ ReReleaseConfirmationShow: false, sticky_show: false })
        if (releaseconfirmation) {
            let VLPDReleaseItemsEntityObject = {
                "VLPDID": this.state.VLPDID,
                "userid": this.UserInfo.UserID,
                "allowpartial": 1
            }
            const res: any = await this.OutboundServiceobj.VLPDRegenerateService(VLPDReleaseItemsEntityObject);
            const data = JSON.parse(res?.data?.result)?.Table[0]
            if (data?.Success) {
                this.stickyText(true, 'success', 'Success', data.Success);
                setTimeout(() => {
                    this.setState({ ReleaseConfirmationModal: false })
                    this.GetPickListData()
                }, 2000)

            }
            else if (data?.Error) {
                this.stickyText(true, 'error', 'Error', data.Error);
                // this.setState({ ReleaseConfirmationTable: res.Table1, ReleaseConfirmationModal: !this.state.ReleaseConfirmationModal })
            }
            else {
                this.stickyText(true, 'warning', 'warning', `Error While Creation`);
            }
        }
    }

    GroupOBDdetailsPopUp = async (record: any) => {
        let GroupOBDdetailsEntityObject = {
            "vlpdid": record.id
        }
        const res: any = await this.OutboundServiceobj.getGroupOBDDetailsPopUpService(GroupOBDdetailsEntityObject);
        var getData: any = JSON.parse(res.data.result).Table
        const vlpdid = getData[0]?.VLPDId;
        this.setState({ GroupOBDPopUpShow: true, GroupOBDdetailsPopUpTable: getData,VLPDID : vlpdid, StatusId: record.statusid, sticky_show: false })
    }

    DownloadPDF = async (record: any) => {
        let DownloadPDFEntityObject = {
            "vlpdid": record.id,
            "loginaccountid": this.UserInfo.AccountID,
            "logintanentid": this.state.TenantID,
            "loginuserid": this.UserInfo.UserID
        }
        const res: any = await this.OutboundServiceobj.getDownloadPDFService(DownloadPDFEntityObject);
        var getData: any = JSON.parse(res.data.result)
        this.setState({ PDFData: getData })
        var htmlToPrint = '' +
            '<style type="text/css">' +
            '</style>';
        var divContents = document.getElementById("DownloadPDF")?.innerHTML;

        var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        var URL = "/Outbound/PickList/";
        var a: any = window.open(URL, "_blank", strWindowFeatures);
        a.document.write('<html>');
        a.document.write('<body > <h1>');
        a.document.write(divContents);
        a.document.write(htmlToPrint);
        a.document.write('</body></html>');
        a.print();

        a.onmousemove = function () {
            a.close();
        }
    }

    GroupOBDModalVisible = async (record: any) => {
        let ViewPickListEntityObject = {
            "vlpdid": record.id,
        }
        const res: any = await PickListStoreCreation.getViewPickListStore(ViewPickListEntityObject);
        this.setState({ ViewPicklistModalTableData: res, FilterData: res, VLPDNumber: record.vlpdnumber, VLPDDate: record.vlpddate, ModalVisible: !this.state.ModalVisible, sticky_show: false })
    }

    GroupOBDSummerizedPickListModalVisible = async (record: any) => {
        let ViewPickListSummerizeEntityObject = {
            "vlpdid": record.id,
        }
        const res: any = await PickListStoreCreation.getViewPickListSummarizeStore(ViewPickListSummerizeEntityObject);
        this.setState({ ViewSummerizedPicklistModalTableData: res, FilterData: res, VLPDNumber: record.vlpdnumber, VLPDDate: record.vlpddate, SummerizedPickListModalVisible: !this.state.SummerizedPickListModalVisible, sticky_show: false })
    }

    PendingSKUOBDModalVisible = async (record: any) => {
        let PendingSKUListEntityObject = {
            "vlpdid": record.id,
        }
        const res: any = await PickListStoreCreation.getPendingSKUListStore(PendingSKUListEntityObject);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.NoData')}`);
            return false;
        }
        this.setState({ ViewPendingSKUListPicklistModalTableData: res, PendingSKUListModalVisible: !this.state.PendingSKUListModalVisible, sticky_show: false })
    }
    ReservedSKUOBDModalVisible = async (record: any) => {
        let PendingSKUListEntityObject = {
            "vlpdid": record.id,
        }
        const res: any = await PickListStoreCreation.getReservedSKUListStore(PendingSKUListEntityObject);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning',`${this.props.t('PickList_StickyMsg.NoData')}`);
            return false;
        }
        this.setState({ ViewReservedSKUListPicklistModalTableData: res, ReservedSKUListModalVisible: !this.state.ReservedSKUListModalVisible, sticky_show: false })
    }

    async ReleaseConfirmPopupVerify(record: any) {

        this.setState({
            // VLPDID: record.id,
            // UpdatedBy: this.UserInfo.UserID,
            vlpdid: record.id,
            ReleaseConfirmationShow1: true,
            ReleaseMessage1: `${this.props.t('PickList_StickyMsg.Are_you_sure_you_want_to_Verify')}`,
            sticky_show: false
        })
    }

    VerifyPickList = async (releaseconfirmation: any) => {

        this.setState({ ReleaseConfirmationShow1: false, sticky_show: false })
        if (releaseconfirmation) {
            let VerifyPickListEntityObject = {
                "vlpdid": this.state.vlpdid,
                "userid": this.UserInfo.UserID,
            }

            const res: any = await PickListStoreCreation.getVerifyickListStore(VerifyPickListEntityObject);

            if (res[0].N === -1) {
                this.stickyText(true, 'warning', 'warning', `${this.props.t('PickList_StickyMsg.Picking_Pending')}`);
            }
            else if (res[0].N === -2) {
                this.stickyText(true, 'warning', 'warning', `${this.props.t('PickList_StickyMsg.Sorting_Pending')}`);
            }
            else {
                this.stickyText(true, 'success', 'Success', `${this.props.t('PickList_StickyMsg.Successfully_Verified')}`);
                setTimeout(() => {
                    this.GetPickListData()
                }, 2000)
            }
        }

    }

    ViewPickModal = async (record: any) => {
        this.setState({ PickModalVisible: !this.state.PickModalVisible })
    }

    DeleteItem = async (record: any) => {
       let DeleteVLPDOBDEntityObject  = {
            VLPDID : record.VLPDId,
            OutboundID : record.OutboundId,
            userid : this.UserInfo.UserID
       }
        const res: any = await this.OutboundServiceobj.DeleteVLPDOBDService(DeleteVLPDOBDEntityObject);
        var getData = JSON.parse(res.data.result).Table[0];
        if (res.status === 200) {
            if(getData.Success){
                this.setState({ GroupOBDPopUpShow : false });
                this.stickyText(true, "success", "Success", getData.Success);
            }
        }
    }

    SaveNewOBD = async(record: any) => {
        let SaveVLPDOBDEntityObject = {
            OBDNumber : this.state.OBDNumber,
            VLPDID : this.state.VLPDID,
            userid : this.UserInfo.UserID
        }
         const res: any = await this.OutboundServiceobj.AddVLPDOBDService(SaveVLPDOBDEntityObject);
         var getData = JSON.parse(res.data.result).Table;
         if (res.status === 200) {
            if(getData[0]?.Success){
                this.stickyText(true, "success", "Success", getData[0]?.Success);
                this.setState({ GroupOBDPopUpShow : false , OBDNumber : '' })
            }
            else if(getData[0]?.Error){
                this.stickyText(true, "error", "Error", getData[0]?.Error);
                this.setState({ OBDNumber : '' })
            }
        }
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "", GroupOBD: '', GroupOBDDropdownData: [], TenantDropdownData: [] })
            await PickListStoreCreation.ClearStore();
        }
        this.ClearDropdownData();
        let WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData: any = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }

    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "" })
        this.ClearDropdownData();
    }

    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: '', TenantDropdownData: [], GroupOBD: "", GroupOBDDropdownData: [] })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }

    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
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
        const res: any = await this.OutboundServiceobj.getGroupOBDService(GroupOBDEntityObject);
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
        const res: any = await this.DelOBDServiceobj.getVehicleNumberForOBDService(SOTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].VehicleNo })
                }
                this.setState({ VehicleNumberDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectVehicleNumber = (data: any) => {
        this.setState({ VehicleNumber: data[0].value });
        this.ClearDropdownData();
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
            "WarehouseID": this.state.WarehouseID,
            "flag": 2
        };
        const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(LableDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PalletManagement_StickyMsg.Please_Add_Label_In_Warehouse')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].tenantbarcodetypeid,
                    value: getData[i].printdesc,
                });
            }
        }
        this.setState({ LTropdownData: tempData });
    };
    onSelectLabel = (data: IKeyValueData[]) => {
        this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value, sticky_show: false });
        this.ClearDropdownData();
    };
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
    handleCancelModel = () => {
        this.setState({ ModalVisible: false, SummerizedPickListModalVisible: false, PopupselectedRowKeys: [], sticky_show: false, ViewPicklistModalTableData: [],ViewSummerizedPicklistModalTableData: [], FilterData: [], searchText: '' })
    }

    handleCancelPickModal = () => {
        this.setState({ PendingSKUListModalVisible: false, sticky_show: false })
    }
    handleCancelReservedModal = () => {
        this.setState({ ReservedSKUListModalVisible: false, sticky_show: false })
    }

    handleCancelReleaseConfirmationModal = () => {
        this.setState({ ReleaseConfirmationModal: false, VLPDID: 0, sticky_show: false })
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
    async GetPickListData() {
        this.setState({ TableData: [] })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        let PickListTableEntityObject =
        {
            "TenantId": this.state.TenantID,
            "UserId": this.UserInfo.UserID,
            "loginaccountid": this.UserInfo.AccountID,
            "loginuserid": this.UserInfo.UserID,
            "logintanentid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID,
            "vlpdno": this.state.GroupOBD,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate,
            "OBDNumber": this.state.OBDNumber,
            "loadingpointid": this.state.LoadingPointID,
            "VehicleNo": this.state.VehicleNumber,
            "TokenNumber" : this.state.TokenNumber
        };
        const res: any = await PickListStoreCreation.getPickListStore(PickListTableEntityObject);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.NoData')}`);
            this.setState({
                TableData: []
            })
            setTimeout(() => {
                this.setState({ sticky_show: false })
            }, 2000)
            return false;
        }
        else {
            this.setState({ TableData: res, sticky_show: false })
            this.forceUpdate();
        }
    }

    async componentDidMount() {
        document.title = "FalconWMS - Group OBD List";
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    onSelectChangePopUp = (PopupselectedRowKeys: any) => {
        this.setState({ PopupselectedRowKeys, sticky_show: false });
    };

    UpdateViewPickListData = async () => {
        if (this.state.PopupselectedRowKeys.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_select_at_least_one_SO')}`);
            return false;
        }
        let Datalength = this.state.PopupselectedRowKeys.length
        let tempTableData = []
        let tempJsonData: any = []
        for (let i = 0; i < Datalength; i++) {
            var index = this.state.ViewPicklistModalTableData.findIndex((data: any) => data.outbound_customerpoid === this.state.PopupselectedRowKeys[i])
            if (index > -1) {
                tempTableData.push(this.state.ViewPicklistModalTableData[index])
            }
            var Value: any = tempTableData[i].ModifyQty
            if (Value === undefined || Value === null || Value === "") {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Enter_Modified_Quantity_for_every_selected_row')}`);
                return false;
            }
            // if (Value === "0") {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.Please_Enter_Modified_Quantity_More_than_Zero')}`);
            //     return false;
            // } Suggested by Kishore.K
            tempJsonData.push({
                "Outbound_CustomerPOID": tempTableData[i].outbound_customerpoid,
                "quantity": Number(tempTableData[i].ModifyQty)
            })
        }
        let UpdatePickListEntityObject =
        {
            'inputjson': AesEncryption.encrypt(JSON.stringify(tempJsonData)),
            'userid': this.UserInfo.UserID
        };
        const res: any = await PickListStoreCreation.getUpdatePickListStore(UpdatePickListEntityObject);
        if (res[0].N === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickList_StickyMsg.NoData')}`);
            return false;
        }
        else if (res[0].N === 1) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('PickList_StickyMsg.Successfully_Updated')}`);
            this.GetPickListData() // Suggested by Haritha.M
        }
        setTimeout(() => {
            this.setState({ PopupselectedRowKeys: [], ModalVisible: false, ViewPicklistModalTableData: [], sticky_show: false })
            this.forceUpdate();
        }, 2000)
    }

    Print = () => {

        var htmlToPrint = '' +
            '<style type="text/css">' +
            '</style>';

        var divContents = document.getElementById("GroupOBDModel")?.innerHTML;
        var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        var URL = "/Outbound/GroupOutboundList//";
        var a: any = window.open(URL, "_blank", strWindowFeatures);
        a.document.write('<html>');
        a.document.write('<body > <h1>');
        a.document.write(divContents);
        a.document.write(htmlToPrint);
        a.document.write('</body></html>');
        a.print();
        a.onmousemove = function () {
            a.close();
        }
    }
    PrintSummerizedDataExport = () => {

        var htmlToPrint = '' +
            '<style type="text/css">' +
            '</style>';

        var divContents = document.getElementById("SummarizedGroupOBDModel")?.innerHTML;
        var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        var URL = "/Outbound/GroupOutboundList//";
        var a: any = window.open(URL, "_blank", strWindowFeatures);
        a.document.write('<html>');
        a.document.write('<body > <h1>');
        a.document.write(divContents);
        a.document.write(htmlToPrint);
        a.document.write('</body></html>');
        a.print();
        a.onmousemove = function () {
            a.close();
        }
    }

    export = async () => {
        var tempdata: any = []

        for (var j = 0; j < this.state.ViewPendingSKUListPicklistModalTableData.length; j++) {
            tempdata.push({
                SKU: this.state.ViewPendingSKUListPicklistModalTableData[j].sku,
                Description: this.state.ViewPendingSKUListPicklistModalTableData[j].mdescription,
                'Assigned Qty.': this.state.ViewPendingSKUListPicklistModalTableData[j].assignedquantity,
                'Release Qty.': this.state.ViewPendingSKUListPicklistModalTableData[j].pickedqty,
                'Pending Qty.': this.state.ViewPendingSKUListPicklistModalTableData[j].pendingquantity
            })
        }
        if (tempdata.length) {
            const workSheet = XLSX.utils.json_to_sheet(tempdata);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(tempdata[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 15 }, { width: 18 }, { width: 22 }, { width: 25 }, { width: 15 }];

            XLSX.utils.book_append_sheet(workBook, workSheet, "VLPDPendingSKUList")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "VLPDPendingSKUList.xlsx")
        }
    }

    public render() {
        const { PickListViewReport, PickListViewSummarizeReport } = PickListStoreCreation
        const { PopupselectedRowKeys } = this.state;
        const { t } = this.props;
        const PopUprowSelection = { PopupselectedRowKeys, onChange: this.onSelectChangePopUp };
        return (
            <>
                <div>
                    <Content>
                        <div className="site-layout-background layout_height" >
                            <>
                                {
                                    this.state.ReleaseConfirmationShow ?
                                        <ReleaseConfirmationComponent
                                            display={this.state.ReleaseConfirmationShow}
                                            ReleaseMessageTitle={this.state.ReleaseMessageTitle}
                                            ReleaseMessage={this.state.ReleaseMessage}
                                            sendData={this.VLPDReleaseItems}
                                        />
                                        :
                                        <></>
                                }
                                {
                                    this.state.ReReleaseConfirmationShow ?
                                        <ReleaseConfirmationComponent
                                            display={this.state.ReReleaseConfirmationShow}
                                            ReleaseMessageTitle={this.state.ReleaseMessageTitle}
                                            ReleaseMessage={this.state.ReleaseMessage}
                                            sendData={this.ReReleaseVLPDItems}
                                        />
                                        :
                                        <></>
                                }
                                {
                                    this.state.ReleaseConfirmationShow1 ?
                                        <ReleaseConfirmationComponent
                                            display={this.state.ReleaseConfirmationShow1}
                                            ReleaseMessageTitle={this.state.ReleaseMessageTitle1}
                                            ReleaseMessage={this.state.ReleaseMessage1}
                                            sendData={this.VerifyPickList}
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
                                    <Col className='gutter-row' span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.WHDropdownData}
                                                defaultValue={this.state.WHCode}
                                                onValueSelect={this.onSelectwarehouse}
                                                AutocompleteOnChange={this.WarehouseAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.WHCode}
                                                label={t('PickList.Warehouse')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className='gutter-row' span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.TenantDropdownData}
                                                defaultValue={this.state.TenantName}
                                                onValueSelect={this.onSelectTenant}
                                                AutocompleteOnChange={this.TenantAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.TenantName}
                                                label={t('PickList.Tenant')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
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
                                                label={t('PickList.Group_OBD_No')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="OBDNumber"
                                                autoComplete='off'
                                                value={this.state.OBDNumber}
                                                onChange={this.handleChange}
                                            />
                                            <label>{t('PickList.OBD_Number')}</label>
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
                                            <input
                                                type="date"
                                                autoComplete="off"
                                                maxLength={20}
                                                max={this.state.ToDate}
                                                name="FromDate"
                                                value={
                                                    this.state.FromDate !== "Invalid date" ||
                                                        this.state.FromDate !== null
                                                        ? this.state.FromDate : ''
                                                }
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('PickList.From_Date')}</label>
                                            <CalendarOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className='gutter-row' span={6}>
                                        <div className="divFlex">
                                            <input
                                                type="date"
                                                autoComplete="off"
                                                maxLength={20}
                                                min={this.state.FromDate}
                                                name="ToDate"
                                                value={
                                                    this.state.ToDate !== "Invalid date" || this.state.ToDate !== null ? this.state.ToDate : ""
                                                }
                                                onChange={this.handleChange}
                                            />

                                            <label>{this.props.t('PickList.To_Date')}</label>
                                            <CalendarOutlined className="Icon_Align" />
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
                                    <Col className='gutter-row button-alignment' span={18}>
                                        <Button onClick={() => this.GetPickListData()}>{this.props.t('PickList.Search')}<SearchOutlined /></Button>
                                        {/* <Button>Clear<ClearOutlined /></Button> */}
                                    </Col>
                                </Row>
                                {this.state.TableData.length <= 0 ? <></> :
                                    <>
                                        <Row gutter={16}>
                                            <Col span={24} className="Table_Scroll">
                                                <Table
                                                    rowKey="sno"
                                                    columns={this.columns}
                                                    dataSource={this.state.TableData}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: this.state.TableData !== undefined ? this.state.TableData.length <= 25 ? true : false : true
                                                    }}
                                                />
                                            </Col>
                                        </Row>
                                    </>
                                }
                                <div id='GroupOBDModel' style={{ display: 'none' }} >
                                    <h2 style={{ width: "100%", textAlign: "center" }}>{this.props.t('PickList.Batch_Pick_List')}</h2>
                                    <div className="logo1" style={{ width: "100%" }}>
                                        <div style={{ display: 'block' }}>
                                            <img src={""} style={{ height: 50, float: "left", width: 200 }} alt="logo1" />
                                            <br />
                                            <br />
                                        </div>
                                        <div style={{ float: 'right', marginTop: '-45px' }}>
                                            <p style={{ textAlign: "left", fontSize: 15 }}>{this.props.t('PickList.VLPD_Number')} :- {this.state.VLPDNumber}</p>
                                            <p style={{ textAlign: "left", fontSize: 15 }}>{this.props.t('PickList.Date')} :- {this.state.VLPDDate}</p>
                                        </div>
                                        <div>
                                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                                <thead style={{ fontSize: '14px' }}>
                                                    <tr>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Vehicle_Number')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Loading_Point')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Token_Number')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.OBD_No')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.SO_No')}.
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Customer_Name')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Customer_Code')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.SKU')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Description')}
                                                        </th>
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                    OBD Date
                                                </th> */}
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Line_Number')}
                                                        </th> */}
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Mfg_Date')}
                                                        </th> */}
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Exp_Date')}
                                                        </th> */}
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Batch_No')}
                                                        </th>
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Serial_No')}
                                                        </th> */}
                                                        {/* <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Project_RefNo')}
                                                        </th> */}
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Location')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.city')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.OBD_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Released_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Picked_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Sorting_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Load_Qty')}
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {this.state.ViewPicklistModalTableData.map((res: any, index: any) => (
                                                        <tr style={{ fontSize: '12px', textAlign: "center", }} key={index}>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.VehicleNo}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.LoadingPoint}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.TokenNumber}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.OBDNo}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.sonumber}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.Customer}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.customercode}
                                                            </td>
                                                            <td style={{ border: '1px solid black', whiteSpace: 'normal' }}>
                                                                {res.SKU}
                                                            </td>
                                                            <td style={{ border: '1px solid black', whiteSpace: 'normal' }}>
                                                                {res.MDescription}
                                                            </td>
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                        {res.OBDDate}
                                                    </td> */}
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                                {res.LineNumber}
                                                            </td> */}
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                                {res.MfgDate}
                                                            </td> */}
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                                {res.ExpDate}
                                                            </td> */}
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.BatchNo}
                                                            </td>
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                                {res.SerialNo}
                                                            </td> */}
                                                            {/* <td style={{ border: '1px solid black' }}>
                                                                {res.ProjectRefNo}
                                                            </td> */}
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.Location}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.City}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.OBDQty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.assignedquantity}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.pickedqty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.sortingqty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.LoadQty}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                                <tfoot>
                                                    <tr style={{ fontSize: '12px', fontWeight: 'bold', backgroundColor: '#f0f0f0' }}>
                                                        <td style={{ border: '1px solid black', textAlign: "center" }} colSpan={12}>Total</td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewReport?.[0]?.TotalOBDQty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewReport?.[0]?.Totalassignedquantity ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewReport?.[0]?.Totalpickedqty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewReport?.[0]?.Totalsortingqty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewReport?.[0]?.TotalLoadQty ?? 0}
                                                        </td>
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                <div id='SummarizedGroupOBDModel' style={{ display: 'none' }} >
                                    <h2 style={{ width: "100%", textAlign: "center" }}>{this.props.t('PickList.Summerized_Pick_List')}</h2>
                                    <div className="logo1" style={{ width: "100%" }}>
                                        <div style={{ display: 'block' }}>
                                            <img src={""} style={{ height: 50, float: "left", width: 200 }} alt="logo1" />
                                            <br />
                                            <br />
                                        </div>
                                        <div style={{ float: 'right', marginTop: '-45px' }}>
                                            <p style={{ textAlign: "left", fontSize: 15 }}>{this.props.t('PickList.VLPD_Number')} :- {this.state.VLPDNumber}</p>
                                            <p style={{ textAlign: "left", fontSize: 15 }}>{this.props.t('PickList.Date')} :- {this.state.VLPDDate}</p>
                                        </div>
                                        <div>
                                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                                <thead style={{ fontSize: '14px' }}>
                                                    <tr>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Loading_Point')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Token_Number')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.OBD_No')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Customer_Name')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Customer_Code')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.SKU')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Description')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Grade')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Batch_No')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.OBD_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Released_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Picked_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Sorting_Qty')}
                                                        </th>
                                                        <th style={{ border: '1px solid black' }}>
                                                            {this.props.t('PickList.Load_Qty')}
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {this.state.ViewSummerizedPicklistModalTableData.map((res: any, index: any) => (
                                                        <tr style={{ fontSize: '12px', textAlign: "center", }} key={index}>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.LoadingPoint}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.TokenNumber}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.OBDNo}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.CustomerName}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.CustomerCode}
                                                            </td>
                                                            <td style={{ border: '1px solid black', whiteSpace: 'normal' }}>
                                                                {res.SKU}
                                                            </td>
                                                            <td style={{ border: '1px solid black', whiteSpace: 'normal' }}>
                                                                {res.MDescription}
                                                            </td>
                                                            <td style={{ border: '1px solid black', whiteSpace: 'normal' }}>
                                                                {res.GRADE}
                                                            </td>
                                                            <td style={{ border: '1px solid black' }}>
                                                                {res.BatchNo}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.OBDQty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.assignedquantity}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.pickedqty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.sortingqty}
                                                            </td>
                                                            <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                                {res.LoadQty}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                                <tfoot>
                                                    <tr style={{ fontSize: '12px', fontWeight: 'bold', backgroundColor: '#f0f0f0' }}>
                                                        <td style={{ border: '1px solid black', textAlign: "center" }} colSpan={9}>Total</td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewSummarizeReport?.[0]?.TotalOBDQty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewSummarizeReport?.[0]?.Totalassignedquantity ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewSummarizeReport?.[0]?.Totalpickedqty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewSummarizeReport?.[0]?.Totalsortingqty ?? 0}
                                                        </td>
                                                        <td style={{ border: '1px solid black', textAlign: "right" }}>
                                                            {PickListViewSummarizeReport?.[0]?.TotalLoadQty ?? 0}
                                                        </td>
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                <div id="DownloadPDF" className="packingslipnonne" >
                                    {this.state.PDFData.map((res: any, index: number) => (
                                        <section style={{ pageBreakAfter: "right" }} >
                                            <div style={{ minHeight: '100vh', position: 'relative' }}>
                                                <div style={{ minWidth: "100vw", padding: '30px' }}>
                                                    <div style={{ display: "flex", justifyContent: 'space-between' }}  >
                                                        <div style={{ padding: '15px 30px', border: '2px solid black', fontSize: '30px', fontWeight: 900 }}>
                                                            {res.obdnumber}
                                                        </div>
                                                        <div style={{ marginRight: '50px' }}>
                                                            <img src={""} alt="logo1" style={{ width: '190px', height: '80px' }} />
                                                        </div>
                                                    </div>
                                                    <div style={{ marginTop: '30px', fontSize: '35px' }}>
                                                        <p style={{ lineHeight: 0.3 }}> <b style={{ fontSize: '30px' }}>Customer&nbsp;&nbsp;&nbsp;:&nbsp;  </b><span style={{ fontSize: '30px', fontWeight: "normal" }}> {res.customercode} - {res.customername}</span></p>
                                                        <p style={{ lineHeight: 0.3 }}> <b style={{ fontSize: '30px' }}>Address&nbsp;&nbsp;&nbsp;:&nbsp;  </b><span style={{ fontSize: '30px', fontWeight: "normal" }}>  {res.address1 + `${res.address1 ? ' , ' : ''}` + res.address2 + `${res.address2 ? ' , ' : ''}` + res.city}</span></p>
                                                        <p style={{ lineHeight: 0.3 }}><b style={{ fontSize: '30px' }}> Date&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp; </b><span style={{ fontSize: '30px', fontWeight: "normal" }}> {res.date}</span></p>
                                                    </div>

                                                    <div style={{ verticalAlign: 'middle', display: "flex", justifyContent: 'space-between', flexWrap: "nowrap", padding: '5PX', marginTop: '40px' }}>
                                                        <div >
                                                            <QRCode value={res.obdnumber} size={140} />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <br />

                                                        <table style={{ borderCollapse: 'collapse', width: '94%', marginRight: '50px' }}>
                                                            <thead style={{ fontSize: '28px', fontWeight: 700, textAlign: 'left' }}>
                                                                <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                    SKU
                                                                </th>
                                                                <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                    Description
                                                                </th>
                                                                <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                    UoM
                                                                </th>
                                                                <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                    Qty.
                                                                </th>
                                                            </thead>
                                                            <tbody style={{ fontSize: '26px', textAlign: 'left' }}>
                                                                {res.skudetail.map((res1: any, index: number) => (
                                                                    <tr>
                                                                        <td style={{ border: '1px solid black', padding: '0 0 0 10px', whiteSpace: 'nowrap' }}>
                                                                            {res1.SKU}
                                                                        </td>
                                                                        <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                            {res1.Desc}
                                                                        </td>
                                                                        <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                            {res1.UoM}
                                                                        </td>
                                                                        <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                                                            {res1.Quantity}
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </section>
                                    ))}
                                </div>
                            </Card>
                            <Modal
                                visible={this.state.ModalVisible}
                                className='BatchPickListModal'
                                title={this.props.t('PickList.Batch_Pick_List')}
                                onCancel={this.handleCancelModel}
                                onOk={this.handleCancelModel}
                                footer={[
                                    <Button style={{ marginRight: '20px' }} onClick={this.UpdateViewPickListData}>
                                        {/* {this.props.t('PickList.Update')} */}
                                    </Button>
                                ]}
                            >
                                <Row gutter={16} className='AlignCenter'>
                                    <Col span={6}><b>{this.props.t('PickList.VLPD_NO')} : </b> {this.state.VLPDNumber}</Col>

                                    <Col className="gutter-row " span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                name="searchText"
                                                onChange={this.handleChangeFilter}
                                                value={this.state.searchText}
                                                autoComplete="off"
                                            />
                                            <label>{this.props.t('PickList.Search_SKU')}</label>
                                        </div>
                                    </Col>
                                    <Col span={10}></Col>
                                    <Col span={2}>
                                        <Button onClick={this.Print}>{this.props.t('PickList.Print')}<PrinterFilled /></Button>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col span={24} className='Table_Scroll' >
                                        <Table
                                            rowKey='outbound_customerpoid'
                                            columns={this.ViewModalcolumns}
                                            dataSource={this.state.ViewPicklistModalTableData}
                                            // rowSelection={{
                                            //         selectedRowKeys: this.state.PopupselectedRowKeys,
                                            //         ...PopUprowSelection
                                            //     }}
                                            summary={() => {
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
                                                            <Table.Summary.Cell index={16}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={17}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={18}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={11}><h4 className="align_right">{PickListViewReport?.[0]?.TotalOBDQty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={12}><h4 className="align_right">{PickListViewReport?.[0]?.Totalassignedquantity}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={13}><h4 className="align_right">{PickListViewReport?.[0]?.Totalpickedqty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={14}><h4 className="align_right">{PickListViewReport?.[0]?.Totalsortingqty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={15}><h4 className="align_right">{PickListViewReport?.[0]?.TotalLoadQty}</h4></Table.Summary.Cell>
                                                        </Table.Summary.Row>
                                                    </>
                                                );
                                            }}
                                            scroll={{ x: 'max-content' }}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 10,
                                                hideOnSinglePage: this.state.ViewPicklistModalTableData !== undefined ? this.state.ViewPicklistModalTableData.length <= 10 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </Modal>
                            <Modal
                                visible={this.state.SummerizedPickListModalVisible}
                                className='BatchPickListModal HideFooterModal'
                                title={this.props.t('PickList.Summerized_Pick_List')}
                                onCancel={this.handleCancelModel}
                                onOk={this.handleCancelModel}
                            >
                                <Row gutter={16}>
                                    <Col span={24} style={{textAlign:'right'}}>
                                        <Button onClick={this.PrintSummerizedDataExport}>{this.props.t('PickList.Print')}<PrinterFilled /></Button>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col span={24} className='Table_Scroll' >
                                        <Table
                                            rowKey='outbound_customerpoid'
                                            columns={this.ViewSummerizedModalcolumns}
                                            dataSource={this.state.ViewSummerizedPicklistModalTableData}
                                            summary={() => {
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
                                                            <Table.Summary.Cell index={12}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={13}></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={7}><h4 className="align_right">{PickListViewSummarizeReport?.[0]?.TotalOBDQty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={8}><h4 className="align_right">{PickListViewSummarizeReport?.[0]?.Totalassignedquantity}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={9}><h4 className="align_right">{PickListViewSummarizeReport?.[0]?.Totalpickedqty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={10}><h4 className="align_right">{PickListViewSummarizeReport?.[0]?.Totalsortingqty}</h4></Table.Summary.Cell>
                                                            <Table.Summary.Cell index={11}><h4 className="align_right">{PickListViewSummarizeReport?.[0]?.TotalLoadQty}</h4></Table.Summary.Cell>
                                                        </Table.Summary.Row>
                                                    </>
                                                );
                                            }}
                                            scroll={{ x: 'max-content' }}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 10,
                                                hideOnSinglePage: this.state.ViewSummerizedPicklistModalTableData !== undefined ? this.state.ViewSummerizedPicklistModalTableData.length <= 10 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </Modal>
                            <Modal
                                className="POModel"
                                visible={this.state.ReservedSKUListModalVisible}
                                title={this.props.t('PickList.Reserved_SKU_List')}
                                onCancel={this.handleCancelReservedModal}
                                onOk={this.handleCancelReservedModal}
                                footer={[
                                    <Button onClick={this.handleCancelReservedModal}>
                                        {this.props.t('PickList.Cancel')}  <CloseOutlined />
                                    </Button>,
                                    // <Button onClick={() => this.export()}>
                                    //     {this.props.t('PickList.Export_Excel')}  <FileExcelOutlined />
                                    // </Button>
                                ]}
                            >
                                <Table
                                    rowKey='serialno'
                                    columns={this.ReservedSKUListcolumns}
                                    dataSource={this.state.ViewReservedSKUListPicklistModalTableData}
                                    scroll={{ x: 'auto' }}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 10,
                                        hideOnSinglePage: this.state.ViewReservedSKUListPicklistModalTableData !== undefined ? this.state.ViewReservedSKUListPicklistModalTableData.length <= 10 ? true : false : true
                                    }}
                                />
                            </Modal>
                            <Modal
                                visible={this.state.PendingSKUListModalVisible}
                                title={this.props.t('PickList.Pending_SKU_List')}
                                onCancel={this.handleCancelPickModal}
                                onOk={this.handleCancelPickModal}
                                footer={[
                                    <Button onClick={this.handleCancelPickModal}>
                                        {this.props.t('PickList.Cancel')}  <CloseOutlined />
                                    </Button>,
                                    <Button onClick={() => this.export()}>
                                        {this.props.t('PickList.Export_Excel')}  <FileExcelOutlined />
                                    </Button>
                                ]}
                            >
                                <Table
                                    rowKey='serialno'
                                    columns={this.PendingSKUListcolumns}
                                    dataSource={this.state.ViewPendingSKUListPicklistModalTableData}
                                    scroll={{ x: 'auto' }}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 10,
                                        hideOnSinglePage: this.state.ViewPendingSKUListPicklistModalTableData !== undefined ? this.state.ViewPendingSKUListPicklistModalTableData.length <= 10 ? true : false : true
                                    }}
                                />
                            </Modal>
                            <Modal
                                visible={this.state.ReleaseConfirmationModal}
                                title={this.props.t('PickList.Release_Pending_List')}
                                onCancel={this.handleCancelReleaseConfirmationModal}
                                footer={[
                                    <>
                                        <Button onClick={this.handleCancelReleaseConfirmationModal}>{this.props.t('PickList.Close')}<CloseOutlined /></Button>
                                        <Button onClick={this.ReReleaseVLPDItems}><CheckOutlined style={{ fontSize: '10px' }} />{this.props.t('PickList.Release')}</Button>
                                    </>
                                ]}
                            >
                                <Table
                                    rowKey='obdnumber'
                                    columns={this.ReleaseConfirmationcolumns}
                                    dataSource={this.state.ReleaseConfirmationTable}
                                    scroll={{ x: 'auto' }}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 10,
                                        hideOnSinglePage: this.state.ReleaseConfirmationTable !== undefined ? this.state.ReleaseConfirmationTable.length <= 10 ? true : false : true
                                    }}
                                />
                            </Modal>
                            <Modal
                                visible={this.state.GroupOBDPopUpShow}
                                title={this.props.t('PickList.Group_OBD_Details')}
                                onCancel={() => this.setState({ GroupOBDPopUpShow: !this.state.GroupOBDPopUpShow })}
                                footer={[
                                    <>
                                        <Button onClick={() => this.setState({ GroupOBDPopUpShow: !this.state.GroupOBDPopUpShow })}>{this.props.t('PickList.Close')}<CloseOutlined /></Button>
                                        {/* <Button onClick={}><CheckOutlined style={{ fontSize: '10px' }} />Print</Button> */}
                                    </>
                                ]}
                            >
                                {
                                    this.state.StatusId === 1 ? (
                                        <Row gutter={16}>
                                            <Col className="gutter-row" span={12}>
                                                <div className='divFlex'>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="OBDNumber"
                                                        autoComplete="off"
                                                        value={this.state.OBDNumber}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{t('PickList.OBD_Number')}</label>
                                                </div>
                                            </Col>
                                            <Col className="gutter-row button-alignment" span={12}>
                                                <Button onClick={this.SaveNewOBD} >{t('PickList.Save')} <PlusOutlined /></Button>
                                            </Col>
                                        </Row>
                                    )
                                        :<></>
                                }
                                <Table
                                    columns={this.GroupOBDPopUpColumns}
                                    dataSource={this.state.GroupOBDdetailsPopUpTable}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 10,
                                        hideOnSinglePage: this.state.ReleaseConfirmationTable !== undefined ? this.state.ReleaseConfirmationTable.length <= 10 ? true : false : true
                                    }}
                                />
                            </Modal>
                        </div>
                    </Content>
                </div>
            </>
        );
    }
}
export default withTranslation()(PickList)