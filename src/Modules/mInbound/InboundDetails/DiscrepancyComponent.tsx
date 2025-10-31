import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Checkbox, Modal, Table, Select } from 'antd';
import { SearchOutlined, SaveOutlined, PlusOutlined, CalendarOutlined, CloseOutlined, DeleteOutlined } from '@ant-design/icons';
import React, { MouseEventHandler } from 'react';
import { InboundDetailsService } from './InboundDetailsService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { IKeyValueData } from '../InboundSearch/InboundSearchUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import moment from 'moment';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { InboundBasicDataEntityObject } from './InboundDetailsUtils';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

interface IInboundDetails {
    InvoiceDropdownData: IKeyValueData[],
    PODropdownData: IKeyValueData[],
    MaterialDropdownData: IKeyValueData[],
    LineNoDropdownData: IKeyValueData[],
    CheckedByDropdownData: IKeyValueData[],
    VerifiedByDropdownData: IKeyValueData[],
    visible: boolean,
    visible1: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    DiscrepancyID: number,
    UserID: number,
    FirstName: string,
    CheckedDate: string,
    SupplierInvoiceID: number,
    InvoiceNumber: string,
    VerifiedBy_UserID: number,
    VerifiedBy_FirstName: string,
    VerifiedDate: string,
    Remarks: string,
    POHeaderID: number,
    PONumber: string,
    MaterialMasterID: number,
    MCode: string,
    POLine_MaterialMasterID: number,
    LineNumber: string,
    ExcessShortageQty: number,
    loading: boolean,
    Description: string,
    HasDiscrepancy: boolean,
    DiscrepancyType: string,
    SupplierName: string,
    StoreRefNo: string,
    WHCode: string,
    ShipmentReceivedOn: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
}

