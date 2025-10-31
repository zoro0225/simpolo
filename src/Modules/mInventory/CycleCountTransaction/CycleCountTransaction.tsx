import { Row, Col, Layout, Table, Checkbox, Modal, Button, Tooltip, Card } from 'antd'
import { EyeOutlined, EditOutlined, ClearOutlined, CloseOutlined, SaveOutlined, CalendarOutlined } from '@ant-design/icons';
import { CycleCountTransactionStoreCreation } from './CycleCountTransactionStore.store';
import React from 'react';
import { ICycleCountTransaction, IKeyValueData } from './CycleCountTransactionUtils';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';
import outbound from './../../../Assets/Images/release.svg';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import { CycleCountTransactionService } from './CycleCountTransactionService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import AlertConfirmationComponent from "../../../common/ConfirmationAlert/ConfirmationAlert";
const { Content } = Layout;


@observer
class CycleCountTransaction extends React.Component<any, ICycleCountTransaction> {
    columns: any = [];
    popCapture: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    CycleCountTransactionServiceobj: CycleCountTransactionService;
    CycleCountTransactionListEntityObject: any = [];
    CycleCountTransactionListByStatusEntityObject: any = [];
    CompleteCycleCountTranscationEntityObject: any = [];
    CaptureCycleCountTranscationEntityObject: any = [];
    UpdateCycleCountTransactionEntityObject: any = [];
    UserInfo: UserInfoEntity;
    handleOkDock: () => void;
    handleCancelDock: any;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.CycleCountTransactionServiceobj = new CycleCountTransactionService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantID: 2,
            visible: false,
            visibleCapture: false,
            AM_MST_Account_ID: 1,
            AccountCycleCountName: '',
            CCM_CNF_AccountCycleCount_ID: 0,
            CCM_MST_CycleCount_ID: 0,
            CCM_MST_Freequency_ID: 0,
            CCM_TRN_CycleCount_ID: 0,
            CompletionDate: '',
            CompletionRemarks: '',
            CycleCountDuration: 0,
            CycleCountName: '',
            CycleTimeInDays: 0,
            InitiatedDate: '',
            InitiationRemarks: '',
            IsActive: false,
            IsBlindCycleCount: false,
            PlannedEndDate: '',
            PlannedStartDate: '',
            SeqNo: 0,
            StatusName: '',
            ValidFrom: '',
            ValidThru: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            date: new Date(),
            Table: [],
            AddCC_Capture: false,
            LocationDropdownData: [],
            ContainerDropdownData: [],
            SKUDropdownData: [],
            SLOCDropdownData:[],
            Location: "",
            LocationID: 0,
            Container: "",
            ContainerID: 0,
            SKU: "",
            SKUID: 0,
            BatchNo: "",
            SerialNo: "",
            MDesc: "",
            SLOC: "",
            SLOCID:0,
            MfgDate: "",
            ExpDate: "",
            ProjRefNo: "",
            MRP: "",
            Quantity: "",
            AlertMessageTitle:"",
            AlertMessage: "",
            AlertConfirmationShow: false,
            WarehouseID: 0,
            ZoneId:0
        }
        this.columns = [
            { title: `${this.props.t('CycleCountTransaction.S_No')}`, dataIndex: 'SNO', render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('CycleCountTransaction.Cycle_Count_Name')}`, dataIndex: 'AccountCycleCountName' },
            { title: `${this.props.t('CycleCountTransaction.Sequence_No')}`, dataIndex: 'SeqNo' },
            {
                title: `${this.props.t('CycleCountTransaction.Planned_Start_Date')}`, dataIndex: 'PlannedStartDate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            {
                title: `${this.props.t('CycleCountTransaction.Planned_End_Date')}`, dataIndex: 'PlannedEndDate',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { title: `${this.props.t('CycleCountTransaction.initiated_Time_Stamp')}`, dataIndex: 'InitiatedDate' },
            { title: `${this.props.t('CycleCountTransaction.Completed_Time_Stamp')}`, dataIndex: 'CompletionDate' },
            { title: `${this.props.t('CycleCountTransaction.Status')}`, dataIndex: 'StatusName' },
            {
                title: `${this.props.t('CycleCountTransaction.Action')}`,
                dataIndex: 'RevertStatus',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <>
                        <span className='displayFlex'>
                            {
                                record.flag === 1 ?
                                    <>
                                        <Button onClick={() => this.CCCapture_InitiateToInProcess(record)}>{this.props.t('CycleCountTransaction.Initiate')}</Button>
                                    </>
                                    : <></>
                            }
                            {
                                record.flag1 === 1 ?
                                    <>
                                        <EditOutlined onClick={(event) => this.showModal(record)} />
                                    </>
                                    : <></>
                            }
                            {
                                record.flag2 === 1 ?
                                    <>
                                        <Button onClick={() => this.ShowCompleteCycleCountTranscation(record)}>{this.props.t('CycleCountTransaction.Complete')}</Button> &nbsp;&nbsp; &nbsp;&nbsp;
                                        <Button onClick={(event) => this.showModalCapture(record)}>{record.btnStatus}</Button> &nbsp;&nbsp;
                                        <Tooltip placement="top" title={this.props.t('CycleCountTransaction.CC_Blocked_Locations')}>
                                            <span className="Icons" >
                                                <Link to={`${`./CCBlockedLocations`}/${record.CCM_TRN_CycleCount_ID}/${record.AM_MST_Account_ID}/${record.CCM_CNF_AccountCycleCount_ID}`}>
                                                    <img src={outbound} alt="outbound" />
                                                </Link>
                                            </span>&nbsp;
                                        </Tooltip>
                                        <Tooltip placement="top" title={this.props.t('CycleCountTransaction.Stock_Adjustment')}>
                                            <Link to={`${`./StockAdjustment`}/${record.CCM_TRN_CycleCount_ID}`}>
                                                < EyeOutlined />
                                            </Link>
                                        </Tooltip>
                                    </>
                                    : <></>
                            }
                            {
                                record.flag3 === 1 ?
                                    <>
                                        <Tooltip placement="top" title={this.props.t('CycleCountTransaction.Stock_Adjustment')}>
                                            <Link to={`${`./StockAdjustment`}/${record.CCM_TRN_CycleCount_ID}`}>
                                                < EyeOutlined />
                                            </Link>
                                        </Tooltip>
                                    </>
                                    : <></>
                            }
                        </span>
                    </>
            },
        ];
        this.popCapture = [
            { title: `${this.props.t('CycleCountTransaction.S_No')}`, dataIndex: 'SNO', render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('CycleCountTransaction.Location')}`, dataIndex: 'Location', },
            { title: `${this.props.t('CycleCountTransaction.Carton_pallet')}`, dataIndex: 'Pallet', },
            { title: `${this.props.t('CycleCountTransaction.SKU')}`, dataIndex: 'Material_Name' },
            { title: `${this.props.t('CycleCountTransaction.SKU_Description')}`, dataIndex: 'MDescription' },
            { title: `${this.props.t('CycleCountTransaction.SLoc')}`, dataIndex: 'Code' },
            { title: `${this.props.t('CycleCountTransaction.Batch_No')}`, dataIndex: 'BatchNo', },
            { title: `${this.props.t('StockAdjustment.Grade')}`, dataIndex: 'Grade' },
            { title: `${this.props.t('CycleCountTransaction.Serial_No')}`, dataIndex: 'SerialNo' },
            { title: `${this.props.t('CycleCountTransaction.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('CycleCountTransaction.Exp_Date')}`, dataIndex: 'ExpDate', },
            { title: `${this.props.t('CycleCountTransaction.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('CycleCountTransaction.MRP')}`, dataIndex: 'MRP', align: 'right' },
            { title: `${this.props.t('CycleCountTransaction.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
        ];
        this.handleOkDock = () => {
            this.setState({ visible: false, sticky_show: false });
            this.setState({ visibleCapture: false, sticky_show: false });
        };
        this.handleCancelDock = () => {
            this.setState({
                visible: false, InitiationRemarks: "", CompletionRemarks: "", sticky_show: false },
                () => { this.forceUpdate() })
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }
    showModal = (record: any) => {

        if (record) {
            this.setState({ ...record, visible: true, sticky_show: false })
        }
    }
    showModalCapture(record: any) {
        if (record) {
            this.setState({
                ...record,
                visibleCapture: true,
                sticky_show: false
            })
        }
        this.CaptureCycleCountTranscation(record)
    }
    handleCancelCC_Capture = () => {
        this.setState({
            visibleCapture: false, sticky_show: false, AddCC_Capture: false,
            Location: '', LocationID: 0,
            Container: '', ContainerID: 0,
            SLOC: '', SLOCID: 0,
            SKU: '', SKUID: 0,
            BatchNo: '',
            ProjRefNo: '',
            SerialNo: '',
            MfgDate: '',
            ExpDate: '',
            Quantity: '',
            MDesc: '',
            MRP:''
        });
    }
    async CaptureCycleCountTranscation(record: any) {

        this.CaptureCycleCountTranscationEntityObject = {
            "cid": record.CCM_TRN_CycleCount_ID,
            "accountID": record.AM_MST_Account_ID,
            "ccM_CNF_AccountCycleCount_ID": record.CCM_CNF_AccountCycleCount_ID,
        }
        CycleCountTransactionStoreCreation.CCCapture_CaptureStore(this.CaptureCycleCountTranscationEntityObject)

    }
    ShowAll = async (event: any) => {
        this.setState({ sticky_show: false })
        if (event.target.checked) {
            this.CycleCountTransactionListEntityObject = {
                "AccountID": this.UserInfo.AccountID,
                "UserID": this.UserInfo.UserID
            }
            const res: any = await CycleCountTransactionStoreCreation.GetCycleCountTransactionListStore(this.CycleCountTransactionListEntityObject)
            if (res.length) {
                this.setState({ Table: res })
            }
        }
        else {
            this.componentDidMount();
        }
    }
    ChangeIsActive = (event: any) => {
        this.setState({ IsActive: event.target.checked, sticky_show: false })
    }
    ShowCompleteCycleCountTranscation = (record:any) => {
        this.setState({
            sticky_show: false,
            CCM_TRN_CycleCount_ID: record.CCM_TRN_CycleCount_ID,
            AlertConfirmationShow: true,
            AlertMessage: "Are you sure you want to complete this cycle count?"
        })
    }
    CompleteCycleCountTranscation = async (alertconfirmation: boolean) => {
        this.setState({ AlertConfirmationShow: false, sticky_show: false })
        if (alertconfirmation) {
            this.CompleteCycleCountTranscationEntityObject = {
                "CCM_TRN_CycleCount_ID": this.state.CCM_TRN_CycleCount_ID,
                "OperationFlag": 0,
                "userLoggedId": this.UserInfo.UserID,
            }
            const res: any = await CycleCountTransactionStoreCreation.CCCapture_CompleteService(this.CompleteCycleCountTranscationEntityObject)
            if (res.status === 200) {
                this.stickyText(true, 'success', 'Success', this.props.t('CycleCountTransaction_StickyMsg.All_locations_are_completed_and_Released_Successfully'));
                this.componentDidMount();
            }
        }
    }

    async CCCapture_InitiateToInProcess(record: any) {
        this.CaptureCycleCountTranscationEntityObject = {
            "ccM_TRN_CycleCount_ID": record.CCM_TRN_CycleCount_ID.toString(),
            "ccM_CNF_AccountCycleCount_ID": record.CCM_CNF_AccountCycleCount_ID.toString(),
            "loggedInUserID": this.UserInfo.UserID,
        }
        const res: any = await this.CycleCountTransactionServiceobj.CCCapture_InitiateToInProcessService(this.CaptureCycleCountTranscationEntityObject)
        if (res.status === 200) {
            this.stickyText(true, 'success', 'Success', this.props.t('CycleCountTransaction_StickyMsg.Initiated_Successfully'));
            this.componentDidMount();
        }
        else {
            this.stickyText(true, 'error', 'Error', "Error while Processing");
        }
    }

    UpdateCycleCountTransaction = async () => {
        if (this.state.PlannedStartDate === '' || this.state.PlannedStartDate === null || this.state.PlannedStartDate === undefined) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountTransaction_StickyMsg.Please_enter_Planned_Start_Date'));
            return false;
        }
        this.UpdateCycleCountTransactionEntityObject = {
            "xml": {
                "aM_MST_Account_ID": this.UserInfo.AccountID,
                "warehouseID": this.state.WarehouseID,
                "zoneId": this.state.ZoneId,
                "tenantId": this.state.TenantID,
                "ccM_MST_CycleCount_ID": this.state.CCM_MST_CycleCount_ID,
                "accountCycleCountName":this.state.AccountCycleCountName,
                "ccM_MST_Freequency_ID": this.state.CCM_MST_Freequency_ID,
                "cycleCountDuration": this.state.CycleCountDuration.toString(),
                "isDeleted": 0,
                "InitiationRemarks": this.state.InitiationRemarks,
                "CompletionRemarks":this.state.CompletionRemarks,
                "isBlindCycleCount": this.state.IsBlindCycleCount === true ? "1" : "0",
                "isActive": this.state.IsActive === true ? "1" : "0",
                "ccM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
                "createdBy": this.UserInfo.UserID,
                "updatedBy": this.UserInfo.UserID,
                "createdOn": 0,
                "updatedOn": 0,
                "newCCM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
                "validFrom": this.state.PlannedStartDate,
                "validThru": this.state.PlannedEndDate
            },
            "languageType": "en",
            "updatedBy": this.UserInfo.UserID,
            "ccM_CNF_AccountCycleCount_ID": this.state.CCM_CNF_AccountCycleCount_ID,
            "tenantId": this.state.TenantID                  
        }
        const res: any = await this.CycleCountTransactionServiceobj.UpdateCycleCountTransactionService(this.UpdateCycleCountTransactionEntityObject)
        if (res.status === 200) {
            var getData: any = [];
            if (res.data?.result === "-5") {
                this.stickyText(true, 'warning', 'Warning', "Cyclecount name already exists and is not the record being updated");
                setTimeout(() => { this.handleCancelDock(); }, 3000)
            }
            else {
                getData = JSON.parse(res.data?.result)?.Table;
                var ID = Number(getData[0]?.CycleState);
                if (ID === 4) {
                    this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Header_Details_Updated_Successfully'));
                    setTimeout(() => { this.handleCancelDock(); }, 3000)
                }
                else if (ID === 2) {
                    this.stickyText(true, 'warning', 'Warning', "User can update only valid to,  as cc is already completed");
                    this.componentDidMount();
                }
                else if (ID === 1) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Intiated'));
                    this.componentDidMount();
                }
                else if (ID === 3) {
                    this.stickyText(true, 'warning', 'Warning', "Cannot update this cycle count, as there is no sequence.");
                    this.componentDidMount();
                }
                else {
                    this.stickyText(true, 'error', 'Error', 'Error while updating');
                }
            }
        }
        setTimeout(() => { this.componentDidMount(); }, 3000);
    }
    clearpop = () => {
        this.setState({
            InitiationRemarks: "",
            CompletionRemarks: '',
        })
    }
    LocationAutoComplete = async(prefix: any) => {
        if (prefix === '') {
            this.setState({ LocationID: 0, Location: '' })
        }
        let GetCC_ShopFloor_LocationsEntityObject: any = {
            // prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_ShopFloor_LocationsService(GetCC_ShopFloor_LocationsEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
            }
        }
        this.setState({ LocationDropdownData: tempData })
    }
    onSelectLocation = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value })
    }
    ContainerAutoComplete = async (prefix: any) => {
        if (prefix === '') {
            this.setState({ ContainerID: 0, Container: '' })
        }
        let SGetCC_Capture_ContainersEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_Capture_ContainersService(SGetCC_Capture_ContainersEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
            }
        }
        this.setState({ ContainerDropdownData: tempData })
    }
    onSelectContainer = (data: IKeyValueData[]) => {
        this.setState({ ContainerID: data[0].key, Container: data[0].value })
    }
    SKUAutoComplete = async (prefix: any) => {
        if (prefix === '') {
            this.setState({ SKUID: 0, SKU: '' })
        }
        let GetCC_Capture_MaterialsEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetCC_Capture_MaterialsService(GetCC_Capture_MaterialsEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ SKUID: data[0].key, SKU: data[0].value })
    }
    SLOCAutoComplete = async (prefix: any) => {
        if (prefix === '') {
            this.setState({ SLOCID: 0, SLOC: '' })
        }
        let GetCC_Capture_MaterialsEntityObject: any = {
            prefix: prefix
        }
        const res: any = await this.DropdownServiceobj.GetStorageLocationsDropdownService(GetCC_Capture_MaterialsEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].Id, value: getData[i].Code })
            }
        }
        this.setState({ SLOCDropdownData: tempData })
    }
    onSelectSLOC = (data: IKeyValueData[]) => {
        this.setState({ SLOCID: data[0].key, SLOC: data[0].value })
    }
    SaveCC_CaptureDetails = async () => {
        if (this.state.LocationID === null || this.state.LocationID === undefined || this.state.LocationID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select location');
            return false;
        }
        if (this.state.ContainerID === null || this.state.ContainerID === undefined || this.state.ContainerID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select container');
            return false;
        }
        if (this.state.SKUID === null || this.state.SKUID === undefined || this.state.SKUID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select sku');
            return false;
        }
        if (this.state.SLOCID === null || this.state.SLOCID === undefined || this.state.SLOCID === 0) {
            this.stickyText(true, 'warning', 'Warning', 'Please select sloc');
            return false;
        }
        if (this.state.BatchNo === null || this.state.BatchNo === undefined || this.state.BatchNo === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please enter batch number');
            return false;
        }
        if (this.state.MfgDate === null || this.state.MfgDate === undefined || this.state.MfgDate === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please select label date');
            return false;
        }
        if (this.state.ExpDate === null || this.state.ExpDate === undefined || this.state.ExpDate === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please select exp. date');
            return false;
        }
        if (this.state.ProjRefNo === null || this.state.ProjRefNo === undefined || this.state.ProjRefNo === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please select serial proj. ref. no.');
            return false;
        }
        if (this.state.Quantity === null || this.state.Quantity === undefined || this.state.Quantity === "") {
            this.stickyText(true, 'warning', 'Warning', 'Please enter quantity');
            return false;
        }
        this.CycleCountTransactionListByStatusEntityObject = {
            "result": "",
            "location": this.state.Location,
            "userID": this.UserInfo.UserID,
            "expDate": this.state.ExpDate,
            "mfgDate": this.state.MfgDate,
            "serialNo": this.state.SerialNo,
            "batchNo": this.state.BatchNo,
            "mrp": this.state.MRP === "" || this.state.MRP === null ? "" : this.state.MRP,
            "projectRefNo": this.state.ProjRefNo,
            "ccName": this.state.AccountCycleCountName,
            "sku": this.state.SKU,
            "ccQty": this.state.Quantity,
            "count": "",
            "container": this.state.Container,
            "tenantID": this.state.TenantID,
            "warehouseID": this.state.WarehouseID,
            "storageLocation": this.state.SLOC,
            "CCM_TRN_CycleCount_ID": this.state.CCM_TRN_CycleCount_ID,
            "AccountID":this.UserInfo.AccountID
        }
        const res: any = await CycleCountTransactionStoreCreation.UpdateCycleCountDetailsStore(this.CycleCountTransactionListByStatusEntityObject)
        if (res === 1) {
            this.stickyText(true, 'success', 'Success', "Saved successfully");
            setTimeout(() => {
                this.handleCancelCC_Capture();
            }, 2000);
        }
        else if (res === 0) {
            this.stickyText(true, 'error', 'Error', 'Error while inserting');
        }
        else{
            this.stickyText(true, 'error', 'Error', 'Error while processing');
        }
    }
    componentDidMount = async () => {
        document.title = "FalconWMS - Cycle Count Transaction";
        this.CycleCountTransactionListByStatusEntityObject = {
            "accountID": this.UserInfo.AccountID,
            "userId": this.UserInfo.UserID
        }
        const res: any = await CycleCountTransactionStoreCreation.GetCycleCountTransactionListByStatusStore(this.CycleCountTransactionListByStatusEntityObject)
        if (res.length) {
            this.setState({ Table: res })
        }
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === 'MRP' || e.target.name === 'Quantity') {
            const re = /^\d{0,9}(\.\d{0,2})?$/;
            if (e.target.value === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else if (e.target.value === "" || re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    render() {
        const { CycleCountTransactionList, CapturePopupList } = CycleCountTransactionStoreCreation;
        const { visible } = this.state;
        const { visibleCapture } = this.state;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {
                            this.state.AlertConfirmationShow ?
                                <AlertConfirmationComponent
                                    display={this.state.AlertConfirmationShow}
                                    DeleteMessageTitle={this.state.AlertMessageTitle}
                                    DeleteMessage={this.state.AlertMessage}
                                    sendData={this.CompleteCycleCountTranscation}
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
                                <Col className="gutter-row" span={21}>
                                </Col>
                                <Col className="gutter-row button-alignment" span={3}>
                                    <Checkbox onClick={(event) => this.ShowAll(event)} >{this.props.t('CycleCountTransaction.Show_All')}</Checkbox>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        dataSource={this.state.Table}
                                        className="Table_Scroll table-striped-rows"
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: this.state.Table !== undefined ? this.state.Table.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                        <Modal
                            visible={visibleCapture}
                            title="Cycle Count Capture"
                            onOk={this.handleOkDock}
                            className="PickingRevert"
                            onCancel={this.handleCancelCC_Capture}
                            footer={[
                                <>
                                    <Button key="back" onClick={this.handleCancelCC_Capture}>
                                    {this.props.t('CycleCountTransaction.Close')}<CloseOutlined />
                                </Button>
                                {
                                    this.state.AddCC_Capture === true ? <Button key="save" onClick={()=>this.SaveCC_CaptureDetails()}>
                                        Save<SaveOutlined />
                                    </Button>
                                        :
                                        <></>
                                    }
                                </>
                            ]}
                        >
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Cycle_Count')} :</b> {this.state.CycleCountName}</p>
                                    <p><b>{this.props.t('CycleCountTransaction.Sequence_No')} :</b> {(this.state.SeqNo)}</p>
                                    <p><b>{this.props.t('CycleCountTransaction.Planned_Start_Date')} :</b> {(this.state.PlannedStartDate === '' || this.state.PlannedStartDate === null) ? '' : DateFormatStoreCreation.DateFormat(this.state.PlannedStartDate)}</p>
                                </Col>
                                <Col className="gutter-row " span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Actual_Start')} :</b> {this.state.CycleTimeInDays}</p>
                                    <p><b>{this.props.t('CycleCountTransaction.Planned_End_Date')} :</b>{(this.state.PlannedEndDate === '' || this.state.PlannedEndDate === null) ? '' : DateFormatStoreCreation.DateFormat(this.state.PlannedEndDate)}</p>
                                </Col>
                                {/* <Col span={2}><Button onClick={() => {
                                    this.state.AddCC_Capture ? this.setState({ AddCC_Capture: !this.state.AddCC_Capture })
                                        : this.setState({
                                            Location: '', LocationID: 0, Container: '', ContainerID: 0, SLOC: '', SLOCID: 0, SKU: '', SKUID: 0, BatchNo: '',
                                            ProjRefNo: '', SerialNo: '', MfgDate: '', ExpDate: '', Quantity: '', MDesc: '', MRP: '', AddCC_Capture: !this.state.AddCC_Capture
                                        })
                                }}>
                                    {this.state.AddCC_Capture === true ? "Cancel" : "Add"}&nbsp;{this.state.AddCC_Capture === true ? <CloseOutlined /> : <PlusOutlined />}</Button>
                                </Col> */}
                            </Row>
                            <br />
                            {/* {this.state.AddCC_Capture === true ? 
                                <>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.LocationDropdownData}
                                                    onValueSelect={this.onSelectLocation}
                                                    AutocompleteOnChange={this.LocationAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    defaultValue={this.state.Location}
                                                    key={this.state.Location}
                                                    label="Location" />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.ContainerDropdownData}
                                                    onValueSelect={this.onSelectContainer}
                                                    AutocompleteOnChange={this.ContainerAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    defaultValue={this.state.Container}
                                                    key={this.state.Container}
                                                    label="Container" />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.SKUDropdownData}
                                                    onValueSelect={this.onSelectSKU}
                                                    AutocompleteOnChange={this.SKUAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    defaultValue={this.state.SKU}
                                                    key={this.state.SKU}
                                                    label="SKU" />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.SLOCDropdownData}
                                                    onValueSelect={this.onSelectSLOC}
                                                    AutocompleteOnChange={this.SLOCAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    defaultValue={this.state.SLOC}
                                                    key={this.state.SLOC}
                                                    label="SLOC" />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="BatchNo"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.BatchNo}
                                                />
                                                <label>Batch No.</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="SerialNo"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.SerialNo}
                                                />
                                                <label>Serial No.</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="MDesc"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.MDesc}
                                                />
                                                <label>Description</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="date" required
                                                    name="MfgDate"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.MfgDate}
                                                />
                                                <label>Label Date</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="date" required
                                                    name="ExpDate"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.ExpDate}
                                                />
                                                <label>Exp. Date</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="ProjRefNo"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.ProjRefNo}
                                                />
                                                <label>Proj. Ref. No.</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="MRP"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.MRP}
                                                />
                                                <label>MRP</label>
                                            </div>
                                        </Col>
                                        <Col className="gutter-row" span={6} >
                                            <div className="divFlex">
                                                <input type="text" required
                                                    name="Quantity"
                                                    autoComplete="off"
                                                    maxLength={200}
                                                    onChange={this.handleChange}
                                                    value={this.state.Quantity}
                                                />
                                                <label>Quantity</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col>
                                    </Row>
                                </>
                            : */}
                                <Row gutter={16}>
                                    <Col span={24} className="Table_Scroll">
                                        <Table
                                            columns={this.popCapture}
                                            className="table-striped-rows"
                                            dataSource={CapturePopupList}
                                            // className="Table_Scroll"
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: CycleCountTransactionList !== undefined ? CycleCountTransactionList.length <= 25 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            {/* } */}
                        </Modal>
                        <Modal
                            visible={visible}
                            title={this.props.t('CycleCountTransaction.Cycle_Count')}
                            onOk={this.handleOkDock}
                            onCancel={this.handleCancelDock}
                            footer={[
                                <Button key="Close" onClick={this.handleCancelDock}>
                                    {this.props.t('CycleCountTransaction.Close')}<CloseOutlined />
                                </Button>,
                                <Button key="Clear" onClick={this.clearpop}>
                                    {this.props.t('CycleCountTransaction.Clear')} <ClearOutlined />
                                </Button>,
                                <Button key="save" onClick={() => this.UpdateCycleCountTransaction()}>
                                    {this.props.t('CycleCountTransaction.Save')}<SaveOutlined />
                                </Button>
                            ]}
                        >
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Cycle_Count')} :</b> {this.state.CycleCountName}</p>
                                </Col>
                                <Col className="gutter-row " span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Cycle_Count_Name')} :</b> {this.state.AccountCycleCountName}</p>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Valid_From')} : </b> {(this.state.PlannedStartDate === '' || this.state.PlannedStartDate === null) ? '' : DateFormatStoreCreation.DateFormat(this.state.PlannedStartDate)}</p>
                                </Col>
                                <Col className="gutter-row " span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Valid_To')}: </b>{(this.state.PlannedEndDate === '' || this.state.PlannedEndDate === null) ? '' : DateFormatStoreCreation.DateFormat(this.state.PlannedEndDate)}</p>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Cycle_Count_Duration')} : </b> {this.state.CycleCountDuration}</p>
                                </Col>
                                <Col className="gutter-row " span={12}>
                                    <p><b>{this.props.t('CycleCountTransaction.Frequency')} :</b> {this.state.CycleTimeInDays}</p>
                                </Col>
                            </Row>
                            <br />
                            <Row gutter={16} key="1">
                                <Col className="gutter-row" span={12} >
                                    <div className="divFlex">
                                        <input type="date"
                                            name="PlannedStartDate"
                                            autoComplete="off"
                                            onChange={this.handleChange}
                                            value={this.state.PlannedStartDate !== '' || this.state.PlannedStartDate !== null ? moment(this.state.PlannedStartDate).format("YYYY-MM-DD") : ''}
                                        />
                                        <label>{this.props.t('CycleCountTransaction.Planned_Start_Date')}</label>
                                        <span className="required-label"></span>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12} >
                                    <div className="divFlex">
                                        <input type="date"
                                            name="PlannedEndDate"
                                            autoComplete="off"
                                            disabled
                                            value={this.state.PlannedEndDate !== '' || this.state.PlannedEndDate !== null ? moment(this.state.PlannedEndDate).format("YYYY-MM-DD") : ''}
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('CycleCountTransaction.Planned_End_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16} key="1">
                                <Col className="gutter-row" span={12} >
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="InitiationRemarks"
                                            autoComplete="off"
                                            maxLength={200}
                                            value={this.state.InitiationRemarks === "" || this.state.InitiationRemarks === null || this.state.InitiationRemarks ===  undefined ? '' : this.state.InitiationRemarks}
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('CycleCountTransaction.Initiate_Remarks')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12} >
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="CompletionRemarks"
                                            autoComplete="off"
                                            maxLength={200}
                                            value={this.state.CompletionRemarks === "" || this.state.CompletionRemarks === null || this.state.CompletionRemarks === undefined ? '' : this.state.CompletionRemarks}
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('CycleCountTransaction.Completion_Remarks')}</label>
                                    </div>
                                </Col>
                            </Row>
                            <Row>
                                <Col>
                                    <Checkbox defaultChecked={this.state.IsActive} onChange={(event) => this.ChangeIsActive(event)}>{this.props.t('CycleCountTransaction.Active')}</Checkbox>
                                </Col>
                            </Row>
                        </Modal>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(CycleCountTransaction);