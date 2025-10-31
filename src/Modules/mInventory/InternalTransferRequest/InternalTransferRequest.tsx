import { Collapse, Row, Col, Button, Tooltip, Table, Modal } from 'antd';
import { RollbackOutlined, SaveOutlined, SearchOutlined, DeleteOutlined, CalendarOutlined, CheckCircleOutlined, CloseCircleOutlined, PrinterOutlined } from '@ant-design/icons';
import { Layout } from 'antd';
import { NavLink } from 'react-router-dom';
import { IInternalTransferRequest, IKeyValueData } from './InternalTransferRequestUtils';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { InternalTransferRequestService } from './InternalTransferRequestService.service';
import { InternalTransferRequestStoreCreation } from './InternalTransferRequestStore.store';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import AlertConfirmationComponent from "../../../common/ConfirmationAlert/ConfirmationAlert";
import PrintLabelCommonComponent from '../../../common/PrintService/PrintLabelCommonComponent';
import { CurrentStockReportService } from '../CurrentStock/CurrentStockReportService.service';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import moment from 'moment';
const { Panel } = Collapse;
const { Content } = Layout;

@observer
class InternalTransferRequest extends React.Component<any, IInternalTransferRequest> {
    TransferRequestDetailsColumns: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    InternalTransferRequestsObj: InternalTransferRequestService;
    CurrentStockReportServiceobj: CurrentStockReportService;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.InternalTransferRequestsObj = new InternalTransferRequestService();
        this.CurrentStockReportServiceobj = new CurrentStockReportService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            TTypeDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            ToLocationDropdownData: [],
            PalletDropdownData: [],
            ToPalletDropdownData: [],
            BatchNoDropdownData: [],
            ProjRefNoDropdownData: [],
            FBinDropdownData: [],
            ToBinDropdownData: [],
            QuantityDropdownData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            TransferType: '',
            TransferTypeID: 0,
            FulfillStatusID: 0,
            FulfillStatus: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            MCode: '',
            MaterialMasterID: 0,
            LocationID: 0,
            Location: '',
            FromLoction: '',
            FromLocationID: 0,
            TOLocationID: 0,
            TOLOCATION: '',
            Quantity: 0,
            ToLocation: '',
            ToLocationID: 0,
            CartonID: 0,
            CartonCode: '',
            TOCartonID: 0,
            TOCartonCode: '',
            FromId: 0,
            Code: '',
            TOSL: '',
            FromSL: '',
            ToId: 0,
            CodeTo: '',
            FromStorageLocationID: 0,
            ToStorageLocationID: 0,
            BatchNo: '',
            TransferRequestID: 0,
            TransferRequestNumber: '',
            Remarks: '',
            TransferRequestDetailsID: 0,
            IsTransfer: 0,
            WarehouseId: 0,
            AVAILQTY: 0,
            BATCHNO: "",
            ProjRefNo: "",
            FromEXPDate: "",
            ToEXPDate: '',
            FromBatchGradeDropdownData: [],
            FromBatchGrade: '',
            ToBatchGradeDropdownData: [],
            ToBatchGrade: '',
            SLocForBatchGradeID: 0,
            SLocForBatchGrade: '',
            ToSLocForBatchGrade : '',
            SLocForBatchGradeDropdownData: [],
            ToSLocDropdownData : [],
            ToMaterialDropdownData: [],
            ToGradeDropdownData: [],
            ToMCode: '',
            ToMaterialMasterID: 0,
            FromGrade: "",
            ToGrade: "",
            ManualToBatchGrade: "",
            AlertConfirmationShow: false,
            AlertMessage: "",
            AlertMessageTitle: "",
            IsApproved: 0,
            PrintConfirm:false,
            PrintRecordData:[], 
            ToSLocID : 0,
            ToSLoc : ''
        }
        this.TransferRequestDetailsColumns = [
            { title: `${this.props.t('InternalTransferRequest.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('InternalTransferRequest.To_SKU')}`, dataIndex: 'TOMCode' },
            { title: `${this.props.t('InternalTransferRequest.From_Location')}`, dataIndex: 'FromLoction' },
            { title: `${this.props.t('InternalTransferRequest.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
            { title: `${this.props.t('InternalTransferRequest.From_SL')}`, dataIndex: 'FromSL', },
            { title: `${this.props.t('InternalTransferRequest.To_SL')}`, dataIndex: 'TOSL', },
            { title: `${this.props.t('InternalTransferRequest.From_Pallt')}`, dataIndex: 'FromPallet' },
            { title: `${this.props.t('InternalTransferRequest.To_Pallet')}`, dataIndex: 'ToPallet' },
            { title: `${this.props.t('InternalTransferRequest.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('InternalTransferRequest.FromGrade')}`, dataIndex: 'FromGrade' },
            { title: `${this.props.t('InternalTransferRequest.To_Batch_No')}`, dataIndex: 'ToBatchNo' },
            { title: `${this.props.t('InternalTransferRequest.ToGrade')}`, dataIndex: 'ToGrade' },
            { title: `${this.props.t('InternalTransferRequest.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('InternalTransferRequest.To_Location')}`, dataIndex: 'ToLocation', },
            {
                title: `${this.props.t('InternalTransferRequest.Action')}`,
                dataIndex: "Edit",
                textAlign: "center ",
                render: (text: any, record: any, index: any) =>
                    <span>
                        {
                            this.state.FulfillStatus === 'Open' ?
                                <>
                                    <span onClick={(event) => this.DeleteMaterialRequest(record)}>
                                        <Tooltip placement="right" title={this.props.t('InternalTransferRequest.Delete')}>
                                            <DeleteOutlined />
                                        </Tooltip>
                                    </span>
                                </>
                                : <></>
                        }
                    </span>,
            },
            {
                title: 'Print',
                render: (text: any, record: any, index: any) =>
                    <span><Tooltip placement="left" title="Print">
                        <PrinterOutlined onClick={() => this.printConfirmation(record)} />
                    </Tooltip>
                    </span>
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            TTypeDropdownData: [],
            MaterialDropdownData: [],
            LocationDropdownData: [],
            ToLocationDropdownData: [],
            PalletDropdownData: [],
            ToPalletDropdownData: [],
            BatchNoDropdownData: [],
            ProjRefNoDropdownData: [],
            FBinDropdownData: [],
            ToBinDropdownData: [],
            QuantityDropdownData: [],
            FromBatchGradeDropdownData: [],
            ToBatchGradeDropdownData: [],
            SLocForBatchGradeDropdownData: [],
            ToSLocDropdownData : [],
            ToMaterialDropdownData: [],
            AlertConfirmationShow: false,
            AlertMessage: "",
            AlertMessageTitle: ""
        })
    }
    printConfirmation = (record: any) => {
        this.setState({ PrintConfirm: true, PrintRecordData: record, sticky_show: false });
    }
    closePrintPopup = () => {
        this.setState({ ...this.state, PrintConfirm: false, sticky_show: false });
    }
    handlingError = (data: any) => {
        this.stickyText(data.visible, data.Type, data.Types, data.message);
        return false;
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseId: 0, WHCode: '', TenantID: 0, TenantName: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let WarehouseDropdownEntityObject = {
            AccountID: this.UserInfo.AccountID,
            UserID: this.UserInfo.UserID,
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetFastMovingWHService(WarehouseDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
                }
                this.setState({ WHDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseId: data[0].key, WHCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let TenantDropdownEntityObject = {
            prefix: prefix,
            whid: this.state.WarehouseId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(TenantDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
                }
                this.setState({ TenantDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    TransferTypeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TransferTypeID: 0, TransferType: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let TransferTypeEntityObject = {}
        const res: any = await this.CommonAutoCompleteServicesObj.getTransferTypeService(TransferTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TransferTypeID, value: getData[i].TransferType })
                }
                this.setState({ TTypeDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectTransferType = (data: IKeyValueData[]) => {
        this.setState({ TransferTypeID: data[0].key, TransferType: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    GetAvlQuantity = async (date: any) => {
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: 0,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: this.state.BatchNo,
            storageLocationID: this.state.FromId,
            expDate: date,
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    MaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ MaterialMasterID: 0, MCode: '', ToMaterialMasterID: 0, ToMCode: '', LocationID: 0, Location: '', CartonID: 0, CartonCode: '', BATCHNO: '', BatchNo: '', AVAILQTY: 0, Quantity: 0, FromId: 0, FromSL: "", TOSL: "", ToId: 0, sticky_show: false });
        }
        this.ClearDropdownData();
        let MaterialDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMaterial_InternalService(MaterialDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
                this.setState({ MaterialDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectMaterial = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    ToMaterialAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ToMaterialMasterID: 0, ToMCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let MaterialDropdownEntityObject = {
            prefix: prefix,
            TenantID: this.state.TenantID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetMaterial_InternalService(MaterialDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
                }
                const FilteredToSKU = tempData.filter(item => item.key !== this.state.MaterialMasterID);
                if (FilteredToSKU.length) this.setState({ ToMaterialDropdownData: FilteredToSKU, sticky_show: false });
                else this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectToMaterial = (data: IKeyValueData[]) => {
        this.setState({ ToMaterialMasterID: data[0].key, ToMCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    BatchNoAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ BATCHNO: '', BatchNo: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let MaterialDropdownEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            prefix: prefix,
            TenantID: this.state.TenantID,
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetBatchListDropDownService(MaterialDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].BATCHNO })
                }
                this.setState({ BatchNoDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectBatchNo = async (data: IKeyValueData[]) => {
        this.setState({ BatchNo: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: this.state.LocationID,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: data[0].value,
            storageLocationID: this.state.FromId,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    FromBatchGradeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ FromBatchGrade: '', ToBatchGrade: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let GetBatchGradeListEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            prefix: prefix,
            TenantID: this.state.TenantID,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetBatchGradeListDropDownService(GetBatchGradeListEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].BATCHNO })
                }
                this.setState({ FromBatchGradeDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectFromBatchGrade = async (data: IKeyValueData[]) => {
        this.setState({ FromBatchGrade: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: this.state.LocationID,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: data[0].value,
            storageLocationID: this.state.FromId,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        let GetGradeListByBatchEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            TenantID: this.state.TenantID,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0,
            BatchNo: data[0].value
        }
        const GradeResult: any = await this.CommonAutoCompleteServicesObj.GetGradeDropDownServiceByBatch(GetGradeListByBatchEntityObject);
        if (GradeResult.status === 200) {
            var GradeData = JSON.parse(GradeResult.data.result);
            if (GradeData[0]) {
                this.setState({ FromGrade: GradeData[0].Grade, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    ToBatchGradeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ToBatchGrade: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let GetBatchGradeListEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            prefix: prefix,
            TenantID: this.state.TenantID,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetBatchListDropDownService(GetBatchGradeListEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].BATCHNO })
                }
                const FilteredToBatch = tempData.filter(item => item.value !== this.state.FromBatchGrade);
                if (FilteredToBatch.length) this.setState({ ToBatchGradeDropdownData: FilteredToBatch, sticky_show: false });
                else this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectToBatchGrade = async (data: IKeyValueData[]) => {
        this.setState({ ToBatchGrade: data[0].value })
        let GetGradeListByBatchEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            TenantID: this.state.TenantID,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0,
            BatchNo: data[0].value
        }
        const GradeResult: any = await this.CommonAutoCompleteServicesObj.GetGradeDropDownServiceByBatch(GetGradeListByBatchEntityObject);
        if (GradeResult.status === 200) {
            var GradeData = JSON.parse(GradeResult.data.result);
            if (GradeData[0]) {
                this.setState({ ToGrade: GradeData[0].Grade, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
        this.ClearDropdownData();
    }
    ToGradeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ToGrade: '', sticky_show: false });
        }
        let GetGradeListByBatchEntityObject = {
            prefix: prefix,
        }
        const GradeResult: any = await this.CommonAutoCompleteServicesObj.getMGrades(GetGradeListByBatchEntityObject);
        if (GradeResult.status === 200) {
            var GradeData = JSON.parse(GradeResult.data.result);
            var tempData = [];
            if (GradeData.length) {
                for (var i = 0; i < GradeData.length; i++) {
                    tempData.push({ key: GradeData[i].GradeId, value: GradeData[i].Grade })
                }
                this.setState({ ToGradeDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectToGrade = async (data: IKeyValueData[]) => {
        this.setState({ ToGrade: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    SLocForBatchGradeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ FromId: 0, FromSL: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let FromSLEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            prefix: prefix,
            TenantID: this.state.TenantID,
            BatchNo: this.state.FromBatchGrade,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSLOCDropDownServiceForBatchGrade(FromSLEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].StorageLocationID, value: getData[i].StorageLocation })
                }
                this.setState({ SLocForBatchGradeDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectSLocForBatchGrade = async (data: IKeyValueData[]) => {
        this.setState({ SLocForBatchGradeID: data[0].key, SLocForBatchGrade: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: this.state.LocationID,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: this.state.FromBatchGrade || this.state.BatchNo,
            storageLocationID: data[0].key,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    ToSLocAutoCompleteDropDown = async (prefix: string) => {
    if (prefix === '') {
            this.setState({ ToSLocID: 0, ToSLoc: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let ToSLEntityObject = {}
        const res: any = await this.CommonAutoCompleteServicesObj.GetStorageLocationService(ToSLEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].Id, value: getData[i].LocationCode })
                }
                this.setState({ ToSLocDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectToSLocData = (data : IKeyValueData[]) => {
        this.setState({ ToSLocID: data[0].key, ToSLoc: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    ProjectRefAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ProjRefNo: "", sticky_show: false });
        }
        this.ClearDropdownData();
        let MaterialDropdownEntityObject = {
            materialMasterID: this.state.MaterialMasterID,
            locationID: this.state.LocationID,
            cartonID: this.state.CartonID,
            prefix: prefix,
            TenantID: this.state.TenantID,
            batchNo: this.state.BatchNo
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetProjectRefNoDropDownService(MaterialDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].ProjectRefNo })
                }
                this.setState({ ProjRefNoDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectProjectRef = async (data: IKeyValueData[]) => {
        this.setState({ ProjRefNo: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: data[0].key,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: this.state.BatchNo,
            storageLocationID: this.state.FromId,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    LocationsAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ LocationID: 0, Location: '', CartonID: 0, CartonCode: '', AVAILQTY: 0, sticky_show: false });
        }
        this.ClearDropdownData();
        let LocationsDropdownEntityObject = {
            TenantID: this.state.TenantID,
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseId,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetLocationsDropDownService(LocationsDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
                }
                this.setState({ LocationDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectLocations = async (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: data[0].key,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: this.state.BatchNo,
            storageLocationID: this.state.FromId,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
    }
    TOLocationsAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TOLocationID: 0, TOLOCATION: '', TOCartonID: 0, TOCartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let LocationsDropdownEntityObject = {
            LocationID: this.state.LocationID,
            ToLocationID: this.state.TOLocationID,
            WarehouseID: this.state.WarehouseId,
            AccountID: this.UserInfo.AccountID,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTOLocationsService(LocationsDropdownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            var tempData1 = [];
            if (getData.Table.length) {
                for (var i = 0; i < getData.Table.length; i++) {
                    tempData.push({ key: getData.Table[i].LocationID, value: getData.Table[i].Location })
                }
                // tempData1 = tempData.filter((item: any) => item.key !== this.state.LocationID);
                // this.setState({ ToLocationDropdownData: tempData1, sticky_show: false });
                this.setState({ ToLocationDropdownData: tempData, sticky_show: false });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectTOLocations = (data: IKeyValueData[]) => {
        this.setState({ TOLocationID: data[0].key, TOLOCATION: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    PalletDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CartonID: 0, CartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let PalletDataEntityObject = {
            LocationID: this.state.LocationID,
            WarehouseID: this.state.WarehouseId,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix,
            IsProdOrder: this.state.TransferTypeID === 11 ? 1 : this.state.TransferTypeID === 12 ? 2 : 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetPalletsDropDownService(PalletDataEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
                }
                this.setState({ PalletDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectPalletData = async (data: IKeyValueData[]) => {
        this.setState({ CartonID: data[0].key, CartonCode: data[0].value, sticky_show: false })
        this.ClearDropdownData();
    }
    TOPalletDataAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TOCartonID: 0, TOCartonCode: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let GetToPalletsDropDownEntityObject = {
            LocationID: this.state.TOLocationID,
            WarehouseID: this.state.WarehouseId,
            AccountID: this.UserInfo.AccountID,
            MaterialMasterId: this.state.MaterialMasterID,
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetToPalletsDropDownService(GetToPalletsDropDownEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
                }
                this.setState({ ToPalletDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectTOPalletData = (data: IKeyValueData[]) => {
        this.setState({ TOCartonID: data[0].key, TOCartonCode: data[0].value })
        this.ClearDropdownData();
    }
    FromSLAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ FromId: 0, FromSL: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let FromSLEntityObject = {
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSLOCDropDownService(FromSLEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].Id, value: getData[i].Code })
                }
                this.setState({ FBinDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectFromSL = async (data: IKeyValueData[]) => {
        this.setState({ FromId: data[0].key, FromSL: data[0].value })
        let AvaliableQuantityEntityObject = {
            tenantID: this.state.TenantID,
            cartonID: this.state.CartonID,
            locationID: this.state.LocationID,
            materialMasterID: this.state.MaterialMasterID,
            batchNo: this.state.BatchNo,
            storageLocationID: data[0].key,
            expDate: "",
            pojectRefNo: this.state.ProjRefNo
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var AVAILQTY = 0
        if (res.status === 200) {
            AVAILQTY = getData[0].N
        }
        this.setState({ AVAILQTY: AVAILQTY, sticky_show: false });
        this.ClearDropdownData();
    }
    ToSLAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ToId: 0, TOSL: '', sticky_show: false });
        }
        this.ClearDropdownData();
        let ToSLEntityObject = {
            prefix: prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSLOCDropDownService(ToSLEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (getData.length) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].Id, value: getData[i].Code })
                }
                this.setState({ ToBinDropdownData: tempData });
            }
            else {
                this.stickyText(true, 'warning', 'Warning', this.props.t('EditItemMasterRequest_StickyMsg.No_Data_Found'));
            }
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    onSelectToSL = (data: IKeyValueData[]) => {
        this.setState({ ToId: data[0].key, TOSL: data[0].value, sticky_show: false })
        this.ClearDropdownData();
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
    EditMaterialRequest = async (record: any) => {
        if (record.TransferRequestDetailsID) {
            this.setState({
                MCode: record.MCode,
                MaterialMasterID: record.MaterialMasterID,
                LocationID: record.FromLocationID,
                Location: record.FromLoction,
                CartonID: record.fromCartonID,
                CartonCode: record.fromCartoncode,
                BatchNo: record.BatchNo,
                FromId: record.FromStorageLocationID,
                FromSL: record.FromSL,
                ToId: record.ToStorageLocationID,
                TOSL: record.TOSL,
                Quantity: record.Quantity,
                TOLocationID: record.ToLocationID,
                TOLOCATION: record.ToLocation,
                TOCartonID: record.toCartonID,
                TOCartonCode: record.toCartoncode,
                TransferRequestDetailsID: record.TransferRequestDetailsID,
                TransferRequestID: record.TransferRequestID
            })
            this.GetAvaliableQuantity(record);
        }
    }
    GetAvaliableQuantity = async (record: any) => {
        let AvaliableQuantityEntityObject = {
            TENANTID: this.state.TenantID,
            CARTIONID: record.fromCartonID === null ? 0 : record.fromCartonID,
            LOCATIONID: record.FromLocationID === null ? 0 : record.FromLocationID,
            MATERIALMASTERID: record.MaterialMasterID,
            BATCHNO: record.BATCHNO,
            STORAGELOCATIONID: record.FromStorageLocationID === null ? 0 : record.FromStorageLocationID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res: any = await this.InternalTransferRequestsObj.AvaliableQuantityService(AvaliableQuantityEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i + 1, value: getData[i].N.toString() })
            }
        }
        this.setState({ AVAILQTY: parseInt(tempData[0].value) });
        this.forceUpdate();
    }

    DeleteMaterialRequest = async (record: any) => {
        var DeleteTransferDetailsEntityObject = {
            transferRequestDetailsID: record.TransferRequestDetailsID
        }
        const res: any = await this.InternalTransferRequestsObj.DeleteTransferDetailsService(DeleteTransferDetailsEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            if (getData === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('InternalTransferRequest_StickyMsg.Successfully_Deleted'));
                setTimeout(() => {
                    this.props.history.push(`${`/Orders/HouseKeeping/InternalTransferRequest`}/${record.TransferRequestID}`)
                    this.componentDidMount()
                }, 2000)
            }
            else if (getData === 2) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Transfer_already_Initiated'));
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('InternalTransferRequest_StickyMsg.internal_server_error'));
            }
        }
        else {
            this.stickyText(true, 'error', 'Error', this.props.t('InternalTransferRequest_StickyMsg.internal_server_error'));
            this.componentDidMount()
        }
    }

    async SaveUpdateTransferHeader() {
        if (this.state.WHCode === null || this.state.WHCode === undefined || this.state.WHCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.TenantName === null || this.state.TenantName === undefined || this.state.TenantName === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_Tenant'));
            return false;
        }
        if (this.state.TransferType === null || this.state.TransferType === undefined || this.state.TransferType === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_TransferType'));
            return false;
        }
        let SaveUpdateTransferHeaderEntityObject = {
            tenantID: this.state.TenantID,
            WarehouseId: this.state.WarehouseId,
            TransferTypeID: this.state.TransferTypeID,
            Remarks: this.state.Remarks.trim(),
            UserID: this.UserInfo.UserID,
            IsSuggestedReg: 0,
        };
        const res: any = await this.InternalTransferRequestsObj.SaveUpdateTransferHeaderService(SaveUpdateTransferHeaderEntityObject);
        if (res.status === 200) {
            var getData = [];
            getData = JSON.parse(res.data.result);
            var TransferRequestID = getData;

            if (getData > 0) {
                this.stickyText(true, 'success', 'Success', this.props.t('InternalTransferRequest_StickyMsg.Transfer_Header_Details_Saved_Successfully'));
                setTimeout(() => {
                    this.props.history.push(`${`/Orders/HouseKeeping/InternalTransferRequest`}/${TransferRequestID}`)
                    this.componentDidMount()
                }, 2000)
            }
            else {
                this.stickyText(true, 'error', 'Error', this.props.t('InternalTransferRequest_StickyMsg.internal_server_error'));
            }
        }
        else {
            this.stickyText(true, 'error', 'Error', this.props.t('InternalTransferRequest_StickyMsg.internal_server_error'));
            this.componentDidMount()
        }
    }
    async SaveUpdateTransferDetails() {
        if (this.state.MCode === null || this.state.MCode === undefined || this.state.MCode === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_SKU'));
            return false;
        }
        if (this.state.TransferTypeID === 8) {
            if (this.state.ToMCode === null || this.state.ToMCode === undefined || this.state.ToMCode === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_SKU'));
                return false;
            }
        }
        if (this.state.LocationID === null || this.state.LocationID === undefined || this.state.LocationID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_From_Location'));
            return false;
        }
        if (this.state.CartonID === null || this.state.CartonID === undefined || this.state.CartonID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_From_Pallet'));
            return false;
        }
        if (this.state.TOCartonID === null || this.state.TOCartonID === undefined || this.state.TOCartonID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_Pallet'));
            return false;
        }
        if (this.state.TransferTypeID === 8 || this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12) {
            // if (this.state.CartonID === null || this.state.CartonID === undefined || this.state.CartonID === 0) {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_Pallet'));
            //     return false;
            // }
            // if (this.state.TOCartonID === null || this.state.TOCartonID === undefined || this.state.TOCartonID === 0) {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_Pallet'));
            //     return false;
            // }
            if (this.state.FromBatchGrade === null || this.state.FromBatchGrade === undefined || this.state.FromBatchGrade === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select from batch grade");
                return false;
            }
            if (this.state.ToBatchGrade === "Manual Entry" && (this.state.ManualToBatchGrade === null || this.state.ManualToBatchGrade === undefined || this.state.ManualToBatchGrade === "")) {
                this.stickyText(true, 'warning', 'Warning', "Please enter from batch grade");
                return false;
            }
            if (this.state.ToBatchGrade === null || this.state.ToBatchGrade === undefined || this.state.ToBatchGrade === "") {
                this.stickyText(true, 'warning', 'Warning', "Please select to batch grade");
                return false;
            }
            if (this.state.SLocForBatchGradeID === null || this.state.SLocForBatchGradeID === undefined || this.state.SLocForBatchGradeID === 0) {
                this.stickyText(true, 'warning', 'Warning', "Please select SLoc");
                return false;
            }
        }
        if (this.state.TransferTypeID === 4 && (this.state.BatchNo === null || this.state.BatchNo === undefined || this.state.BatchNo === "")) {
            this.stickyText(true, 'warning', 'Warning', "Please select batch no.");
            return false;
        }
        var Quantity = Number(this.state.Quantity);
        if (this.state.TransferTypeID === 5) {
            if (this.state.FromSL === null || this.state.FromSL === undefined || this.state.FromSL === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_From_SL'));
                return false;
            }
            if (this.state.TOSL === null || this.state.TOSL === undefined || this.state.TOSL === '') {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_SL'));
                return false;
            }
            if (this.state.FromSL === this.state.TOSL) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.From_SL_and_To_SL_cannot_be_same'));
                return false;
            }
            if (Quantity === null || Quantity === undefined || Quantity === 0 || Quantity?.toString() === "" || Quantity?.toString() === "0") {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Enter_Transfer_Qunatity'));
                return false;
            }
            if (this.state.LocationID === this.state.TOLocationID) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.From_Location_and_To_Location_cannot_be_same'));
                return false;
            }
        }
        if (this.state.TransferTypeID === 4 || this.state.TransferTypeID === 8) {
            if (this.state.TOLocationID === null || this.state.TOLocationID === undefined || this.state.TOLocationID === 0) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_Location'));
                return false;
            }
            // if (this.state.TOCartonID === null || this.state.TOCartonID === undefined || this.state.TOCartonID === 0) {
            //     this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_Select_To_Pallet'));
            //     return false;
            // }
        }
        if (this.state.AVAILQTY === null || this.state.AVAILQTY === undefined || this.state.AVAILQTY === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Please_select_Available_Quantity'));
            return false;
        }
        if (this.state.Quantity === null || this.state.Quantity === undefined || this.state.Quantity === 0 || Quantity?.toString() === "" || Quantity?.toString() === "0") {
            this.stickyText(true, 'warning', 'Warning', "Please enter transfer quantity");
            return false;
        }
        let res: any = []
        if (this.state.TransferTypeID === 5) {
            let SaveUpdateTransferDetailsEntityObject = {
                TransferRequestID: this.props.match.params.id,
                CartonID: this.state.CartonID === null ? 0 : this.state.CartonID,
                ToCartonID: this.state.TOCartonID === null ? 0 : this.state.TOCartonID,
                LocationID: this.state.LocationID === null ? 0 : this.state.LocationID,
                materialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
                Quantity: this.state.Quantity === null ? 0 : Quantity,
                BatchNo: this.state.BatchNo === null ? '' : this.state.BatchNo.trim(),
                fromSLID: this.state.FromId === null ? 0 : this.state.FromId,
                toSL: this.state.ToId === null ? 0 : this.state.ToId,
                projectRefNo: this.state.ProjRefNo,
                tommid: 0,
                UserID: this.UserInfo.UserID
            };
            res = await this.InternalTransferRequestsObj.SaveUpdateTransferDetailsService(SaveUpdateTransferDetailsEntityObject);
        }
        if (this.state.TransferTypeID === 11 || this.state.TransferTypeID === 8 || this.state.TransferTypeID === 12) {
            let SaveUpdateTransferDetailsEntityObject = {
                TransferRequestID: this.props.match.params.id,
                CartonID: this.state.CartonID === null ? 0 : this.state.CartonID,
                ToCartonID: this.state.TOCartonID === null ? 0 : this.state.TOCartonID,
                LocationID: this.state.LocationID === null ? 0 : this.state.LocationID,
                materialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
                Quantity: this.state.Quantity === null ? 0 : Quantity,
                BatchNo: this.state.BatchNo || this.state.FromBatchGrade,
                TOBatchNo: this.state.ToBatchGrade === "Manual Entry" ? this.state.ManualToBatchGrade : this.state.BatchNo || this.state.ToBatchGrade,
                fromSLID: this.state.FromId === null ? 0 : this.state.SLocForBatchGradeID,
                toSL: this.state.ToSLocID === null ? 0 : this.state.ToSLocID,
                projectRefNo: this.state.ProjRefNo,
                tommid: this.state.ToMaterialMasterID === null ? 0 : this.state.ToMaterialMasterID,
                FromGrade: this.state.FromGrade === null || this.state.FromGrade === undefined ? "" : this.state.FromGrade,
                ToGrade: this.state.ToGrade === null || this.state.ToGrade === undefined ? "" : this.state.ToGrade,
                UserID: this.UserInfo.UserID
            };
            res = await this.InternalTransferRequestsObj.SaveUpdateTransferDetailsService(SaveUpdateTransferDetailsEntityObject);
        }
        if (this.state.TransferTypeID === 4) {
            let SaveUpdateTransferExpiryDateDetailsEntityObject = {
                TransferRequestID: this.props.match.params.id,
                projectRefNo: this.state.ProjRefNo === null || this.state.ProjRefNo === undefined ? "" : this.state.ProjRefNo,
                materialMasterID: this.state.MaterialMasterID === null ? 0 : this.state.MaterialMasterID,
                batchNo: this.state.BatchNo === null ? '' : this.state?.BatchNo.trim(),
                fromSLID: this.state.FromId === null ? 0 : this.state.FromId === null || this.state.FromId === undefined ? "" : this.state.FromId,
                ToLocation: this.state.TOLOCATION === null || this.state.TOLOCATION === undefined ? "" : this.state.TOLOCATION,
                FromLocation: this.state.Location === null || this.state.Location === undefined ? "" : this.state.Location,
                ToLocationID: this.state.TOLocationID === null || this.state.TOLocationID === undefined ? "" : this.state.TOLocationID,
                ToCartonNo: this.state.TOCartonCode === null || this.state.TOCartonCode === undefined ? "" : this.state.TOCartonCode,
                ToCartonID: this.state.TOCartonID === null || this.state.TOCartonID === undefined ? "" : this.state.TOCartonID,
                FromCartonID: this.state.CartonID === null || this.state.CartonID === undefined ? "" : this.state.CartonID,
                FromCartonNo: this.state.CartonCode === null || this.state.CartonCode === undefined ? "" : this.state.CartonCode,
                WarehouseID: this.state.WarehouseId,
                TenantID: this.state.TenantID,
                UserId: this.UserInfo.UserID,
                MCode: this.state.MCode,
                TransferQty: Number(this.state?.Quantity),
                AvailQty: this.state.AVAILQTY,
                FromSloc: "",
                EmpreqNumber: ""
            };
            res = await this.InternalTransferRequestsObj.SaveUpdateTransferExpiryDateDetailsService(SaveUpdateTransferExpiryDateDetailsEntityObject);
        }
        if (res.status === 200) {
            var getData = [];
            getData = typeof res.data.result !== "string" ? JSON.parse(res.data.result) : res.data.result;
            if (getData.includes('Success')) {
                this.stickyText(true, 'success', 'Success', getData.split(':')[1]);
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000)
            }
            if (getData == 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('InternalTransferRequest_StickyMsg.Transfer_Details_Saved_Successfully'));
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000)
            }
            else if (getData === 2) { 
                this.stickyText(true, 'warning', 'Warning', this.props.t('InternalTransferRequest_StickyMsg.Quantity_is_not_available_for_select_SKU'));
                return false;
            }
            else if (getData === -1) {
                this.stickyText(true, 'warning', 'Warning', "Quantity is not available for select part number");
                return false;
            }
            else if (getData === -3) {
                this.stickyText(true, 'warning', 'Warning', "Records should not be more than 1");
                return false;
            }
            else if (getData === -2) {
                this.stickyText(true, 'warning', 'Warning', "Duplicate record found");
                return false;
            }
            else if (getData.includes('Error')) {
                this.stickyText(true, 'error', 'Error', getData.split(':')[1]);
                return false;
            }
            else {
                this.stickyText(true, 'error', 'Error', getData[0].Error);
            }
            setTimeout(() => {
                this.setState({ MaterialMasterID: 0, MCode: '', LocationID: 0, Location: '', TOLocationID: 0, TOLOCATION: "", CartonID: 0, CartonCode: "", FromId: 0, FromSL: "", ToId: 0, TOSL: "", TOCartonID: 0, TOCartonCode: '', Quantity: 0, BatchNo: "", AVAILQTY: 0, ProjRefNo: '', BATCHNO: "", ToEXPDate: "", FromEXPDate: "", FromBatchGrade: '', ToBatchGrade: '', ToMCode: '', ToMaterialMasterID: 0, SLocForBatchGrade: '', SLocForBatchGradeID: 0 })
            }, 3000)
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Internal Transfer Request";
        InternalTransferRequestStoreCreation.ClearData();
        if (this.props.match.params.id !== "0") {
            let TransferHeaderDetailsEntityObject = {
                transferReqID: Number(this.props.match.params.id)
            }
            const getData: any = await InternalTransferRequestStoreCreation.getTransferHeaderDetailsStore(TransferHeaderDetailsEntityObject);
            const temp = JSON.parse(getData.userInfo)
            const temp1 = JSON.parse(getData.jsonToken)
            if (getData) {
                this.setState({ ...temp.Table[0], sticky_show: false, TransferType: temp1.Table[0].TransferType })
                let TransferDetailsByIdEntityObject = {
                    transferRequestID: Number(this.props.match.params.id)
                }
                await InternalTransferRequestStoreCreation.getTransferDetailsbyIdStore(TransferDetailsByIdEntityObject);
            }
            else {
                LoginStoreCreation.ErrorURL(true)
            }
        }
    }
    public handleChange = async (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Quantity") {
            if (e.target.value === "") {
                this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
            }
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
                return false
            }
            else if (this.state.AVAILQTY < Number(e.target.value)) {
                this.stickyText(true, 'warning', 'warning', this.props.t('InternalTransferRequest_StickyMsg.Transfer_Qunatity_should_be_lessthan_Avaliable_Quantity'));
                return false
            }
            else {
                const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
                if (re.test(e.target.value)) {
                    this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: e.target.value.slice(0, -1), sticky_show: false });
                }
            }
        }
        else if (e.target.name === "BatchNo") {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
        else if (e.target.name === "FromEXPDate") {
            this.setState({ FromEXPDate: "" })
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
            this.GetAvlQuantity(e.target.value)
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    TransferConfirmation = (id: number) => {
        var msg = `Are you sure you want to  ${id === 1 ? 'Approve' : 'Reject'}`;
        this.setState({
            ...this.state,
            sticky_show: false,
            AlertConfirmationShow: true,
            AlertMessage: msg,
            IsApproved: id
        });
    }
    handleApproveOrReject = async () => {
        let TransferApproveOrRejectObj = {
            transferReqID: Number(this.props.match.params.id),
            IsApproved: this.state.IsApproved,
            UserID: this.UserInfo.UserID
        }
        const res: any = await this.InternalTransferRequestsObj.TransferApproveOrRejectService(TransferApproveOrRejectObj);
        const getData: any = JSON.parse(res.data.result);
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', `${this.state.IsApproved === 1 ? 'Approved' : 'Rejected'} successfully`);
            setTimeout(() => {
                this.componentDidMount()
            }, 3000)
        }
        else {
            this.stickyText(true, 'error', 'Error', "Error while processing");
            return false;
        }
    }
    print = async (data: any, printerData: any) => {
        const selectedKeys = this.state.PrintRecordData;
        var RTR_ReportPrintLabels: any = []
        RTR_ReportPrintLabels.push({
            MfgDate: selectedKeys.MfgDate === null || selectedKeys.MfgDate === undefined ? "" : moment(selectedKeys.MfgDate).format('DD-MMM-YYYY'),
            ExpDate: selectedKeys['Exp.Dt.'] === null || selectedKeys['Exp.Dt.'] === undefined ? "" : DateFormatStoreCreation.DateStringFormatCurrentStock(selectedKeys['Exp.Dt.']),
            SerialNo: selectedKeys.Serial === null || selectedKeys.Serial === undefined ? "" : selectedKeys.Serial,
            BatchNo: (selectedKeys.ToBatchNo === null || selectedKeys.ToBatchNo === undefined ? "" : selectedKeys.ToBatchNo) || (selectedKeys.BatchNo === null || selectedKeys.BatchNo === undefined ? "" : selectedKeys.BatchNo),
            Grade: (selectedKeys.ToGrade === null || selectedKeys.ToGrade === undefined ? "" : selectedKeys.ToGrade) || (selectedKeys.FromGrade === null || selectedKeys.FromGrade === undefined ? "" : selectedKeys.FromGrade),
            ProjectRefNo: selectedKeys?.ProjectRefNo === null || selectedKeys?.ProjectRefNo === undefined ? "" : selectedKeys?.ProjectRefNo,
            MCode: (selectedKeys.TOMCode === null || selectedKeys.TOMCode === undefined ? "" : selectedKeys.TOMCode) || (selectedKeys.MCode === null || selectedKeys.MCode === undefined ? "" : selectedKeys.MCode),
            MRP: selectedKeys.MRP === null || selectedKeys.MRP === undefined ? "" : selectedKeys.MRP,
            KitCode: selectedKeys['Kit Code'] === null || selectedKeys['Kit Code'] === undefined ? "" : selectedKeys['Kit Code'],
            PrintQty: printerData?.P_PrintQty,
            LabelType: printerData.LTypeID,
            LineNo: "",
            Size: selectedKeys?.Size || ""
        })
        let PrintServiceEntityObject = {
            currentStock_report: RTR_ReportPrintLabels,
            currentstocksecondlabelprint: data,
            labelID: printerData?.LabelTypeID.toString(),
            ipaddress: printerData?.PrinterIP.toString(),
            printername: printerData?.PrinterName,
            printertype: printerData?.PTypeID,
            port: printerData?.PrintersPort,
            WarehouseID: this.state.WarehouseID
        }
        const res: any = await this.CurrentStockReportServiceobj.PrintService(PrintServiceEntityObject);
        if (res.data.isError || res.data.result === '') {
            this.stickyText(true, 'error', 'Error', `${this.props.t('RTReport_StickyMsg.Error_while_Printing')}`);
            return false;
        }
        if (printerData?.PTypeID !== 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('RTReport_StickyMsg.Successfully_Printed')}`);
            setTimeout(() => {
                this.setState({ ...this.state, PrintConfirm: false, sticky_show: false });
            }, 3000)
        }
        else {
            var PrintCMD = res.data.result;
            window.printLables(PrintCMD);
            this.stickyText(true, 'success', 'Success', `${this.props.t('RTReport_StickyMsg.Successfully_Printed')}`);
            setTimeout(() => {
                this.setState({ ...this.state, PrintConfirm: false, sticky_show: false });
            }, 3000)
        }
    };

    public render() {
        const TransferHeaderDetailsListData = this.state;
        const { TransferDeatilsById } = InternalTransferRequestStoreCreation;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Row >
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
                                    this.state.AlertConfirmationShow ?
                                        <AlertConfirmationComponent
                                            display={this.state.AlertConfirmationShow}
                                            DeleteMessageTitle={this.state.AlertMessageTitle}
                                            DeleteMessage={this.state.AlertMessage}
                                            sendData={this.handleApproveOrReject}
                                        />
                                        :
                                        <></>
                                }
                            </>
                            <Col span={21}><h1>{this.state.FulfillStatus}</h1></Col>
                            <Col className="gutter-row button-alignment" span={3}>
                                <NavLink className="nav-link" exact to='./../FastMovingLocsTransfer'>
                                    <Button><RollbackOutlined />{this.props.t('InternalTransferRequest.Back_To_List')}</Button>
                                </NavLink>
                            </Col>
                        </Row>
                        <Collapse defaultActiveKey={[1, 2]} >
                            <Panel header={this.props.t('InternalTransferRequest.Transfer_Header')} key="1">
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="text" required
                                                autoComplete='off'
                                                name="PONumber"
                                                value={TransferHeaderDetailsListData.TransferRequestNumber === "" ? "New" : TransferHeaderDetailsListData.TransferRequestNumber}
                                                onChange={this.handleChange}
                                                disabled
                                            />
                                            <label>{this.props.t('InternalTransferRequest.Ref_Number')}</label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.WHDropdownData}
                                                onValueSelect={this.onSelectWarehouse}
                                                defaultValue={TransferHeaderDetailsListData.WHCode}
                                                AutocompleteOnChange={this.WarehouseAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.WHCode}
                                                label={this.props.t('InternalTransferRequest.Warehouse')}
                                                disabled={this.props.match.params.id === "0" ? false : true}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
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
                                                label={this.props.t('InternalTransferRequest.Tenant')}
                                                disabled={this.props.match.params.id === "0" ? false : true}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.TTypeDropdownData}
                                                onValueSelect={this.onSelectTransferType}
                                                defaultValue={this.state.TransferType}
                                                AutocompleteOnChange={this.TransferTypeAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.TransferType}
                                                label={this.props.t('InternalTransferRequest.Transfer_Type')}
                                                disabled={this.props.match.params.id === "0" ? false : true}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex ">
                                            <input type="text" required
                                                autoComplete='off'
                                                name="Remarks"
                                                maxLength={200}
                                                value={TransferHeaderDetailsListData.Remarks}
                                                onChange={this.handleChange}
                                                disabled={this.props.match.params.id === "0" ? false : true}
                                            />
                                            <label>{this.props.t('InternalTransferRequest.Remarks')}</label>
                                        </div>
                                    </Col>
                                    <Col span={12}>
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={6}>
                                        {
                                            (this.props.match.params.id === "0") ?
                                                <Button onClick={() => this.SaveUpdateTransferHeader()}>{this.props.t('InternalTransferRequest.Save')} <SaveOutlined /></Button>
                                                : null
                                        }
                                    </Col>
                                </Row>
                            </Panel>
                            {this.props.match.params.id !== "0" && this.state.TransferTypeID !== 13 ?
                                <Panel header={this.props.t('InternalTransferRequest.Transfer_Details')} key="2">
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.MaterialDropdownData}
                                                    onValueSelect={this.onSelectMaterial}
                                                    defaultValue={this.state.MCode}
                                                    AutocompleteOnChange={this.MaterialAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.MCode}
                                                    label={this.props.t('InternalTransferRequest.SKU')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        {this.state.TransferTypeID === 8 ?
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.ToMaterialDropdownData}
                                                        onValueSelect={this.onSelectToMaterial}
                                                        defaultValue={this.state.ToMCode}
                                                        AutocompleteOnChange={this.ToMaterialAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.ToMCode}
                                                        label={this.props.t('InternalTransferRequest.To_SKU')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            : <></>
                                        }
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.LocationDropdownData}
                                                    onValueSelect={this.onSelectLocations}
                                                    defaultValue={this.state.Location}
                                                    AutocompleteOnChange={this.LocationsAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.Location}
                                                    label={this.props.t('InternalTransferRequest.From_Location')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        {this.state.TransferTypeID === 4 || this.state.TransferTypeID === 8 ?
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.ToLocationDropdownData}
                                                        onValueSelect={this.onSelectTOLocations}
                                                        defaultValue={this.state.TOLOCATION}
                                                        AutocompleteOnChange={this.TOLocationsAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.TOLOCATION}
                                                        label={this.props.t('InternalTransferRequest.To_Location')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            :
                                            <></>
                                        }
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.PalletDropdownData}
                                                    onValueSelect={this.onSelectPalletData}
                                                    defaultValue={this.state.CartonCode}
                                                    AutocompleteOnChange={this.PalletDataAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.CartonCode}
                                                    label='From Pallet'
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                {/* {this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12 ?  */}
                                                <span className="required-label"></span> 
                                                {/* : <></>} */}
                                            </div>
                                        </Col>
                                        {this.state.TransferTypeID === 4 || this.state.TransferTypeID === 8 || this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12 ?
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.ToPalletDropdownData}
                                                        onValueSelect={this.onSelectTOPalletData}
                                                        defaultValue={this.state.TOCartonCode}
                                                        AutocompleteOnChange={this.TOPalletDataAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.TOCartonCode}
                                                        label="To Pallet"
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    {/* {this.state.TransferTypeID === 8 || this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12 ?  */}
                                                    <span className="required-label"></span>
                                                    {/* : <></>} */}
                                                </div>
                                            </Col>
                                            :
                                            <></>
                                        }
                                        {this.state.TransferTypeID === 8 || this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12 ?
                                            <>
                                                <Col className="gutter-row " span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.FromBatchGradeDropdownData}
                                                            onValueSelect={this.onSelectFromBatchGrade}
                                                            defaultValue={this.state.FromBatchGrade}
                                                            AutocompleteOnChange={this.FromBatchGradeAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            key={this.state.FromBatchGrade}
                                                            label={this.props.t('InternalTransferRequest.Batch_No')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        <span className="required-label"></span>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex ">
                                                        <input type="text" required
                                                            autoComplete='off'
                                                            name="FromGrade"
                                                            maxLength={200}
                                                            value={TransferHeaderDetailsListData.FromGrade || ""}
                                                            onChange={this.handleChange}
                                                            disabled
                                                        />
                                                        <label>{this.props.t('InternalTransferRequest.FromGrade')}</label>
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row " span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.ToBatchGradeDropdownData}
                                                            onValueSelect={this.onSelectToBatchGrade}
                                                            defaultValue={this.state.ToBatchGrade}
                                                            AutocompleteOnChange={this.ToBatchGradeAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            key={this.state.ToBatchGrade}
                                                            label={this.props.t('InternalTransferRequest.To_Batch_No')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        <span className="required-label"></span>
                                                    </div>
                                                </Col>
                                                {
                                                    this.state.ToBatchGrade === "Manual Entry" ?
                                                        <Col className="gutter-row" span={6}>
                                                            <div className="divFlex ">
                                                                <input type="text" required
                                                                    autoComplete='off'
                                                                    name="ManualToBatchGrade"
                                                                    maxLength={200}
                                                                    value={TransferHeaderDetailsListData.ManualToBatchGrade}
                                                                    onChange={this.handleChange}
                                                                />
                                                                <label>{this.props.t('InternalTransferRequest.Batch_No')}</label>
                                                            </div>
                                                        </Col> : <></>
                                                }
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex ">
                                                        {/* <input type="text" required
                                                            autoComplete='off'
                                                            name="ToGrade"
                                                            maxLength={200}
                                                            value={TransferHeaderDetailsListData.ToGrade || ""}
                                                            onChange={this.handleChange}
                                                            disabled = {this.state.ToBatchGrade === "Manual Entry" ? false : true}
                                                        /> */}
                                                        <Autocomplete
                                                            options={this.state.ToGradeDropdownData}
                                                            onValueSelect={this.onSelectToGrade}
                                                            defaultValue={this.state.ToGrade}
                                                            AutocompleteOnChange={this.ToGradeAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            key={this.state.ToGrade}
                                                            label={this.props.t('InternalTransferRequest.ToGrade')}
                                                            disabled={this.state.ToBatchGrade === "Manual Entry" ? false : true}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        <span className="required-label"></span>
                                                    </div>
                                                </Col>
                                            </>
                                            // : this.state.TransferTypeID === 8 ?
                                            //     <>
                                            //         <Col className="gutter-row " span={6}>
                                            //             <div className="divFlex">
                                            //                 <Autocomplete
                                            //                     options={this.state.FromBatchGradeDropdownData}
                                            //                     onValueSelect={this.onSelectFromBatchGrade}
                                            //                     defaultValue={this.state.FromBatchGrade}
                                            //                     AutocompleteOnChange={this.FromBatchGradeAutoComplete}
                                            //                     aPICallRequired={true}
                                            //                     PrefixMinLenght={0}
                                            //                     key={this.state.FromBatchGrade}
                                            //                     label={this.props.t('InternalTransferRequest.Batch_No')}
                                            //                 />
                                            //                 <SearchOutlined className="Icon_Align" />
                                            //                 <span className="required-label"></span>
                                            //             </div>
                                            //         </Col>
                                            //         <Col className="gutter-row" span={6}>
                                            //             <div className="divFlex ">
                                            //                 <input type="text" required
                                            //                     autoComplete='off'
                                            //                     name="FromGrade"
                                            //                     maxLength={200}
                                            //                     value={TransferHeaderDetailsListData.FromGrade || ""}
                                            //                     onChange={this.handleChange}
                                            //                     disabled
                                            //                 />
                                            //                 <label>{this.props.t('InternalTransferRequest.FromGrade')}</label>
                                            //             </div>
                                            //         </Col>
                                            //     </>
                                                :
                                                <Col className="gutter-row " span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.BatchNoDropdownData}
                                                            onValueSelect={this.onSelectBatchNo}
                                                            defaultValue={this.state.BatchNo}
                                                            AutocompleteOnChange={this.BatchNoAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            key={this.state.BatchNo}
                                                            label={this.props.t('InternalTransferRequest.Batch_No')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        {this.state.TransferTypeID === 4 ? <span className="required-label"></span> : <></>}
                                                    </div>
                                                </Col>
                                        }
                                        {this.state.TransferTypeID === 8 || this.state.TransferTypeID === 11 || this.state.TransferTypeID === 12 ?
                                            <Col className="gutter-row " span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.SLocForBatchGradeDropdownData}
                                                        onValueSelect={this.onSelectSLocForBatchGrade}
                                                        defaultValue={this.state.SLocForBatchGrade}
                                                        AutocompleteOnChange={this.SLocForBatchGradeAutoComplete}
                                                        aPICallRequired={true}
                                                        PrefixMinLenght={0}
                                                        key={this.state.SLocForBatchGrade}
                                                        label={this.props.t('InternalTransferRequest.From_SLoc')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col>
                                            : <></>
                                        }
                                       {
                                        this.state.TransferTypeID === 11 ?
                                         <Col className="gutter-row " span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.ToSLocDropdownData}
                                                        onValueSelect={this.onSelectToSLocData}
                                                        defaultValue={this.state.ToSLocForBatchGrade}
                                                        AutocompleteOnChange={this.ToSLocAutoCompleteDropDown}
                                                        aPICallRequired={true}  
                                                        PrefixMinLenght={0}
                                                        key={this.state.ToSLocForBatchGrade}
                                                        label={this.props.t('InternalTransferRequest.To_SLoc')}
                                                    />
                                                    <SearchOutlined className="Icon_Align" />
                                                    <span className="required-label"></span>
                                                </div>
                                            </Col> : <></>
                                       }
                                        <Col className="gutter-row " span={6}>
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.ProjRefNoDropdownData}
                                                    onValueSelect={this.onSelectProjectRef}
                                                    defaultValue={this.state.ProjRefNo}
                                                    AutocompleteOnChange={this.ProjectRefAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.ProjRefNo}
                                                    label={this.props.t('InternalTransferRequest.Proj_Ref_No')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                            </div>
                                        </Col>
                                        {this.state.TransferTypeID === 5 ?
                                            <>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.FBinDropdownData}
                                                            onValueSelect={this.onSelectFromSL}
                                                            defaultValue={this.state.FromSL}
                                                            AutocompleteOnChange={this.FromSLAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            // disabled={this.state.TransferTypeID === 4 ? true : false}
                                                            key={this.state.FromSL}
                                                            label={this.props.t('InternalTransferRequest.From_SL')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        {
                                                            <span className="required-label"></span>
                                                        }
                                                    </div>
                                                </Col>
                                                <Col className="gutter-row" span={6}>
                                                    <div className="divFlex">
                                                        <Autocomplete
                                                            options={this.state.ToBinDropdownData}
                                                            onValueSelect={this.onSelectToSL}
                                                            defaultValue={this.state.TOSL}
                                                            AutocompleteOnChange={this.ToSLAutoComplete}
                                                            aPICallRequired={true}
                                                            PrefixMinLenght={0}
                                                            // disabled={this.state.TransferTypeID === 4 ? true : false}
                                                            key={this.state.TOSL}
                                                            label={this.props.t('InternalTransferRequest.To_SL')}
                                                        />
                                                        <SearchOutlined className="Icon_Align" />
                                                        {
                                                            <span className="required-label"></span>
                                                        }
                                                    </div>
                                                </Col>
                                            </>
                                            : <></>
                                        }
                                        <Col className="gutter-row" span={6}>
                                            <div className="divFlex">
                                                <input type="text" required autoComplete='off'
                                                    name="Quantity"
                                                    value={this.state.AVAILQTY}
                                                    onChange={this.handleChange}
                                                    disabled={true}
                                                />
                                                <span className="required-label"></span>
                                                <label>Available Quantity</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6}>
                                            {this.state.TransferTypeID === 9 ? <></> :
                                                <div className="divFlex ">
                                                    <input type="text" required autoComplete='off'
                                                        name="Quantity"
                                                        value={this.state.Quantity === 0 ? '' : this.state.Quantity}
                                                        onChange={this.handleChange}
                                                    />
                                                    <label>{this.props.t('InternalTransferRequest.Transfer_Quantity')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                            }
                                        </Col>
                                        <Col className="gutter-row button-alignment" span={24}>
                                            {
                                                (this.state.FulfillStatusID === 3) ?
                                                    null
                                                    : <Button onClick={() => this.SaveUpdateTransferDetails()}>{this.props.t('InternalTransferRequest.Save_Details')}<SaveOutlined /></Button>
                                            }
                                        </Col>
                                    </Row>
                                    {
                                        TransferDeatilsById.length !== 0 ?
                                            <><Col span={24} className='Table_Scroll'>
                                                <Table
                                                    rowKey="TransferRequestDetailsID"
                                                    columns={this.TransferRequestDetailsColumns}
                                                    className="table-striped-rows"
                                                    dataSource={TransferDeatilsById}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: TransferDeatilsById !== undefined ? TransferDeatilsById.length <= 25 ? true : false : true
                                                    }}
                                                />
                                                </Col>
                                                {this.UserInfo.IsApprovalUser === "1" && (this.state.FulfillStatusID === 3 || this.state.FulfillStatusID === 5) ?
                                                    <Col span={24} className='gutter-row button-alignment'>
                                                        <Button onClick={() => this.TransferConfirmation(1)}>Approve <CheckCircleOutlined className='greenText' /></Button>
                                                        <Button onClick={() => this.TransferConfirmation(0)}>Reject <CloseCircleOutlined className='RedText' /></Button>
                                                    </Col>
                                                    : <></>
                                                }
                                            </>
                                            : null
                                    }
                                </Panel>
                                : null
                            }
                        </Collapse>
                    </div>
                </Content>
                <Modal
                    title='Print Label Details'
                    className="HideFooterModal"
                    visible={this.state.PrintConfirm}
                    onCancel={this.closePrintPopup}
                    width={900}
                    footer={[]}
                >
                    <PrintLabelCommonComponent handleError={this.handlingError} onPrint={this.print} IsPrintQtyRequired={1} />
                </Modal>
            </div>
        )
    }
}
export default withTranslation()(InternalTransferRequest)