@observer
class DiscrepancyComponent extends React.Component<any, IInboundDetails>{
    columns: any = [];
    Pendingcolumns: any = [];
    InboundDetailsServiceobj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    handleCancel1: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.InboundDetailsServiceobj = new InboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            InvoiceDropdownData: [],
            PODropdownData: [],
            MaterialDropdownData: [],
            LineNoDropdownData: [],
            CheckedByDropdownData: [],
            VerifiedByDropdownData: [],
            visible: false,
            visible1: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            DiscrepancyID: 0,
            UserID: 0,
            FirstName: '',
            CheckedDate: '',
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            VerifiedBy_UserID: 0,
            VerifiedBy_FirstName: '',
            VerifiedDate: '',
            Remarks: '',
            POHeaderID: 0,
            PONumber: '',
            MaterialMasterID: 0,
            MCode: '',
            POLine_MaterialMasterID: 0,
            LineNumber: '',
            ExcessShortageQty: 0,
            Description: '',
            loading: false,
            HasDiscrepancy: false,
            DiscrepancyType: "",
            SupplierName: "",
            StoreRefNo: "",
            WHCode: "",
            ShipmentReceivedOn: '',
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: "",
        }

        this.columns = [
            { key: "1", title: `${this.props.t('InboundDetails.Invoice')}`, dataIndex: 'InvoiceNumber' },
            { key: "2", title: `${this.props.t('InboundDetails.PO_Number')}`, dataIndex: 'PONumber' },
            { key: "3", title: `${this.props.t('InboundDetails.SKU')}`, dataIndex: 'MCode', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { key: "4", title: `${this.props.t('InboundDetails.Line_No')}`, dataIndex: 'LineNumber' },
            { key: "5", title: `${this.props.t('InboundDetails.Inv_UoM')}`, dataIndex: 'UoM' },
            { key: "6", title: `${this.props.t('InboundDetails.Invoice_Qty')}`, dataIndex: 'InvoiceQuantity', align: 'right' },
            { key: "7", title: 'Excess/Shortage Qty.', dataIndex: 'ReceivedQuantity', align: 'right' },
            { key: "8", title: `${this.props.t('InboundDetails.Description')}`, dataIndex: 'DiscrepancyDescription' },
            {
                key: "9", title: `${this.props.t('InboundDetails.Delete')}`, align: 'center', render: (record: any) => <>
                    <DeleteOutlined onClick={() => this.ConfirmDeleteDiscrepancyModel(record)} />
                </>
            }
        ]
        this.Pendingcolumns = [
            { key: "1", title: `${this.props.t('InboundDetails.Line_No')}`, dataIndex: 'LineNumber' },
            { key: "2", title: `${this.props.t('InboundDetails.SKU')}`, dataIndex: 'mcode', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { key: "3", title: `${this.props.t('InboundDetails.PO_Number')}`, dataIndex: 'PONumber' },
            { key: "4", title: `${this.props.t('InboundDetails.Invoice_No')}`, dataIndex: 'InvoiceNumber' },
            { key: "5", title: `${this.props.t('InboundDetails.Invoice_Qty')}`, dataIndex: 'InvoiceQuantity', align: 'right' },
            { key: "6", title: `${this.props.t('InboundDetails.Discrepancy_Type')}`, dataIndex: 'DiscrepancyType' },
            { key: "7", title: `${this.props.t('InboundDetails.Discrepancy_Qty')}`, dataIndex: 'QTY', align: 'right' },
            {
                key: "8",
                title: `${this.props.t('InboundDetails.Remarks')}`,
                dataIndex: '',
                render: (text: any) =>
                    <textarea defaultValue='' onChange={(event) => this.DiscrepencyDescription(event)}></textarea>
            },
            {
                title: `${this.props.t('InboundDetails.Action')}`,
                dataIndex: '',
                align: 'center',
                render: (text: any, record: any, index: any) =>
                    <span className='displayFlex'>
                        <Button onClick={() => this.SaveDiscrepancyRecords(record)}>{this.props.t('InboundDetails.Save_Discrepancy')}<SaveOutlined /></Button>
                    </span>
            },
        ]
        this.handleCancel1 = () => {
            this.setState({
                visible1: false,
                sticky_show: false,
                InvoiceNumber: '',
                SupplierInvoiceID: 0,
                PONumber: '',
                POHeaderID: 0,
                MCode: '',
                MaterialMasterID: 0,
                POLine_MaterialMasterID: 0,
                LineNumber: '',
                ExcessShortageQty: 0,
                Description: ""
            })
        }
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({
                    loading: false,
                    visible: false,
                    sticky_show: false,
                    SupplierInvoiceID: 0,
                    InvoiceNumber: '',
                    POHeaderID: 0,
                    PONumber: '',
                    MaterialMasterID: 0,
                    MCode: '',
                    POLine_MaterialMasterID: 0,
                    LineNumber: '',
                    ExcessShortageQty: 0,
                    Description: '',
                    DiscrepancyType: '',
                    UserID: 0,
                    FirstName: ''
                });
            }, 2000);
        };
        this.handleCancel = () => {
            // 
            this.setState({
                SupplierInvoiceID: 0,
                InvoiceNumber: '',
                POHeaderID: 0,
                PONumber: '',
                MaterialMasterID: 0,
                MCode: '',
                POLine_MaterialMasterID: 0,
                LineNumber: '',
                ExcessShortageQty: 0,
                Description: "",
                DiscrepancyType: '',
                UserID: 0,
                FirstName: '',
                visible: false,
                sticky_show: false
            });
        };
    }
    DiscrepencyDescription = (e: any) => {
        this.setState({ Description: e.target.value, sticky_show: false })
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            InvoiceDropdownData: [],
            PODropdownData: [],
            MaterialDropdownData: [],
            LineNoDropdownData: [],
            CheckedByDropdownData: [],
            VerifiedByDropdownData: [],
        })
    }

    PendingDiscrepencyModal() {

        if (this.state.HasDiscrepancy === false) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_check_Has_Discrepancy')}`);
            return false;
        }
        this.setState({
            visible1: true,
            sticky_show: false
        })
    }

    showModal = (record: any) => {
        if (this.state.HasDiscrepancy === false) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_check_Has_Discrepancy')}`);
            return false;
        }
        if (record) {
            this.setState({
                Description: record.DiscrepancyDescription,
                DiscrepancyID: record.DiscrepancyID,
                ExcessShortageQty: record.ReceivedQuantity,
                LineNumber: record.LineNumber,
                MaterialMasterID: record.MaterialMasterID,
                MCode: record.MCode,
                SupplierInvoiceID: record.SupplierInvoiceID,
                InvoiceNumber: record.InvoiceNumber,
                POHeaderID: record.POHeaderID,
                PONumber: record.PONumber,
                DiscrepancyType: record.DiscrepancyType,
                visible: true,
                sticky_show: false
            })
        } else {
            this.setState({
                SupplierInvoiceID: 0,
                InvoiceNumber: '',
                POHeaderID: 0,
                PONumber: '',
                DiscrepancyID: 0,
                MaterialMasterID: 0,
                MCode: '',
                POLine_MaterialMasterID: 0,
                LineNumber: '',
                ExcessShortageQty: 0,
                Description: '',
                UserID: 0,
                FirstName: '',
                DiscrepancyType: '',
                visible: true,
                sticky_show: false
            })
        }
    };
    ConfirmDeleteDiscrepancyModel = (record: any) => {
        this.setState({
            DeleteConfirmationShow: true,
            DeleteMessage: 'Are you sure you want to delete ?',
            DiscrepancyID: record.DiscrepancyID,
            sticky_show: false
        })
    }
    DeleteDiscrepancyModel = async (deleteconfirmation: any) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
            let DeleteDiscrepancEntityObject = {
                DiscrepancyID: this.state.DiscrepancyID,
            }
            const res: any = await this.InboundDetailsServiceobj.DeleteDiscrepancy(DeleteDiscrepancEntityObject);
            var getData: any = JSON.parse(res.data.result);
            if (getData) {
                if (getData === -1) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Verified')}`);
                    return false;
                }
                else if (getData === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Discrepancy_details_deleted_successfully')}`);
                    setTimeout(() => {
                        this.componentDidMount();
                    }, 3000)
                }
            }
        }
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
    UsersAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ UserID: 0, FirstName: '' });
        }
        this.ClearDropdownData();
        let UsersEntityObject = {
            tenantID: this.UserInfo.TenantID,
            logAccountID: this.UserInfo.AccountID,
            Prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLoadUsers(UsersEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ CheckedByDropdownData: tempData, sticky_show: false });
    }
    onSelectUsers = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FirstName: data[0].value })
        this.ClearDropdownData();
    }
    VerifiedByAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ VerifiedBy_UserID: 0, VerifiedBy_FirstName: "" });
        }
        this.ClearDropdownData();
        let UsersEntityObject = {
            tenantID: this.UserInfo.TenantID,
            logAccountID: this.UserInfo.AccountID,
            Prefix: prefix
        }
        const res: any = await this.CommonAutocompleteServiceobj.getLoadUsers(UsersEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ VerifiedByDropdownData: tempData, sticky_show: false });
    }
    onSelectVerifiedBy = (data: IKeyValueData[]) => {
        this.setState({ VerifiedBy_UserID: data[0].key, VerifiedBy_FirstName: data[0].value })
        this.ClearDropdownData();
    }
    InvoiceAutoComplete = async (prefix: any) => {
        this.ClearDropdownData();
        let InvoiceEntityObject = {
            "prefix": prefix,
            "inboundID": this.props.inbID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetInvoiceNumberForDiscservice(InvoiceEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].SupplierInvoiceID, value: getData[i].InvoiceNumber })
            }
        }
        this.setState({ InvoiceDropdownData: tempData, sticky_show: false });
    }
    onSelectInvoice = (data: IKeyValueData[]) => {
        this.setState({ SupplierInvoiceID: data[0].key, InvoiceNumber: data[0].value })
        this.ClearDropdownData();
    }
    PONumberAutoComplete = async (prefix: any) => {
        this.ClearDropdownData();
        let PONumberEntityObject = {
            "prefix": prefix,
            "inboundID": this.props.inbID,
            'TenantID': this.UserInfo.TenantID,
            'SupplierInvoiceID': this.state.SupplierInvoiceID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetPONumberForDiscservice(PONumberEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].POHeaderID, value: getData[i].PONumber })
            }
        }
        this.setState({ PODropdownData: tempData, sticky_show: false });
    }
    onSelectPONumber = (data: IKeyValueData[]) => {
        this.setState({ POHeaderID: data[0].key, PONumber: data[0].value })
        this.ClearDropdownData();
    }
    SKUAutoComplete = async (prefix: any) => {
        this.ClearDropdownData();
        let McodeEntityObject = {
            "prefix": prefix,
            "inboundID": this.props.inbID,
            'SupplierInvoiceID': this.state.SupplierInvoiceID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetMCodeForDiscservice(McodeEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ MaterialDropdownData: tempData, sticky_show: false });
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData();
    }
    POLineAutoComplete = async (prefix: any) => {
        this.ClearDropdownData();
        let LineNOEntityObject = {
            "InboundID": this.props.inbID,
            'SupplierInvoiceID': this.state.SupplierInvoiceID,
            'MaterialMasterID': this.state.MaterialMasterID,
            'POHeaderID': this.state.POHeaderID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetLineNOForDiscservice(LineNOEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].LineNumber.toString() })
            }
        }
        this.setState({ LineNoDropdownData: tempData, sticky_show: false });
    }
    onSelectPOLine = (data: IKeyValueData[]) => {
        this.setState({ POLine_MaterialMasterID: data[0].key, LineNumber: data[0].value })
        this.ClearDropdownData();
    }
    onChangeCheckBox = (e: any) => {
        var check = e.target.checked;
        this.setState({
            ...this.state,
            [e.target.name]: check,
            sticky_show: false,
        });
    };
    async SaveDiscrepancyRecords(record: any) {
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let SaveDiscrepancyRecordsEntityObject = {
            DiscrepancyID: record.DiscrepancyID === null || record.DiscrepancyID === undefined ? 0 : record.DiscrepancyID,
            IB_RefWarehouse_DetailsID: 0,
            MaterialMasterID: record.MaterialMasterID,
            SupplierInvoiceID: record.SupplierInvoiceID,
            LineNumber: record.LineNumber,
            ReceivedQuantity: record.QTY,
            DiscrepancyDescription: this.state.Description === undefined || this.state.Description === null ? "" : this.state.Description,
            CreatedBy: this.UserInfo.UserID,
            StoreiD: result[0].WarehouseID,
            IB_RefWH_DetailsID: 0,
            InboundID: this.props.inbID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID,
            DiscrepancyType: record.DiscrepancyType,
            SupplierInvoiceDetailsID: record.SupplierInvoiceDetailsID
        }
        const res: any = await this.InboundDetailsServiceobj.SaveUpdateDiscrepancyDetailsService(SaveDiscrepancyRecordsEntityObject)
        if (res.status === 200) {
            var getData = JSON.parse(res.data.entityObject.result);
            var ID = getData[0].N;
            if (ID === -4) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Already_Exists')}`);
                return false;
            }
            if (ID === -3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Quantity_is_more_than_excess_receive_Quantity')}`);
                return false;
            }
            if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Shortage_Qty_is_more_than_Invoice_Qty')}`);
                return false;
            }
            if (ID === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.No_Excess_and_Shortage_for_this_SKU')}`);
                return false;
            }
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Discrepancy_Details_Successfully_Added')}`);
                setTimeout(() => {
                    this.componentDidMount();
                    this.setState({ sticky_show: false, visible1: false })
                }, 3000)
                return false;
            }
            if (ID === 2) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Discrepancy_Details_Successfully_Updated')}`);
                setTimeout(() => {
                    this.componentDidMount();
                    this.setState({ sticky_show: false, visible1: false })
                }, 3000)
                return false;
            }
            if (ID === 3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Verified')}`);
                return false;
            }
            this.setState({ visible1: false, sticky_show: false })
            var Error = getData[0].Error
            if (Error !== undefined) {
                this.stickyText(true, 'error', 'Error', getData[0].Error);
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
                return false;
            }
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
        }
    }
    async SaveDiscrepancy() {
        if (this.state.HasDiscrepancy === false) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_check_Has_Discrepancy')}`);
            return false;
        }
        if (this.state.UserID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_Select_Checked_By')}`);
            return false;
        }
        if (this.state.CheckedDate === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_Select_Checked_Date')}`);
            return false;
        }
        if (this.state.VerifiedBy_UserID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_Select_Verified_By')}`);
            return false;
        }
        if (this.state.VerifiedDate === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Please_Select_Verified_Date')}`);
            return false;
        }
        let SaveDiscrepancyEntityObject = {
            disc_Remarks: this.state.Remarks === undefined || this.state.Remarks === null ? "" : this.state.Remarks.trim(),
            disc_CheckedBy: this.state.UserID.toString(),
            disc_CheckedDate: this.state.CheckedDate,
            disc_VerifiedBy: this.state.VerifiedBy_UserID.toString(),
            disc_VerifiedDate: this.state.VerifiedDate,
            inboundID: this.props.inbID
        }
        const res: any = await this.InboundDetailsServiceobj.SaveDiscrepancyDataService(SaveDiscrepancyEntityObject)
        if (res.status === 200) {
            if (Number(res.data.result) === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Saved_Successfully')}`);
                setTimeout(async () => {
                    let result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
                    let InboundBasicDataEntityObject: InboundBasicDataEntityObject = {
                        InboundId: result[0].InboundID,
                        LoginAccountId: this.UserInfo.AccountID,
                        LoginUserId: this.UserInfo.UserID,
                        LoginTanentId: this.UserInfo.TenantID
                    }
                    await InboundDetailsStoreCreation.getIbBasicDataStore(InboundBasicDataEntityObject);
                    this.componentDidMount();
                }, 3000);
            }
            else {
                this.stickyText(true, 'error', 'Error', 'Error while save');
            }
        }
    }
    SavePendingDiscrepancy = async () => {
        if (this.state.SupplierInvoiceID === 0 || this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select invoice");
            return false;
        }
        if (this.state.POHeaderID === 0 || this.state.POHeaderID === undefined || this.state.POHeaderID === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select po number");
            return false;
        }
        if (this.state.MaterialMasterID === 0 || this.state.MaterialMasterID === undefined || this.state.MaterialMasterID === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select sku");
            return false;
        }
        if (this.state.POLine_MaterialMasterID === 0 || this.state.POLine_MaterialMasterID === undefined || this.state.POLine_MaterialMasterID === null) {
            this.stickyText(true, 'warning', 'Warning', "Please select line number");
            return false;
        }
        if (this.state.ExcessShortageQty === 0 || this.state.ExcessShortageQty.toString() === "0" || this.state.ExcessShortageQty === undefined || this.state.ExcessShortageQty === null) {
            this.stickyText(true, 'warning', 'Warning', "Please enter valid quantity(more than zero)");
            return false;
        }
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let SaveDiscrepancyRecordsEntityObject = {
            "discrepancyID": this.state.DiscrepancyID,
            "materialMasterID": this.state.MaterialMasterID,
            "supplierInvoiceID": this.state.SupplierInvoiceID,
            "lineNumber": this.state.LineNumber,
            "receivedQuantity": this.state.ExcessShortageQty,
            "discrepancyDescription": this.state.Description,
            "userID": this.UserInfo.UserID,
            "inboundID": this.props.inbID,
            "warehouseId": this.UserInfo.Warehouses,
            "poNumber": this.state.PONumber,
            "tenantID": this.UserInfo.TenantID,
            "supplierID": result[0].SupplierID,
            "poHeaderID": this.state.POHeaderID,
            "invoiceNumber": this.state.InvoiceNumber,
            "mCode": this.state.MCode
        }
        const res: any = await this.InboundDetailsServiceobj.SaveDiscrepancyPopUpDataService(SaveDiscrepancyRecordsEntityObject)
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var ID = getData;
            if (ID === -9) {
                this.stickyText(true, 'warning', 'Warning', 'Error while updating discrepancy details');
                return false;
            }
            if (ID === -8) {
                this.stickyText(true, 'warning', 'Warning', 'This line item is already updated');
                return false;
            }
            if (ID === -7) {
                this.stickyText(true, 'warning', 'Warning', 'Quantity is more than excess received qty.');
                return false;
            }
            if (ID === -6) {
                this.stickyText(true, 'warning', 'Warning', 'Total qty. is more than invoice qty.');
                return false;
            }
            if (ID === -5) {
                this.stickyText(true, 'warning', 'Warning', "No excess and shortage for this item");
                return false;
            }
            if (ID === -4) {
                this.stickyText(true, 'warning', 'Warning', 'Invalid po line number');
                return false;
            }
            if (ID === -3) {
                this.stickyText(true, 'warning', 'Warning', 'Invoice number does not exist');
                return false;
            }
            if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', 'PO number does not exist');
                return false;
            }
            if (ID === -1) {
                this.stickyText(true, 'warning', 'Warning', 'Cannot change the shipment details, as shipment is verified');
                return false;
            }
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Discrepancy_Details_Successfully_Added')}`);
                setTimeout(() => {
                    this.componentDidMount();
                    this.setState({ visible1: false, sticky_show: false, SupplierInvoiceID: 0, InvoiceNumber: '', POHeaderID: 0, PONumber: '', MaterialMasterID: 0, MCode: '', POLine_MaterialMasterID: 0, LineNumber: '', ExcessShortageQty: 0, Description: "" })
                }, 3000)
                return false;
            }
            if (ID === 2) {
                this.stickyText(true, 'success', 'Success', `${this.props.t('DiscrepancyComponent_StickyMsg.Discrepancy_Details_Successfully_Updated')}`);
                setTimeout(() => {
                    this.componentDidMount();
                    this.setState({ visible1: false, sticky_show: false, SupplierInvoiceID: 0, InvoiceNumber: '', POHeaderID: 0, PONumber: '', MaterialMasterID: 0, MCode: '', POLine_MaterialMasterID: 0, LineNumber: '', ExcessShortageQty: 0, Description: "" })
                }, 3000)
                return false;
            }
            if (ID === 3) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DiscrepancyComponent_StickyMsg.Cannot_change_the_shipment_details_as_shipment_is_Verified')}`);
                return false;
            }
            this.setState({ visible1: false, sticky_show: false, SupplierInvoiceID: 0, InvoiceNumber: '', POHeaderID: 0, PONumber: '', MaterialMasterID: 0, MCode: '', POLine_MaterialMasterID: 0, LineNumber: '', ExcessShortageQty: 0, Description:"" })
            var Error = getData[0].Error
            if (Error !== undefined) {
                this.stickyText(true, 'error', 'Error', getData[0].Error);
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
                return false;
            }
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
        }
    }
    clearpop = () => {
        this.setState({
            SupplierInvoiceID: 0,
            InvoiceNumber: '',
            POHeaderID: 0,
            PONumber: '',
            MaterialMasterID: 0,
            MCode: '',
            POLine_MaterialMasterID: 0,
            LineNumber: '',
            ExcessShortageQty: 0,
            Description: '',
            DiscrepancyType: '',
            UserID: 0,
            FirstName: '',
            visible: true,
            visible1: true,
            sticky_show: false
        })
    }
    onSelectDiscrepancyType = (value: any) => {
        this.setState({ DiscrepancyType: value, sticky_show: false })
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (e.target.name === "ExcessShortageQty") {
            const re = /^\d{0,5}(\.\d{0,2})?$/;
                if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    componentDidMount = async () => {
        this.setState({ sticky_show: false })
        InboundDetailsStoreCreation.ClearData()
        let DiscrepancyDataEntityObject = {
            inboundID: this.props.inbID,
            poHeaderID: this.state.POHeaderID
        }
        await InboundDetailsStoreCreation.GetDiscrepancyDataStore(DiscrepancyDataEntityObject);
        let DiscrepancyDetailsEntityObject = {
            "inboundID": this.props.inbID,
            "warehouseId": this.UserInfo.Warehouses
        }
        const temp = await InboundDetailsStoreCreation.GetDiscrepancyDetailsStore(DiscrepancyDetailsEntityObject);
        if (temp) {
            this.setState({ ...this.state, FirstName: temp.Disc_CheckedBy, UserID: temp.CheckedByID, VerifiedBy_FirstName: temp.Disc_VerifiedBy, VerifiedBy_UserID: temp.VerifiedByID, CheckedDate: temp.Disc_CheckedDate.split(' ')[0], VerifiedDate: temp.Disc_VerifiedDate.split(' ')[0], Remarks: temp.Disc_Remarks })
        }
        if (!isNaN(this.props.inbID)) {
            let GetData: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
            if (GetData.length) {
                this.setState({
                    SupplierName: GetData[0].SupplierName === null || GetData[0].SupplierName === undefined ? "" : GetData[0].SupplierName,
                    StoreRefNo: GetData[0].StoreRefNo === null || GetData[0].StoreRefNo === undefined ? "" : GetData[0].StoreRefNo,
                    WHCode: GetData[0].WHCode === null || GetData[0].WHCode === undefined ? "" : GetData[0].WHCode,
                    sticky_show: false
                });
            }
            else {
                return false
            }
        }
        else {
            return false
        }
    }
    public render() {
        const { visible1 } = this.state;
        const { DiscrepancyData } = InboundDetailsStoreCreation;
        const { t } = this.props;
        return (
            <div>
                <>
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.DeleteDiscrepancyModel}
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
                <Checkbox
                    name="HasDiscrepancy"
                    onChange={this.onChangeCheckBox}
                    checked={this.state.HasDiscrepancy}
                >
                    {t('InboundDetails.Has_Discrepancy')}
                </Checkbox> <br /><br />
                <h4>{t('InboundDetails.INBOUND_DISCREPANCY_FORM')}</h4>
                <div className="Discrepancy_span">
                    <Row gutter={24}>
                        <Col span={8}>
                            <span><b>{t('InboundDetails.Supplier_Name')} </b> {this.state.SupplierName}</span>
                            <span><b>{t('InboundDetails.Store_RefNo_')} </b> {this.state.StoreRefNo}</span>
                            <span><b>{t('InboundDetails.Warehouse_Name')} </b>{this.state.WHCode}</span>
                        </Col>
                        <Col span={8}>
                            <span><b>{t('InboundDetails.AWB_BL_No')} </b></span>
                            <span><b>{t('InboundDetails.Clearance_Agent')} </b></span>
                            <span><b>{t('InboundDetails.Received_Date')}</b>{this.state.ShipmentReceivedOn}</span>
                        </Col>
                    </Row>
                </div>
                <Row gutter={16}>
                    <Col className="gutter-row View_Report" span={12} >
                        <b><span>{t('InboundDetails.Pending_Discrepancy_Records')}<Button onClick={() => this.PendingDiscrepencyModal()}>Add Discrepancy<PlusOutlined /></Button></span></b>
                    </Col>
                </Row>
                <br />
                {
                    DiscrepancyData.Table?.length ?
                        <Row gutter={16}>
                            <Col className="gutter-row" span={12} >
                                <b><span>{t('InboundDetails.Discrepancy_List')}</span></b>
                            </Col>
                            <Col className="gutter-row" span={24} >
                                <Table
                                    rowKey="InboundID"
                                    className='Table_Scroll table-striped-rows'
                                    columns={this.columns}
                                    dataSource={DiscrepancyData.Table}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: DiscrepancyData.Table !== undefined ? DiscrepancyData.Table?.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        : null
                }
                <Row gutter={16}>
                    <Col className="gutter-row" span={24} >
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={8} >
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.CheckedByDropdownData}
                                onValueSelect={this.onSelectUsers}
                                AutocompleteOnChange={this.UsersAutoComplete}
                                defaultValue={this.state.FirstName}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.FirstName}
                                label={t('InboundDetails.Checked_By')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={8} >
                        <div className="divFlex">
                            <input type="date"
                                name="CheckedDate"
                                autoComplete="off"
                                onChange={this.handleChange}
                                value={this.state.CheckedDate !== '' || this.state.CheckedDate !== null ? moment(this.state.CheckedDate).format("YYYY-MM-DD") : ''}
                            />
                            <label>{t('InboundDetails.Checked_Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={8} >
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.VerifiedByDropdownData}
                                onValueSelect={this.onSelectVerifiedBy}
                                AutocompleteOnChange={this.VerifiedByAutoComplete}
                                defaultValue={this.state.VerifiedBy_FirstName}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.VerifiedBy_FirstName}
                                label={t('InboundDetails.Verified_By')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row" span={8} >
                        <div className="divFlex">
                            <input type="date"
                                name="VerifiedDate"
                                autoComplete="off"
                                onChange={this.handleChange}
                                value={this.state.VerifiedDate !== '' || this.state.VerifiedDate !== null ? moment(this.state.VerifiedDate).format("YYYY-MM-DD") : ''}
                            />
                            <label> {t('InboundDetails.Verified_Date')}</label>
                            <CalendarOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={8} >
                        <div className="divFlex">
                            <input type="text" required
                                name="Remarks"
                                autoComplete="off"
                                maxLength={200}
                                onChange={this.handleChange}
                                value={this.state.Remarks}
                            />
                            <label>{t('InboundDetails.Remarks')}</label>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={5} ></Col>
                    <Col className="gutter-row button-alignment" span={3}>
                        <Button onClick={() => this.SaveDiscrepancy()}>{t('InboundDetails.Save')} <SaveOutlined /></Button>
                    </Col>
                </Row>

                <Modal
                    visible={visible1}
                    title={t('InboundDetails.Pending_Discrepancy_Records')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel1}
                    className='Disc_Modal'
                    footer={[
                        <>
                            <Button key="back" onClick={this.handleCancel1}>
                                {t('InboundDetails.Close')} <CloseOutlined />
                            </Button>
                            <Button key="Save" onClick={this.SavePendingDiscrepancy}>
                                {t('InboundDetails.Save')} <SaveOutlined />
                            </Button>
                        </>
                    ]}
                >
                    <Row gutter={16}>
                        <Col span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InvoiceDropdownData}
                                    onValueSelect={this.onSelectInvoice}
                                    AutocompleteOnChange={this.InvoiceAutoComplete}
                                    defaultValue={this.state.InvoiceNumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.InvoiceNumber}
                                    label={t('InboundDetails.Invoice')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.PODropdownData}
                                    onValueSelect={this.onSelectPONumber}
                                    AutocompleteOnChange={this.PONumberAutoComplete}
                                    defaultValue={this.state.PONumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.PONumber}
                                    label={t('InboundDetails.PO_Number')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.MaterialDropdownData}
                                    onValueSelect={this.onSelectSKU}
                                    AutocompleteOnChange={this.SKUAutoComplete}
                                    defaultValue={this.state.MCode}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.MCode}
                                    label={t('InboundDetails.SKU')}
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                        <Col span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.LineNoDropdownData}
                                    onValueSelect={this.onSelectPOLine}
                                    AutocompleteOnChange={this.POLineAutoComplete}
                                    defaultValue={this.state.LineNumber}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.LineNumber}
                                    label='PO Line'
                                />
                                <span className="required-label"></span>
                                <SearchOutlined className="Icon_Align" />
                            </div>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col className="gutter-row" span={6} >
                            <div className="divFlex">
                                <input type="text" required
                                    name="ExcessShortageQty"
                                    autoComplete="off"
                                    min={0.00}
                                    onChange={this.handleChange}
                                    value={this.state.ExcessShortageQty === 0 ? '' : this.state.ExcessShortageQty}
                                />
                                <label>{t('InboundDetails.Quantity')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={6} >
                            <div className="divFlex">
                                <input type="text" required
                                    name="Description"
                                    autoComplete="off"
                                    maxLength={200}
                                    onChange={this.handleChange}
                                    value={this.state.Description}
                                />
                                <label>{t('InboundDetails.Description')}</label>
                            </div>
                        </Col>
                        <Col span={6}>
                            <div className="divFlex">
                                <input
                                    type='file'
                                    name='AttachedFile'
                                    onChange={this.handleChange}
                                />
                                <label className=''>Attached File</label>
                            </div>
                        </Col>
                    </Row>
                </Modal>
            </div>
        );
    }
}
export default withTranslation()(DiscrepancyComponent)