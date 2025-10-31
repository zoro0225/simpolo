import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Tooltip } from 'antd';
import { SearchOutlined, DeleteOutlined, ClearOutlined, SaveOutlined, CheckCircleOutlined, HourglassOutlined } from '@ant-design/icons';
import React from 'react';
import { InboundDetailsService } from './InboundDetailsService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { InboundDetailsStoreCreation } from './InboundDetailsStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { IKeyValueData } from '../InboundSearch/InboundSearchUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import AlertConfirmationComponent from "../../../common/ConfirmationAlert/ConfirmationAlert";
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

interface IInboundDetails {
    visible: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    InboundDockID: number,
    DockID: number,
    DockName: string,
    DriverName: string,
    VehicleRegNo: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    FreightCompanyID: number
    FreightCompany: string
    FCompanyDropdownData: any
    VTypeDropdownData: any
    DockDropdownData: any
    VehicleTypeID: number
    VehicleType: string
    DockStatusID: number,
    AlertConfirmationShow: boolean,
    AlertMessage: string,
    AlertMessageTitle: string,
    tempData: any,
    VehicleStatusId: number,
    DriverContactNo: string,
    VehicleStatus: string,
    VehicleWeight: string,
    IsProdOrder: number
    VehicleRegNoDropdownData: any
    InboundTypeDropdownData: any
    InboundTypeID: number
    InboundType: string
    InbTypeID:number
}
interface DeleteReceivingDockEntityObject {
    DockID: number,
    UserId: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
@observer
class ReceivingDockComponent extends React.Component<any, IInboundDetails, DeleteReceivingDockEntityObject> {
    columns: any = [];
    ReceivingDocksColumns: any = [];
    InboundDetailsServiceobj: InboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    SaveUpdateReceivingDockData: any = [];
    UserInfo: UserInfoEntity;
    InboundBasicData: any;
    constructor(props: any) {
        super(props);
        this.InboundDetailsServiceobj = new InboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        const { GetInboundBasicData } = InboundDetailsStoreCreation
        this.InboundBasicData = GetInboundBasicData;
        this.state = {
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            InboundDockID: 0,
            DockID: 0,
            DockName: '',
            DriverName: '',
            VehicleRegNo: '',
            DeleteMessage: '',
            DeleteMessageTitle: '',
            DeleteConfirmationShow: false,
            FreightCompanyID: 0,
            FreightCompany: '',
            FCompanyDropdownData: [],
            VTypeDropdownData: [],
            DockDropdownData: [],
            VehicleTypeID: 0,
            VehicleType: '',
            DockStatusID: -1,
            AlertConfirmationShow: false,
            AlertMessage: "",
            AlertMessageTitle: "",
            tempData: [],
            VehicleStatusId: 1,
            DriverContactNo: "",
            VehicleStatus: "",
            VehicleWeight: "",
            IsProdOrder: 0,
            InboundTypeID: 0,
            InboundType: '',
            InboundTypeDropdownData: [],
            VehicleRegNoDropdownData: [],
            InbTypeID:0
        }
        this.ReceivingDocksColumns = [
            { key: 'DockName', title: `${this.props.t('InboundDetails.Dock')}`, dataIndex: 'DockName' },
            { key: 'Location', title: `${this.props.t('InboundDetails.Dock_Location')}`, dataIndex: 'Location' },
            { key: 'VehicleRegNo', title: `${this.props.t('InboundDetails.Vehicle_Reg_No')}`, dataIndex: 'VehicleRegNo' },
            { key: 'DriverContactNo', title: `${this.props.t('InboundDetails.Drivercontactno')}`, dataIndex: 'DriverContactNo' },
            { key: 'Weight', title: `${this.props.t('InboundDetails.Pre_Post_Weight')}`, dataIndex: 'Weight', align: 'right' },
            { key: 'CreatedBy', title: `${this.props.t('InboundDetails.Create_By')}`, dataIndex: 'CreatedBy' },
            { key: 'CreatedOn', title: `${this.props.t('InboundDetails.Created_On')}`, dataIndex: 'CreatedOn' },
            {
                title: `${this.props.t('InboundDetails.Status')}`,
                dataIndex: "Edit",
                textAlign: "center ",
                render: (text: any, record: any, index: any) =>
                    <span>
                        {
                            record.VehicleStatusId === 0 ? null :
                                record.VehicleStatusId === 8 ?
                                    <label className='GateOut'><CheckCircleOutlined />{this.props.t('InboundDetails.Gate_Out_Successfully')}</label> :
                                    record.VehicleStatusId === 7 ?
                                        <label className='waiting'><HourglassOutlined />{record.VehicleStatus}</label>
                                        : <span className='DockStatus' onClick={() => this.Dockmanagement(record)}>{record.VehicleStatus}</span>
                        }
                    </span>
            },
            // {
            //     key: '8',
            //     title: `${this.props.t('InboundDetails.Delete')}`,
            //     dataIndex: '',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <span>
            //             <Tooltip placement="left" title="Delete">
            //                 <DeleteOutlined onClick={() => this.DeleteReceivingDockShow(record)} />
            //             </Tooltip>
            //         </span>
            // },
        ];
    }
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            FCompanyDropdownData: [],
            VTypeDropdownData: [],
            DockDropdownData: []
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
    VehicleAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ VehicleRegNo: '' });
        }
        this.ClearDropdownData();
        let VehicleEntityObject = {
            IsInbound: 1
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetVehicleListService(VehicleEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_Found')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundDockId, value: getData[i].VehicleNo })
            }
        }
        this.setState({ VehicleRegNoDropdownData: tempData, sticky_show: false });
    }
    onSelectVehicle = (data: any) => {
        this.setState({ InboundDockID: data[0].key, VehicleRegNo: data[0].value })
        this.ClearDropdownData();
    }
    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockName: '' });
        }
        this.ClearDropdownData();
        const result: any = await InboundDetailsStoreCreation.getInboundPageLoadStore();
        let DocksEntityObject = {
            Warehouseid: result[0].WarehouseID,
            InboundID: this.props.inbID
        }
        const res: any = await this.CommonAutocompleteServiceobj.GetDocksService(DocksEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Dock_not_available')}`);
            return false;
        }
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockName })
            }
        }
        this.setState({ DockDropdownData: tempData, sticky_show: false });
    }
    onSelectDocks = (data: IKeyValueData[]) => {
        this.setState({ DockID: data[0].key, DockName: data[0].value })
        this.ClearDropdownData();
    }
    InboundTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ InboundTypeID: 0, InboundType: "" });
        }
        this.ClearDropdownData();
        let InboundTypeEntityObject = {
            prefix: prefix,
        }
        const res: any = await this.CommonAutocompleteServiceobj.getInboundTypeService(InboundTypeEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].INBTypeID, value: getData[i].INBType })
            }
        }
        this.setState({ InboundTypeDropdownData: tempData });
    }
    onSelectInboundType = (data: IKeyValueData[]) => {
        this.setState({ InboundTypeID: data[0].key, InboundType: data[0].value });
        this.ClearDropdownData();
    }
    Dockmanagement = (record: any) => {
        this.setState({ ...record, sticky_show: false });
        if (record.VehicleStatusId > 3) {
            this.setState({
                tempData: record,
                DockStatusID: record.DockStatusID,
                visible: true,
                sticky_show: false,
                AlertConfirmationShow: true,
                AlertMessage: this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_gate_out')
            })
        }
    }
    ConfirmDockOut = () => {
        // if ((this.state.VehicleWeight === "" || this.state.VehicleWeight === null || this.state.VehicleWeight === undefined) && this.state.IsProdOrder !== 1) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Weight')}`);
        //     return false;
        // }
        this.setState({
            sticky_show: false,
            AlertConfirmationShow: true,
            AlertMessage: this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_dock_out')
        })
    }
    EditDock(record: any) {
        this.setState({
            ...record,
            visible: true,
            sticky_show: false
        })
        this.forceUpdate();
        if (record.DockStatusID === 1 || record.DockStatusID === 2) {
            setTimeout(() => {
                this.SaveUpdateReceivingDockManagement();
            }, 2000)
        }
    }
    EditDock1(record: any) {
        var msg = ""
        if (record.InboundDockID) {
            if (record.DockStatusID === 1)
                msg = this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_dock_out')
            else
                msg = this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_gate_out')
            this.setState({
                tempData: record,
                DockStatusID: record.DockStatusID,
                visible: true,
                sticky_show: false,
                AlertConfirmationShow: true,
                AlertMessage: msg
            })
        }
    }
    DockGateOut = (alertconfirmation: boolean) => {
        this.setState({ AlertConfirmationShow: false, sticky_show: false })
        if (alertconfirmation) {
            this.SaveUpdateReceivingDockManagement();
        }
    }
    async SaveUpdateReceivingDockManagement() {
        if ((this.state.DockID === null || this.state.DockID === undefined || this.state.DockID === 0) && this.state.VehicleStatusId === 1 && this.state.IsProdOrder !== 1) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_select_Dock_ProdLine')}`);
            return false;
        }
        // if ((this.state.VehicleWeight === null || this.state.VehicleWeight === undefined || this.state.VehicleWeight === "") && (this.state.VehicleStatusId === 1) && this.state.IsProdOrder !== 1) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Weight')}`);
        //     return false;
        // }
        // if (this.state.VehicleStatusId === -1 || this.state.VehicleStatusId === 0 || this.state.VehicleStatusId === 1) {
            // if (this.state.VehicleRegNo === null || this.state.VehicleRegNo === undefined || this.state.VehicleRegNo === '') {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Number')}`);
            //     return false;
            // } //Suggested by Anwar.M
            // if (this.state.DriverName === null || this.state.DriverName === undefined || this.state.DriverName === '') {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_enter_Driver_Name')}`);
            //     return false;
            // }
            // if (this.state.DriverContactNo === null || this.state.DriverContactNo === undefined || this.state.DriverContactNo === '') {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Contact_Number')}`);
            //     return false;
            // }
        // }
        this.SaveUpdateReceivingDockData = {
            "InboundID": this.props.inbID,
            "DockID": this.state.DockID,
            "inbounddockid": this.state.InboundDockID,
            "VehicleRegNo": this.state.VehicleRegNo.trim(),
            "userID": this.UserInfo.UserID,
            "DriverName": this.state.DriverName,
            "DriverContactNo": this.state.DriverContactNo,
            "RecievingStatus": this.state.VehicleStatus,
            "VehicleWeight": this.state.VehicleWeight
        }
        const res: any = await this.InboundDetailsServiceobj.SaveUpdateReceivingDockService(this.SaveUpdateReceivingDockData);
        if (res.status === 200) {
            var getData = res.data.result;
            if (getData?.includes('Success')) {
                this.stickyText(true, 'success', 'Success', getData);
            }
            // else if (ID === 2) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_DockIn')}`);
            // }
            // else if (ID === 3) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_DockOut')}`);
            // }
            // else if (ID === 4) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_GateOut')}`);
            // }
            // else if (ID === 11) {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Cannot_update_as_shipment_expected_is_not_completed')}`);
            // }
            else if (getData?.includes('Error')) {
                this.stickyText(true, 'error', 'Error', getData);
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Error_While_Updating')}`);
            }
            this.Clear();
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
        }
    }
    Clear = () => {
        this.setState({
            DockID: 0,
            DockName: "",
            VehicleRegNo: "",
            DriverName: "",
            FreightCompany: "",
            FreightCompanyID: 0,
            VehicleType: "",
            VehicleTypeID: 0,
            DockStatusID: -1,
            InboundDockID: 0,
            DriverContactNo: "",
            VehicleStatusId: 1,
            VehicleStatus: "",
            VehicleWeight: ""
        })
    }
    async DeleteReceivingDockShow(record: any) {

        this.setState({
            DockID: record.DockID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_delete')}`,
            sticky_show: false,
        })
    }
    DeleteReceivingDock = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
        if (deleteconfirmation) {
            let DeleteReceivingDockEntityObject: any = {
                inboundDockID: this.state.DockID,
                userId: this.UserInfo.UserID,
            }
            const res: any = await this.InboundDetailsServiceobj.DeleteReceivingDockService(DeleteReceivingDockEntityObject);
            if (res.status === 200) {
                var getData = [];
                getData = JSON.parse(res.data.result);
                var ID = getData;
                if (ID === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Successfully_Deleted')}`);
                }
                else if (ID === -1) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.cannot_be_Deleted_at_this_Stage')}`);
                }
                else {
                    this.stickyText(true, 'error', 'Error', `${this.props.t('ReceivingDockComponent_StickyMsg.Error_While_Deleting')}`);
                }
                setTimeout(() => {
                    this.componentDidMount();
                    this.Clear();
                }, 3000)
            }
        }
    }
    componentDidMount = async () => {
        this.setState({ sticky_show: false })
        var ReceivingDockDataEntityObject = {
            InboundId: this.props.inbID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        }
        const res = await InboundDetailsStoreCreation.ReceivingDockStore(ReceivingDockDataEntityObject)
        this.setState({ ...this.state, ...res?.Table1?.[0] });
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "DriverContactNo") {
            if (input === "" || input === "0") {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
            else {
                const re = /^[+0-9]*$/;
                if (re.test(input)) {
                    this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: "", sticky_show: false })
                }
            }
        }
        else if (e.target.name === 'DriverName') {
            const re = /^[a-zA-Z.]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
            }
            else {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false })
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    SaveInwardType = async () => {
        if (this.state.InboundTypeID === 0 || this.state.InboundTypeID === undefined || this.state.InboundTypeID === null) {
            this.stickyText(true, 'warning', 'Warning', 'Please select inbound type');
            return false;
        }
        let SaveInwardTypeentityObj = {
            INBTypeID: this.state.InboundTypeID,
            InboundId: this.props.inbID,
            AccountId: this.UserInfo.AccountID,
            UserId: this.UserInfo.UserID
        }
        const res: any = await this.InboundDetailsServiceobj.SaveInwardTypeService(SaveInwardTypeentityObj);
        if (res.status === 200 && res.data.result) {
            var getData = [];
            getData = typeof res.data.result === 'string' ? res.data.result : JSON.parse(res.data.result);
            if (getData.includes('Success')) {
                this.stickyText(true, 'success', 'Success', getData);
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
            }
            else {
                this.stickyText(true, 'error', 'Error', getData);
            }
        }
    }

    public render() {
        const { ReceivingDockData } = InboundDetailsStoreCreation
        const { t } = this.props;
        const { VehicleStatusId, IsProdOrder } = this.state;
        const shouldShowCol = (
            (VehicleStatusId === 1 || VehicleStatusId === 2 || VehicleStatusId === 3) && IsProdOrder !== 0) ||
            // (VehicleStatusId === 2 || VehicleStatusId === 3) ||
            this.state.VehicleStatusId > 3 ||
            (VehicleStatusId === 1 && IsProdOrder === 1);
        return (
            <div>
                <>
                    {
                        this.state.AlertConfirmationShow ?
                            <AlertConfirmationComponent
                                display={this.state.AlertConfirmationShow}
                                DeleteMessageTitle={this.state.AlertMessageTitle}
                                DeleteMessage={this.state.AlertMessage}
                                sendData={this.DockGateOut}
                            />
                            :
                            <></>
                    }
                    {
                        this.state.DeleteConfirmationShow ?
                            <DeleteConfirmationComponent
                                display={this.state.DeleteConfirmationShow}
                                DeleteMessageTitle={this.state.DeleteMessageTitle}
                                DeleteMessage={this.state.DeleteMessage}
                                sendData={this.DeleteReceivingDock}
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
                                key={this.state.sticky_message}
                            />
                            :
                            <></>
                    }
                </>
                {this.state.IsProdOrder === 0 && this.state.InbTypeID === 0 ?
                    <Row gutter={16}>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InboundTypeDropdownData}
                                    onValueSelect={this.onSelectInboundType}
                                    defaultValue={this.state.InboundType}
                                    AutocompleteOnChange={this.InboundTypeAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.InboundType}
                                    label={t('InboundDetails.Transfer_Type')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row button-alignment" span={18}>
                            <Button key="DockIn" onClick={() => this.SaveInwardType()}>Save </Button>
                        </Col>
                    </Row> :
                    <Row gutter={16}>
                        {/* <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                autoComplete="off"
                                name="DriverName"
                                maxLength={16}
                                key="DriverName"
                                onChange={this.handleChange}
                                value={this.state.DriverName}
                            />
                            <label>Transporter Name</label>
                            <span className="required-label"></span>
                        </div>
                    </Col> */}
                        {/* <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                autoComplete="off"
                                name="DriverContactNo"
                                maxLength={12}
                                key="DriverContactNo"
                                onChange={this.handleChange}
                                value={this.state.DriverContactNo}
                                disabled
                            />
                            <label>{t('InboundDetails.Drivercontactno')}</label>
                            <span className="required-label"></span>
                        </div>
                    </Col> */}
                        {/* {this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3 ? <></> : */}
                        {this.state.IsProdOrder === 0 ?
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.InboundTypeDropdownData}
                                    onValueSelect={this.onSelectInboundType}
                                    defaultValue={this.state.InboundType}
                                    AutocompleteOnChange={this.InboundTypeAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.InboundTypeID}
                                    label={t('InboundDetails.Transfer_Type')}
                                    disabled
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        :<></>}
                        <Col className="gutter-row" span={6}>
                            {this.state.VehicleStatusId === 1 || this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3 ?
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.DockDropdownData}
                                        onValueSelect={this.onSelectDocks}
                                        AutocompleteOnChange={this.DocksAutoComplete}
                                        aPICallRequired={true}
                                        defaultValue={this.state.DockName}
                                        PrefixMinLenght={0}
                                        key={this.state.DockName}
                                        label={t('InboundDetails.Dock_ProdLine')}
                                        disabled={this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3}
                                    /><SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                                : <></>}
                        </Col>
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                {/* <input type="text" required
                                autoComplete="off"
                                name="VehicleRegNo"
                                key="VehicleRegNo"
                                maxLength={10}
                                onChange={this.handleChange}
                                value={this.state.VehicleRegNo}
                            />
                            <label>{t('InboundDetails.Vehicle_Reg_No')}</label>
                            <span className="required-label"></span> */}
                                <Autocomplete
                                    options={this.state.VehicleRegNoDropdownData}
                                    onValueSelect={this.onSelectVehicle}
                                    AutocompleteOnChange={this.VehicleAutoComplete}
                                    aPICallRequired={true}
                                    defaultValue={this.state.VehicleRegNo}
                                    PrefixMinLenght={0}
                                    key={this.state.VehicleRegNo}
                                    label={t('InboundDetails.Vehicle_Reg_No')}
                                    disabled={this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3}
                                /><SearchOutlined className="Icon_Align" />
                                {/* <span className="required-label"></span> // Suggested by Anwar.M*/}
                            </div>
                        </Col>
                        {/* } */}
                        {(this.state.VehicleStatusId === 1 || this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3) && this.state.IsProdOrder === 0 ?
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    name="VehicleWeight"
                                    key="VehicleWeight"
                                    maxLength={10}
                                    onChange={this.handleChange}
                                    value={this.state.VehicleWeight}
                                />
                                <label>{t('InboundDetails.Vehicle_Weight')}</label>
                                {/* <span className="required-label"></span> */}
                            </div>
                        </Col>
                        : <></>}
                        {shouldShowCol ? <Col span={6}></Col> : <></>}
                        <Col className="gutter-row button-alignment" span={this.state.IsProdOrder !== 0 ? 6 :!(this.state.VehicleStatusId === 1 || this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3) && this.state.IsProdOrder === 0 ? 12 : 24}>
                            {
                                ((this.InboundBasicData.InboundStatus === "Shipment Closed" || this.InboundBasicData.InboundStatus === "Shipment Received")) ?
                                    null
                                    :
                                    this.state.DockStatusID !== 0 ?
                                        <> {this.state.VehicleStatusId === 2 || this.state.VehicleStatusId === 3 ? <Button key="GateOut" onClick={() => this.ConfirmDockOut()}>{`${t('InboundDetails.DockOut')}`}</Button> :
                                            <Button key="GateIn" onClick={() => this.SaveUpdateReceivingDockManagement()}>{this.state.VehicleStatusId === 1 ? `${t('InboundDetails.DockIn')}` : `${t('InboundDetails.GateIn')}`}</Button>
                                        }</> : <></>
                            }
                        </Col>
                    </Row>}
                {
                    ((this.InboundBasicData.InboundStatus === "Shipment Closed" || this.InboundBasicData.InboundStatus === "Shipment Received")) ?
                        null
                        :
                        this.state?.DockStatusID === 0 ?
                            <>
                                <Row gutter={16}>
                                    <Col className="gutter-row button-alignment" span={24}>
                                        <Button key="Clear" onClick={() => this.Clear()}>{t('InboundDetails.Clear')}<ClearOutlined /></Button>
                                        <Button key="DockIn" onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('InboundDetails.DockIn')}</Button>
                                    </Col>
                                </Row>
                            </>
                            :
                            <>
                            </>
                }
                {
                    ReceivingDockData?.length !== 0 ?
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    rowKey="DriverName"
                                    columns={this.ReceivingDocksColumns}
                                    dataSource={ReceivingDockData}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: ReceivingDockData !== undefined ? ReceivingDockData?.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        : ""
                }
            </div>
        );
    }
}
export default withTranslation()(ReceivingDockComponent)