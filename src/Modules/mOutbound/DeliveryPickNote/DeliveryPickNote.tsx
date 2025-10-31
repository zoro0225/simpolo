import { Row, Col, Layout, Button, Tooltip, Table, Card, Modal } from 'antd'
import { SearchOutlined, PrinterFilled, CloseOutlined, DeleteOutlined } from '@ant-design/icons';
import React, { MouseEventHandler } from 'react';
import { observer } from 'mobx-react';
import RollbackOutlined from '@ant-design/icons/lib/icons/RollbackOutlined';
import { NavLink } from 'react-router-dom';
import { DeliveryPickNoteStoreCreation } from './DeliveryPickNoteStore.store';
import hand_pointer from './../../../Assets/Images/hand_pointer.svg';
import { IKeyValueData } from '../OutboundCreation/OutboundCreationUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import BarCodeComponent from '../../../common/BarCodeQRCode/BarCodeComponent';
import QRCodeComponent from "../../../common/BarCodeQRCode/QRCodeComponent";
import { DeliveryPickNoteService } from './DeliveryPickNoteService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { IDeliveryPickNote } from './DeliveryUtils';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class DeliveryPickNote extends React.Component<any, IDeliveryPickNote> {
    columns: any = [];
    Pick_columns: any = [];
    DeliveryPickNoteServiceobj: DeliveryPickNoteService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    DeletePickItemEntityObject: any = [];
    PopupDataEntityObject: any = [];
    InsertPickItemEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.DeliveryPickNoteServiceobj = new DeliveryPickNoteService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            loading: false,
            visible: false,
            dropdownData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            POQtyArray: [],
            PrinterID: 0,
            OutboundNumber: '',
            WHCode: '',
            CustomerName: '',
            TenantName: '',
            RequestedBy: '',
            City: '',
            DeliveryDate: '',
            AreaSalesManager: '',
            FormatNumber: '',
            Discount: '',
            OBDNumber: '',
            MCode: '',
            PickQuantity: 0,
            P_AssignID: 0,
            P_AssignedQuantity: 0,
            P_BUoM: "",
            P_BUoMQty: 0,
            P_BatchNo: "",
            P_CartonCode: "",
            P_CustPONumber: "",
            P_Discount: 0,
            P_ExpDate: "",
            P_HUNo: 0,
            P_HUSize: 0,
            P_InvoiceNo: "",
            P_IsDamaged: "",
            P_IsVLPDPicking: "",
            P_LineNumber: 0,
            P_Location: "",
            P_LocationID: 0,
            P_MCode: "",
            P_MDescription: "",
            P_MRP: "",
            P_MUOM: "",
            P_MUoMQty: 0,
            P_MaterialMasterID: 0,
            P_MfgDate: "",
            P_OEMPartNo: "",
            P_OutboundID: "",
            P_ProjectRefNo: "",
            P_SODetailsID: 0,
            P_SOHeaderID: 0,
            P_SONumber: "",
            P_SOQuantity: 0,
            P_SUOM: "",
            P_SUOMQTY: 0,
            P_TenantID: 0,
            P_TenantName: "",
            P_TotalVolume: "",
            P_UoMID: 0,
            P_obddate: "",
            P_obdnumber: "",
            P_pickedqty: 0,
            P_serialno: "",
            TotalAssignedQuantity: 0,
            TotalPickedQuantity: 0,
            TableData: true,
            date: new Date().toLocaleString("en-AU"),
            Table: [],
            Table1: [],
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            PickedID: 0
        }
        this.columns = [
            { title: `${this.props.t('DeliveryPickNote.Line')}`, dataIndex: 'LineNumber', width: 80, fixed: 'left', align: 'right' },
            {
                title: <div>SKU-QR Code<div className="SKUDesc">{this.props.t('DeliveryPickNote.Description')}</div></div>,
                dataIndex: "",
                fixed: 'left',
                width: 350,
                render: (text: any, record: any, index: any) => {
                    return (
                        <span className="">
                            {
                                record.MCode === "" ? "" : (
                                    index % 2 === 0 ? // Check if the index is even
                                        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <div className="barcode_size" style={{ overflowWrap: 'normal', width: '100%' }}>
                                                <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                                                <p className="SKUDesc">({record.MDescription})</p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <QRCodeComponent code={record.MCode === null ? "" : record.MCode + '|' + record.BatchNo + '|' + record.serialno + '|' + record.MfgDate + '|' + record.ExpDate + '|' + record.ProjectRefNo + '||' + record.MRP + "|0"} size={70} />
                                            </div>

                                        </div>
                                        :
                                        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>

                                            <div style={{ textAlign: 'left' }}>
                                                <QRCodeComponent code={record.MCode === null ? "" : record.MCode + '|' + record.BatchNo + '|' + record.serialno + '|' + record.MfgDate + '|' + record.ExpDate + '|' + record.ProjectRefNo + '||' + record.MRP + "|0"} size={70} />
                                            </div>
                                            <div className="barcode_size" style={{ overflowWrap: 'normal', width: '100%', textAlign: 'right' }}>
                                                <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                                                <p className="SKUDesc">({record.MDescription})</p>
                                            </div>
                                        </div>
                                )
                            }
                        </span>
                    )
                }
            },
            // {
            //     title: `${this.props.t('DeliveryPickNote.Qr_Code')}`, dataIndex: '',width:130,  fixed: 'left',
            //     render: (text: any, record: any, index: any) => {
            //         return (
            //             <span>
            //                {/* <QRCodeComponent code={record.MSPS === null ? "" : record.MSPS} /> */}
            //             </span>
            //         )
            //     }
            // },
            {
                title: `${this.props.t('DeliveryPickNote.SO_Indent')}`, dataIndex: '',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {record.SONumber}</span>
                    )
                }
            },
            { title: `${this.props.t('DeliveryPickNote.UoM')}`, dataIndex: 'SUOM', align: 'center' },
            { title: `${this.props.t('DeliveryPickNote.Order_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
            { title: `${this.props.t('DeliveryPickNote.Location')}`, dataIndex: 'Location', },
            { title: `${this.props.t('DeliveryPickNote.Pallet')}`, dataIndex: 'CartonCode' },
            { title: `${this.props.t('DeliveryPickNote.Assigned_Qty')}`, dataIndex: 'AssignedQuantity', align: 'right' },
            { title: `${this.props.t('DeliveryPickNote.Picked_Qty')}`, dataIndex: 'pickedqty', align: 'right' },
            // { title: "Assigned Batch No.", dataIndex: 'BatchNo', align: 'right' },
            { title: "Batch No.", dataIndex: 'PickedBatchNo', align: 'right' },
            { title: `${this.props.t('DeliveryPickNote.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('DeliveryPickNote.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('DeliveryPickNote.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('DeliveryPickNote.MRP')}`, dataIndex: 'MRP', align: 'right' },




            // { title: `${this.props.t('DeliveryPickNote.Discount')}`, dataIndex: 'Discount',align: 'right'},

            // { title: `${this.props.t('DeliveryPickNote.Serial')}`, dataIndex: 'serialno'},



            // { title: `${this.props.t('DeliveryPickNote.HU_No')}`, dataIndex: 'HUNo',align: 'right'},
            // { title: `${this.props.t('DeliveryPickNote.HU_Size')}`, dataIndex: 'HUSize',align: 'right' },
            { title: `${this.props.t('DeliveryPickNote.Total_Vol_m')}`, dataIndex: 'TotalVolume', align: 'right' },
            {
                title: `${this.props.t('DeliveryPickNote.Pick')}`, dataIndex: '', width: 75, fixed: 'right',
                // textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.showModal(record)}><Tooltip placement="left" title={this.props.t('DeliveryPickNote.Pick')} >
                        <img src={hand_pointer} alt="iamge" className='PickIconImg' />
                    </Tooltip>
                    </span>
            }
        ];
        this.Pick_columns = [
            {
                title: `${this.props.t('GoodsIn.S_No')}`, dataIndex: 'SNO', width: 60, align: 'right',
                render: (text: any, record: any, index: any) => (index + 1)
            },
            //  { title: `${this.props.t('DeliveryPickNote.SL_No')}`, dataIndex: 'PickedID' },
            { title: `${this.props.t('DeliveryPickNote.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('DeliveryPickNote.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('DeliveryPickNote.From_Pallet')}`, dataIndex: 'CartonCode' },
            { title: `${this.props.t('DeliveryPickNote.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
            {
                title: "Delete",
                dataIndex: "",
                textAlign: "center",
                render: (text: any, record: any, index: any) => (
                    <span onClick={() => this.DeletePickItemShow(record)}>
                        <Tooltip placement="left" title="Delete">
                            <DeleteOutlined />
                        </Tooltip>
                    </span>
                ),
            },

        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false });
            }, 3000);
        };
        this.handleCancel = () => {
            this.setState({
                PickQuantity: 0,
                visible: false,
                sticky_show: false
            });
        };
    }
    showModal = async (record: any) => {
        this.PopupDataEntityObject = {
            "MaterialMasterID": record.MaterialMasterID,
            "CartonCode": record.CartonCode === null ? "" : record.CartonCode,
            "AccountID": this.UserInfo.AccountID,
            "obd": record.obdnumber,
            "Location": record.Location,
            "BatchNo": record.BatchNo,
            "SerialNo": record.serialno,
            "ProjectRefNo": record.ProjectRefNo,
            "ExpDate": record.ExpDate,
            "MfgDate": record.MfgDate
        }
        DeliveryPickNoteStoreCreation.OBDGetPickedItemsStore(this.PopupDataEntityObject);
        if (record.OutboundID) {
            this.setState({
                P_AssignID: record.AssignID,
                P_AssignedQuantity: record.AssignedQuantity,
                P_BUoM: record.BUoM,
                P_BUoMQty: record.BUoMQty,
                P_BatchNo: record.BatchNo,
                P_CartonCode: record.CartonCode,
                P_CustPONumber: record.CustPONumber,
                P_Discount: record.Discount,
                P_ExpDate: record.ExpDate,
                P_HUNo: record.HUNo,
                P_HUSize: record.HUSize,
                P_InvoiceNo: record.InvoiceNo,
                P_IsDamaged: record.IsDamaged,
                P_IsVLPDPicking: record.IsVLPDPicking,
                P_LineNumber: record.LineNumber,
                P_Location: record.Location,
                P_LocationID: record.LocationID,
                P_MCode: record.MCode,
                P_MDescription: record.MDescription,
                P_MRP: record.MRP,
                P_MUOM: record.MUOM,
                P_MUoMQty: record.MUoMQty,
                P_MaterialMasterID: record.MaterialMasterID,
                P_MfgDate: record.MfgDate,
                P_OEMPartNo: record.OEMPartNo,
                P_OutboundID: record.OutboundID,
                P_ProjectRefNo: record.ProjectRefNo,
                P_SODetailsID: record.SODetailsID,
                P_SOHeaderID: record.SOHeaderID,
                P_SONumber: record.SONumber,
                P_SOQuantity: record.SOQuantity,
                P_SUOM: record.SUOM,
                P_SUOMQTY: record.SUOMQTY,
                P_TenantID: record.TenantID,
                P_TenantName: record.TenantName,
                P_TotalVolume: record.TotalVolume,
                P_UoMID: record.UoMID,
                P_obddate: record.obddate,
                P_obdnumber: record.obdnumber,
                P_pickedqty: record.pickedqty,
                P_serialno: record.serialno,
                visible: true,
                sticky_show: false
            })
        }
        else {
            this.setState({
                PickQuantity: 0,
                visible: true,
                sticky_show: false
            })
        }
    };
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

    SelectPrinter(e: any) {
        var val = Number(e);
        this.setState({ PrinterID: val, sticky_show: false })
    }
    // print = () => {
    //     var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
    //     var URL = "/Outbound/DeliveryPickNotePrint/"+this.props.match.params.ObdId;
    //      window.open(URL, "_blank", strWindowFeatures);
    //   };
    print = async (record: any) => {
        let data: any = {
            OutboundID: this.props.match.params.ObdId,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await DeliveryPickNoteStoreCreation.GetDeliveryandPickNoteHeaderDetailsStore(data);

        let data1: any = {
            OutboundID: this.props.match.params.ObdId,
            MCode: "",
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res1: any = await DeliveryPickNoteStoreCreation.getDeliveryandPickNoteDetailsStore(data1);
        var table1: any = []



        for (let i = 0; i < res1.length; i++) {
            table1.push({
                AssignID: res1[i].AssignID,
                AssignedQuantity: res1[i].AssignedQuantity,
                BUoM: res1[i].BUoM,
                BUoMQty: res1[i].BUoMQty,
                serialno: res1[i].serialno,
                PackedQty: res1[i].PackedQty,
                pickedqty: res1[i].pickedqty,
                obdnumber: res1[i].obdnumber,
                obddate: res1[i].obddate,
                UoMID: res1[i].UoMID,
                TotalVolume: res1[i].TotalVolume,
                TenantName: res1[i].TenantName,
                TenantID: res1[i].TenantID,
                SUOMQTY: res1[i].SUOMQTY,
                SUOM: res1[i].SUOM,
                SOQuantity: res1[i].SOQuantity,
                SONumber: res1[i].SONumber,
                SODetailsID: res1[i].SODetailsID,
                ProjectRefNo: res1[i].ProjectRefNo,
                OutboundID: res1[i].OutboundID,
                MfgDate: res1[i].MfgDate,
                MaterialMasterID: res1[i].MaterialMasterID,
                MUoMQty: res1[i].MUoMQty,
                MUOM: res1[i].MUOM,
                MSPS: res1[i].MSPS === null ? '' : res1[i].MSPS,
                MRP: res1[i].MRP,
                MDescription: res1[i].MDescription,
                MCode: res1[i].MCode,
                LocationID: res1[i].LocationID,
                Location: res1[i].Location,
                BatchNo: "",
                CartonCode: res1[i].CartonCode,
                CustPONumber: res1[i].CustPONumber,
                Discount: res1[i].Discount,
                ExpDate: res1[i].ExpDate,
                HUNo: res1[i].HUNo,
                HUSize: res1[i].HUSize,
                InvoiceNo: res1[i].InvoiceNo,
                IsDamaged: res1[i].IsDamaged,
                IsVLPDPicking: res1[i].IsVLPDPicking,
                LineNumber: res1[i].LineNumber,
            })
        }
        this.setState({ Table: res[0], Table1: table1 })
        var htmlToPrint = '' +
            '<style type="text/css">' +
            '</style>';

        var divContents = document.getElementById("packingslip")?.innerHTML;
        var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        var URL = "/Outbound/OutboundDetails/" + this.props.ObId;
        var a: any = window.open(URL, "_blank", strWindowFeatures);
        a.document.write('<html>');
        a.document.write('<body > <h1>');
        a.document.write(divContents);
        a.document.write(htmlToPrint);
        a.document.write('</body></html>');
        // a.document.close();
        a.print();
        a.onmousemove = function () {
            a.close();
        }
    };
    SearchPartNoAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MCode: '', dropdownData: [], sticky_show: false });
        }

        let SearchPartNoEntityObject: any = {
            OutboundID: this.props.match.params.ObdId,
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getSearchPartNoD_P_NoteService(SearchPartNoEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ value: getData[i].MCode })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectSearchPartNo = (data: IKeyValueData[]) => {
        this.setState({ MCode: data[0].value, dropdownData: [], sticky_show: false })
    }
    Search = async () => {
        let SearchItemEntityobject: any = {
            OutboundID: this.props.match.params.ObdId,
            MCode: this.state.MCode
        }
        var Data: any = await DeliveryPickNoteStoreCreation.getDeliveryandPickNoteDetailsStore(SearchItemEntityobject)
        if (!Data) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.No_Data')}`);
            return false;
        }
    }

    PickItem = async () => {
        var PickQuantity: any = this.state.PickQuantity.toString();
        if (this.state.PickQuantity <= 0 || PickQuantity === undefined || PickQuantity === null) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.Please_Enter_Picked_Quantity')}`);
            return false;
        }
        var P_AssignedQuantity = this.state.P_AssignedQuantity;
        var P_pickedqty = this.state.P_pickedqty;
        var remaining = P_AssignedQuantity - P_pickedqty;
        const No = remaining;
        const remainingQty = No.toFixed(2);
        if (Number(PickQuantity) > Number(remainingQty)) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.Quantity_Exceeded')}`);
            return false
        }
        this.InsertPickItemEntityObject =
        {
            "OBDNumber": this.state.P_obdnumber,
            "LineNumber": this.state.P_LineNumber,
            "SOHeaderID": this.state.P_SOHeaderID,
            "MCode": this.state.P_MCode,
            "Location": this.state.P_Location,
            "Quantity": PickQuantity,
            // this.state.P_SOQuantity,
            //this.state.P_pickedqty/SOQuantity,
            // "IsDamaged": this.state.P_IsDamaged === 'Damaged' ? 5 : 0,
            // "HasDiscrepancy": 0,
            "CreatedBy": this.UserInfo.UserID,
            "MfgDate": this.state.P_MfgDate,
            "ExpDate": this.state.P_ExpDate,
            "SerialNo": this.state.P_serialno,
            "BatchNo": this.state.P_BatchNo,
            "Projrefno": this.state.P_ProjectRefNo,
            "CartonCode": this.state.P_CartonCode,
            "ToCartonCode": this.state.P_CartonCode,
            "AssignedId": this.state.P_AssignID,
            "SoDetailsIdnew": this.state.P_SODetailsID,
            "MRP": this.state.P_MRP,
            "AccountID": this.UserInfo.AccountID,

        }
        const res: any = await this.DeliveryPickNoteServiceobj.InsertPickItemService(this.InsertPickItemEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = getData[0].N;
            var Error = (getData[0].Error)
            if (ID === 2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.Stock_not_Available')}`);
                this.setState({ PickQuantity: 0, visible: true })
                return false;
                // this.componentDidMount();    
            }
            else if (ID === -768) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.Stock_not_Available')}`);
                this.setState({ visible: true })
            }
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DeliveryPickNote_StickyMsg.Picked_Successfully')}`);
                this.setState({ visible: false, })
            }
            else if (Error) {
                this.stickyText(true, 'error', 'Error', Error);
                this.setState({ visible: true })
            }
            else {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryPickNote_StickyMsg.Error_Occured')}`);
                this.setState({ visible: true })
            }
            this.setState({ PickQuantity: 0 })
            this.componentDidMount()
        }
        else {
            this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryPickNote_StickyMsg.Error_Occured')}`);
            this.setState({ visible: true })
        }
    }
    async DeletePickItemShow(record: any) {
        this.setState({
            PickedID: record.PickedID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('DeliveryDocumentLineItems_StickyMsg.Are_you_sure_you_want_to_delete')}`,
            sticky_show:false
        })
    }
    DeletePickItem = async (record: any) => {
        let DeletePickItemEntityObject = {
            vlpdPickedID: this.state.PickedID,
            createdBy: this.UserInfo.UserID
        }
        const res: any = await this.DeliveryPickNoteServiceobj.DeletePickitemService(DeletePickItemEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData[0].N);
            // var Error = (getData.Table[0].Error)
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', "Line item deleted successfully");
                this.setState({ PickQuantity: 0, visible: false, DeleteConfirmationShow: false})
                this.componentDidMount(); 
                return false;   
            }
            else if (ID === -1) {
                this.stickyText(true, 'error', 'Error', "Stock not available");
                this.setState({ DeleteConfirmationShow: false })
                return false;
            }
            else {
                this.stickyText(true, 'error', 'Error', "Error while deleting");
                this.setState({ DeleteConfirmationShow: false })
                return false; 
            }
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - DeliveryPickNote";
        let DeliveryPickNoteHeaderEntityObject: any = {
            outboundID: this.props.match.params.ObdId,
            "prefix": "",
            "accountID": this.UserInfo.AccountID,
            "userid": this.UserInfo.UserID
        }
        var GetData: any = await DeliveryPickNoteStoreCreation.GetDeliveryandPickNoteHeaderDetailsStore(DeliveryPickNoteHeaderEntityObject)
        if (GetData.Table1.length) {
            this.setState({ ...GetData.Table1[GetData?.Table1?.length - 1], TenantName: GetData.Table[0]?.TenantName, RequestedBy: GetData.Table[0]?.RequestedBy });
            let DeliveryPickNoteEntityObject: any = {
                OutboundID: this.props.match.params.ObdId,
                MCode: ""
            }
            var Data: any = await DeliveryPickNoteStoreCreation.getDeliveryandPickNoteDetailsStore(DeliveryPickNoteEntityObject)
            if (!Data.length) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPickNote_StickyMsg.Stock_not_released')}`);
                this.setState({ TableData: false })
                return false;
            }
            else {
                var AssignedQuantity = Data.map((item: any) => item.AssignedQuantity).reduce((acc: any, bill: any) => bill + acc);
                var AssignedQuantityRoundOff = AssignedQuantity.toFixed(2);
                var pickedqty = Data.map((item: any) => item.pickedqty).reduce((acc: any, bill: any) => bill + acc);
                var pickedqtyRoundOff = pickedqty.toFixed(2);
                this.setState({
                    TotalAssignedQuantity: AssignedQuantityRoundOff,
                    TotalPickedQuantity: pickedqtyRoundOff
                })
            }
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }
    }
    public handleChange = (e: any) => {
        if (e.target.name === "PickQuantity") {
            if (e.target.value === "") {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
            else {
                const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
                if (re.test(e.target.value)) {
                    this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
                }
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
        }
    }

    render() {
        const { visible } = this.state;
        const { DPNHeaderData, PopupData } = DeliveryPickNoteStoreCreation
        const { t } = this.props;
        return (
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
                                        sendData={this.DeletePickItem}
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
                                <Col span={6}>
                                </Col>
                                <Col span={12}>
                                    <h1 style={{ textAlign: 'center' }}>{t('DeliveryPickNote.Pick_List')}</h1>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <NavLink className="nav-link" exact to='/Outbound/OutboundTracking'>
                                        <Button ><RollbackOutlined />{t('DeliveryPickNote.Back_To_List')} </Button>
                                    </NavLink>
                                    {/* <NavLink target="_blank"  className="nav-link" exact to={`${`/Outbound/DeliveryPickNotePrint`}/${this.props.match.params.ObdId}`}>
                                    <Button ><PrinterFilled />Print</Button>
                                </NavLink> */}
                                    <Button onClick={this.print}>{t('DeliveryPickNote.Print')} <PrinterFilled /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Card>
                                        <Row gutter={24}>
                                            <Col span={8}>
                                                <p><b>{t('DeliveryPickNote.Pick_list_No')}</b>: &nbsp; {this.state.OutboundNumber}</p>
                                                {
                                                    this.state.OutboundNumber === "" ? ""
                                                        :
                                                        <BarCodeComponent code={this.state.OutboundNumber} />
                                                }
                                            </Col>
                                            <Col span={8}>
                                                <Row gutter={16}>
                                                    <Col span={8}>
                                                        <p><b>{t('DeliveryPickNote.Tenant')}</b></p>
                                                        <p><b>{t('DeliveryPickNote.Store')}</b></p>
                                                        <p><b>{t('DeliveryPickNote.Customer')}</b></p>
                                                    </Col>
                                                    <Col span={12}>
                                                        <p> : {this.state.TenantName?.split('-')[1]}</p>
                                                        <p> : {this.state.WHCode}</p>
                                                        <p> : {this.state.CustomerName}</p>
                                                    </Col>
                                                </Row>
                                            </Col>
                                            <Col span={8}>
                                                <Row gutter={16}>
                                                    <Col span={8}>
                                                        <p><b>{t('DeliveryPickNote.Date')}</b></p>
                                                        <p><b>Requested By</b></p>
                                                        <p><b>{t('DeliveryPickNote.City')}</b></p>
                                                    </Col>
                                                    <Col span={12}>
                                                        <p> : {this.state.DeliveryDate?.slice(0, 10)}</p>
                                                        <p> : {this.state.RequestedBy}</p>
                                                        <p> : {this.state.City}</p>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        </Row>
                                    </Card>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={15}></Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.dropdownData}
                                            defaultValue={this.state.MCode}
                                            onValueSelect={this.onSelectSearchPartNo}
                                            AutocompleteOnChange={this.SearchPartNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('DeliveryPickNoteData.Search_SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={3}>
                                    <Button onClick={() => this.Search()}>{t('DeliveryPickNoteData.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        dataSource={DPNHeaderData}
                                        scroll={{ x: 2000 }}
                                        className="Table_Scroll"
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: DPNHeaderData !== undefined ? DPNHeaderData.length <= 25 ? true : false : true
                                        }}
                                    />
                                    {/* <Table columns={this.columns} dataSource={DPNHeaderData} onChange={onChange} scroll={{x:1300}} className="Table_Scroll" /> */}
                                </Col>
                            </Row>
                            {
                                this.state.TableData ?
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <b>{t('DeliveryPickNote.Total_Assigned_Quantity')} {this.state.TotalAssignedQuantity}</b>
                                        </Col>
                                        <Col span={12}>
                                            <b>{t('DeliveryPickNote.Total_Picked_Quantity')} {this.state.TotalPickedQuantity}</b>
                                        </Col>
                                    </Row>
                                    : ""
                            }
                        </Card>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title="Picking Item"
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('DeliveryPickNote.Close')}<CloseOutlined />
                        </Button>,
                        // <Button key="Clear" onClick={this.handleOk}>
                        //     Clear
                        // </Button>,
                        // <Button key="Save" onClick={() => this.handleOk()}>
                        //     Save
                        // </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={8} >
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    name="PickQuantity"
                                    // maxLength={8}
                                    value={this.state.PickQuantity === 0 ? '' : this.state.PickQuantity}
                                    onChange={this.handleChange}
                                />
                                <label>{t('DeliveryPickNote.Enter_Quantity')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={8} >
                            <Button onClick={() => this.PickItem()} > {t('DeliveryPickNote.Pick')} &nbsp; <span><img src={hand_pointer} alt="images" /></span> </Button>
                            {/* onClick={() => this.PickItem(record)} */}
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={24}>
                            <Table
                                rowKey="UniqueID"
                                columns={this.Pick_columns}
                                dataSource={PopupData}
                                className="DelivaryPicNote"
                                scroll={{ x: 700 }}
                                pagination={{
                                    pageSizeOptions: pageSizeOptions,
                                    showSizeChanger: true,
                                    defaultPageSize: 25,
                                    hideOnSinglePage: PopupData !== undefined ? PopupData.length <= 25 ? true : false : true
                                }}
                            />
                            {/* <Table columns={this.Pick_columns} dataSource={PopupData} onChange={onChange} /> */}
                        </Col>
                    </Row>
                </Modal>
                {/* packingslipnonne */}
                <div id="packingslip" className="packingslipnonne">
                    <div className="logo1" style={{ width: "100%" }}>
                        <h5 style={{ width: "100%", textAlign: "center" }}>{t('DeliveryPickNote.Pick_List')}</h5>
                        <br />
                        <br />
                    </div>
                    <div>
                        <div style={{ float: "left", marginLeft: '2px', fontSize: '15px' }}>
                            <b>{t('DeliveryPickNote.Pick_list_No')} </b>
                            {this.state.OutboundNumber}
                            <br />
                            {
                                this.state.OutboundNumber === "" ? ""
                                    :
                                    <div style={{ marginLeft: '-5px' }} >
                                        <BarCodeComponent code={this.state.OutboundNumber} />
                                    </div>
                            }
                        </div>
                        <div style={{ float: "right", marginRight: "200", fontSize: '13px' }}>
                            {/* <b>{t('DeliveryPickNote.Tenant')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :&nbsp; </b>
                            {this.state.TenantName} <br />
                            <b>{t('DeliveryPickNote.Store')}&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp;</b>
                            {this.state.WHCode} <br />
                            <b>{t('DeliveryPickNote.Customer')}&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp; </b>
                            {this.state.CustomerName}<br />
                            <b>Requested By&nbsp;&nbsp; :&nbsp; </b>
                            {this.state.RequestedBy} <br />
                            <b>{t('DeliveryPickNote.Date')} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :&nbsp; </b>
                            {this.state.DeliveryDate?.slice(0, 10)} <br />
                            <b>{t('DeliveryPickNote.City')} &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp; </b>
                            {this.state.City}
                            <br />
                            <br /> */}
                            <table>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNote.Tenant')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}>{this.state.TenantName}</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        Requested By
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.RequestedBy} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNote.Customer')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.CustomerName} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNote.Indent_No')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.RequestedBy} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNote.Date')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.DeliveryDate ? this.state.DeliveryDate.slice(0, 10) : this.state.DeliveryDate} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNote.City')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.City} </b>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <br />
                    <br />
                    <br />

                    <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse", maxWidth: '1440px', minWidth: '1000px' }}>


                        <tr style={{ height: "15px", fontSize: '12px' }}>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Line')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                                <b style={{ fontWeight: 600, fontSize: '13px' }}><div>SKU-QR Code<div style={{ color: "blue" }}>{this.props.t('RTReport.Description')}</div></div></b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.SO_Indent')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.UoM')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{this.props.t('DeliveryPickNote.Order_Qty')}</b>
                            </td>

                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Location')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b > {this.props.t('DeliveryPickNote.Pallet')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b > {this.props.t('DeliveryPickNote.Discount')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b > {this.props.t('DeliveryPickNote.Assigned_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b > {this.props.t('DeliveryPickNote.Batch')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Serial')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Mfg_Date')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Exp_Date')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Proj_Ref_No')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.MRP')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.HU_No')}/{this.props.t('DeliveryPickNote.HU_Size')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Picked_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b >{this.props.t('DeliveryPickNote.Total_Vol_m')}</b>
                            </td>
                        </tr>



                        <>
                            {this.state.Table1.map((res: any, index: any) => (
                                <>
                                    <tr style={{ height: "15px", lineHeight: 'normal' }}>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                            {res.LineNumber}
                                        </td>
                                        {
                                            (index % 2 === 0 ? <td style={{ border: "1px solid #d3d3d3 ", padding: "12px 8px 12px 8px", fontSize: '13px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <div className="barcode_size" style={{ overflowWrap: 'normal', textAlign: "left", width: '60%' }}>
                                                        <p className={res.MCode.length > 40 ? 'BreakTheWord' : ''}>{res.MCode === null ? "" : res.MCode}</p>
                                                        <p style={{ color: "blue" }}>({res.MDescription})</p>
                                                    </div>
                                                    <div style={{ width: 'auto' }}>
                                                        {
                                                            res.MCode === "" ? "" : res.MCode === null ? "" : <QRCodeComponent code={res.MCode === null ? "" : res.MCode + '|' + res.BatchNo + '|' + res.serialno + '|' + res.MfgDate + '|' + res.ExpDate + '|' + res.ProjectRefNo + '||' + res.MRP + "|0"} size={70} style={{ textAlign: "right" }} />
                                                        }
                                                    </div>

                                                </div>
                                            </td> : <td style={{ border: "1px solid #d3d3d3 ", padding: "12px 8px 12px 8px", fontSize: '13px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <div style={{ width: '40%' }}>
                                                        {
                                                                res.MCode === "" ? "" : res.MCode === null ? "" : <QRCodeComponent code={res.MCode === null ? "" : res.MCode + '|' + res.BatchNo + '|' + res.serialno + '|' + res.MfgDate + '|' + res.ExpDate + '|' + res.ProjectRefNo + '||' + res.MRP + "|0"} size={70} style={{ textAlign: "left" }} />
                                                        }
                                                    </div>

                                                    <div className="barcode_size" style={{ overflowWrap: 'normal', width: '60%', textAlign: "right" }}>
                                                        <p className={res.MCode.length > 40 ? 'BreakTheWord' : ''}>{res.MCode === null ? "" : res.MCode}</p>
                                                        <p style={{ color: "blue" }}>({res.MDescription})</p>
                                                    </div>

                                                </div>
                                            </td>)

                                        }

                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ", padding: "0px 5px 0px 5px", fontSize: '13px' }}>
                                            {res.SONumber}/<br />{res.CustPONumber}
                                        </td>
                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.SUOM}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.SOQuantity}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.Location}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.CartonCode}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.Discount}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3", fontSize: '13px' }}>
                                            {res.AssignedQuantity}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.BatchNo}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.serialno}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.MfgDate}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.ExpDate}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.ProjectRefNo}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.MRP}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.HUNo}/{res.HUSize}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                                            {res.pickedqty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                            {res.TotalVolume}
                                        </td>
                                    </tr>
                                </>
                            ))}
                        </>
                        <tr style={{ height: "15px", fontSize: '13px' }}>
                            <td colSpan={8} style={{ border: "1px solid #d3d3d3 ", textAlign: "right" }}>
                            </td>
                            <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                <b>{this.state.TotalAssignedQuantity}</b>
                            </td>
                            <td colSpan={7} style={{ border: "1px solid #d3d3d3 ", textAlign: "right" }}>
                            </td>
                            <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                <b>{this.state.TotalPickedQuantity}</b>
                            </td>
                            <td colSpan={9} style={{ border: "1px solid #d3d3d3 ", textAlign: "right" }}>
                            </td>
                        </tr>
                    </table>
                </div>
            </div>
        )
    }
}
export default withTranslation()(DeliveryPickNote)
