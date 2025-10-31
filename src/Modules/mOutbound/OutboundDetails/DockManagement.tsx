import { observer } from 'mobx-react';
import 'antd/dist/antd.css';
import { Row, Col, Button, Table, Tooltip } from 'antd';
import { DeleteOutlined, CheckCircleOutlined, SearchOutlined, HourglassOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import React from 'react';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import AlertConfirmationComponent from "../../../common/ConfirmationAlert/ConfirmationAlert";
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { IKeyValueData } from './DeliveryDetails';
interface IDockManagement {
    excelData: any;
    visible: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    OutboundDockID: number,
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
    Drivercontactno: string,
    AlertConfirmationShow: boolean,
    AlertMessage: string,
    AlertMessageTitle: string,
    InboundDockID: number
    tempData: any
    tableData: any
    VehicleWeight: string
    IsWeightRequired: string
    WarehouseID: number
    VehicleTypeDropDownData : []
}
interface DeleteReceivingDockEntityObject {
    DockID: number,
    UserId: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
@observer
class ReceivingDockComponent extends React.Component<any, IDockManagement, DeleteReceivingDockEntityObject> {
    columns: any = [];
    Service: Service;
    data1: any = [];
    ReceivingDocksColumns: any = [];
    OutboundDetailsServiceobj: OutboundDetailsService;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    DocksEntityObject: any = [];
    SaveUpdateReceivingDockData: any = [];
    //TotalCount:any = 1;
    UserInfo: UserInfoEntity;
    OutboundBasicData: any;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        const { OutboundData } = OutboundDetailsStoreCreation;
        this.OutboundBasicData = OutboundData;
        this.state = {
            excelData: [],
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            OutboundDockID: 0,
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
            DockStatusID: 1,
            Drivercontactno: "",
            AlertConfirmationShow: false,
            AlertMessage: "",
            AlertMessageTitle: "",
            InboundDockID: 0,
            tempData: [],
            tableData: [],
            VehicleWeight: '',
            IsWeightRequired: "0",
            WarehouseID: 0,
            VehicleTypeDropDownData : []
        }
        this.ReceivingDocksColumns = [
            { key: '1', title: `${this.props.t('DockManagement.Dock')}`, dataIndex: 'DockName' },
            { key: '2', title: `${this.props.t('DockManagement.Dock_Location')}`, dataIndex: 'Location' },
            { key: '3', title: `${this.props.t('DockManagement.Freight_Company')}`, dataIndex: 'FreightCompany' },
            { key: '4', title: `${this.props.t('DockManagement.Vehicle_Type')}`, dataIndex: 'VehicleType' },
            { key: '5', title: `${this.props.t('DockManagement.Vehicle_Reg_No')}`, dataIndex: 'VehicleRegNo' },
            // { key: '6', title: `${this.props.t('DockManagement.Driver_Name')}`, dataIndex: 'DriverName' },
            { key: '7', title: `${this.props.t('DockManagement.Drivercontactno')}`, dataIndex: 'Drivercontactno' },
            { key: '8', title: `${this.props.t('InboundDetails.Pre_Post_Weight')}`, dataIndex: 'VehicleWeight' },
            // { key: '8', title: `${this.props.t('vehicle Gate In')}`, dataIndex: 'vehiclegatein' },
            { key: '9', title: `${this.props.t('DockManagement.Created_By')}`, dataIndex: 'CreatedBy' },
            { key: '10', title: `${this.props.t('DockManagement.Created_On')}`, dataIndex: 'CreatedOn' },
            { key: '11', title: 'ID', dataIndex: 'Inbound_SupplierInvoiceID', className: "display_none" },
            {
                title: `${this.props.t('DockManagement.Status')}`,
                dataIndex: "DockStatus",
                textAlign: "center",
                render: (text: any, record: any, index: any) =>
                    // <span>
                    //     {
                    //         record.DockStatusID === -1 ?
                    //             <></>
                    //             :
                    //             record.DockStatusID === 0 ?
                    //                 this.props.t('DockManagement.GateIn')
                    //                 :
                    //                 record.DockStatusID === 1 ?
                    //                     this.props.t('DockManagement.DockIn')
                    //                     :
                    //                     record.DockStatusID === 2 ?
                    //                         this.props.t('DockManagement.DockOut')
                    //                         // <Button onClick={() => this.EditDock1(record)}>{this.props.t('DockManagement.GateOut')}</Button>
                    //                         :
                    //                         record.DockStatusID === 3 ?
                    //                             <label className='GateOut'><CheckCircleOutlined />{this.props.t('DockManagement.Gate_Out_Successfully')}</label>
                    //                             :
                    //                             <></>
                    //     }
                    // </span>
                    <span>
                        {
                            record.DockStatusID === 0 ? null :
                                record.DockStatusID === 8 ?
                                    <label className='GateOut'><CheckCircleOutlined />{this.props.t('InboundDetails.Gate_Out_Successfully')}</label>
                                    :
                                    record.DockStatusID === 7 ?
                                        <label className='Warning'><HourglassOutlined />{record.DockStatus}</label>
                                        : <label className="GateOut" style={{ color: record.DockStatusID === 1 ? '#156797' : record.DockStatusID === 2 || record.DockStatusID === 3 ? '#790866' : '#a54f3d' }}>{record.DockStatus}</label>
                        }
                    </span>
            },
            {
                title: `${this.props.t('DockManagement.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                className: "display_none",
                render: (text: any, record: any, index: any) =>
                    <span>
                        {
                            // ((this.InboundBasicData.InboundStatus === "Shipment Closed" || this.InboundBasicData.InboundStatus === "Shipment Received")) ?
                            //     null
                            //     :
                            <Tooltip placement="left" title={this.props.t('DockManagement.Delete')}>
                                <DeleteOutlined onClick={() => this.DeleteReceivingDockShow(record)} />
                            </Tooltip>
                        }
                    </span>
            },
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
            DockDropdownData: [],
            VehicleTypeDropDownData : []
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
            }, 1000)
        }
    }
    EditDock1() {

        var msg = ""
        if (this.state.DockStatusID === 2 || this.state.DockStatusID === 3)
            msg = this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_dock_out')
        else
            msg = this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_gate_out')
        this.setState({
            visible: true,
            sticky_show: false,
            AlertConfirmationShow: true,
            AlertMessage: msg
        })
    }
    DockGateOut = (alertconfirmation: boolean) => {
        this.setState({ AlertConfirmationShow: false, sticky_show: false })
        if (alertconfirmation) {
            this.SaveUpdateReceivingDockManagement();
        }
    }
    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockName: '' });
        }
        this.ClearDropdownData();
        let DocksEntityObject = {
            Warehouseid: this.state.WarehouseID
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
    async SaveUpdateReceivingDockManagement() {

        if (this.state.DockStatusID === -1 || this.state.DockStatusID === 0) {
            if (this.state.VehicleRegNo === null || this.state.VehicleRegNo === undefined || this.state.VehicleRegNo === '') {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Number')}`);
                return false;
            }
            if (this.state.Drivercontactno === null || this.state.Drivercontactno === undefined || this.state.Drivercontactno === '') {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Contact_Number')}`);
                return false;
            }
            if (this.state.Drivercontactno.length < 5) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Valid_Vehicle_Contact_Number')}`);
                return false;
            }
        }
        // if ((this.state.VehicleWeight === null || this.state.VehicleWeight === undefined || this.state.VehicleWeight === "") && (this.state.DockStatusID === 1 || this.state.DockStatusID === 7) && this.state.IsWeightRequired === "1") {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Please_Enter_Vehicle_Weight')}`);
        //     return false;
        // }
        this.SaveUpdateReceivingDockData = {
            "OutboundID": this.props.ObId,
            "DockID": this.state.DockID || 0,
            "OutboundDockID": this.state.DockID || 0,
            "VehicleRegNo": this.state.VehicleRegNo.trim(),
            "DriverName": "",
            "CreatedBy": this.UserInfo.UserID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID,
            "ReceivingStatus": this.state.DockStatusID,
            "FreightCompanyID": this.state.FreightCompanyID === null ? 0 : this.state.FreightCompanyID,
            "VehicleTypeID": this.state.VehicleTypeID === null ? 0 : this.state.VehicleTypeID,
            "Drivercontactno": this.state.Drivercontactno,
            "VehicleWeight": this.state.VehicleWeight
        }
        const res: any = await this.OutboundDetailsServiceobj.SaveUpdateReceivingDockService(this.SaveUpdateReceivingDockData);
        if (res.status === 200) {
            var getData = [];
            getData = typeof res.data.result === "string" ? res.data.result : JSON.parse(res.data.result);
            if (getData?.includes("Success")) {
                this.stickyText(true, 'success', 'Success', getData?.split(':')[1].trim());
            }
            else if (getData?.includes("Error")) {
                this.stickyText(true, 'warning', 'Warning', getData?.split(':')[1].trim());
            }
            // if (ID === -1) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.This_Dock_Not_Avilable')}`);
            // }
            // else if (ID === 1) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_GateIn')}`);
            // }
            // else if (ID === 2) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_DockIn')}`);
            // }
            // else if (ID === 3) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_DockOut')}`);
            // }
            // else if (ID === 4) {
            //     this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Succesfully_GateOut')}`);
            // }
            // else if (ID === 5) {
            //     this.stickyText(true, 'warning', 'warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Another_shipment_is_allocated_for_the_dock')}`);
            // }
            // else if (ID === 11) {
            //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Cannot_update_as_shipment_expected_is_not_completed')}`);
            // }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Error_While_Updating')}`);
            }
            this.Clear();
            setTimeout(() => {
                this.componentDidMount();
            }, 2000)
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
            Drivercontactno: "",
            DockStatusID: -1,
            InboundDockID: 0,
            VehicleWeight: ""
        })
    }
    async DeleteReceivingDockShow(record: any) {

        this.setState({
            DockID: record.OutboundDockID,
            DeleteConfirmationShow: true,
            DeleteMessage: `${this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_delete')}`,
            sticky_show: false,
        })
    }
    DeleteReceivingDock = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
        if (deleteconfirmation) {
            let DeleteReceivingDockEntityObject: DeleteReceivingDockEntityObject = {
                DockID: this.state.DockID,
                UserId: this.UserInfo.UserID,
                LoginAccountId: this.UserInfo.AccountID,
                LoginUserId: this.UserInfo.UserID,
                LoginTanentId: this.UserInfo.TenantID
            }
            const res: any = await this.OutboundDetailsServiceobj.DeleteReceivingDockService(DeleteReceivingDockEntityObject);
            if (res.status === 200) {
                var getData = [];
                getData = JSON.parse(res.data.result);
                var ID = getData[0].N;
                if (ID === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('ReceivingDockComponent_StickyMsg.Successfully_Deleted')}`);
                }
                else if (ID === 2) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.cannot_be_Deleted_at_this_Stage')}`);
                }
                else {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.Error_While_Deleting')}`);
                }
                setTimeout(() => {
                    this.componentDidMount();
                }, 3000)
            }
        }
    }
    VehicleTypeAutoComplete = async (prefix : any ) => {
        if (prefix === "") {
                this.setState({ VehicleTypeID: 0, VehicleType: "",sticky_show:false })
            }
            this.ClearDropdownData();
            let VehicleTypeEntityObject = {
                "userid": this.UserInfo.UserID,
                "Prefix": prefix
            }
            const res: any = await this.CommonAutocompleteServiceobj.GetVehicleTypesWeb(VehicleTypeEntityObject);
            var getData = JSON.parse(res.data.result);
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceivingDockComponent_StickyMsg.No_data_found')}`);
            }
            else {
                var tempData: any = [];
                if (res.status === 200) {
                    for (var i = 0; i < getData.length; i++) {
                        tempData.push({ key: getData[i].VehicleTypeId, value: getData[i].VehicleType })
                    }
                }
                this.setState({ VehicleTypeDropDownData: tempData, sticky_show: false });
            }
    }
    onSelectVehicleType = (data: IKeyValueData[]) => {
        this.setState({ VehicleTypeID: data[0].key, VehicleType: data[0].value });
        this.ClearDropdownData();
    }
    componentDidMount = async () => {
        var GetReceivingDockDataEntityObject = {
            "OutboundId": this.props.ObId,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID,
            "DockID": 0
        }
        const res: any = await OutboundDetailsStoreCreation.GetReceivingDockStore(GetReceivingDockDataEntityObject)
        this.setState({
            tableData: res,
            ...res[0]
        })
    }

    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "Drivercontactno") {
            const re = /^[+0-9]*$/;
            if (input === "" || re.test(input)) {
                this.setState({ Drivercontactno: input, sticky_show: false });
            }
            else {
                this.setState({ Drivercontactno: this.state.Drivercontactno === null ? "" : this.state.Drivercontactno, sticky_show: false });
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }

    public render() {
        const { tableData } = this.state
        const { t } = this.props;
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
                                key={this.state.sticky_title}
                            />
                            :
                            <></>
                    }
                </>
                <Row gutter={16}>
                    {/* <Col className="gutter-row" span={6}> */}
                    {/* <div className="divFlex">
                            <Autocomplete
                                options={this.state.FCompanyDropdownData}
                                onValueSelect={this.onSelectFreightCompany}
                                AutocompleteOnChange={this.FreightCompanyAutoComplete}
                                aPICallRequired={true}
                                defaultValue={this.state.FreightCompany}
                                PrefixMinLenght={0}
                                key={this.state.FreightCompany}
                                label={t('DockManagement.Freight_Company')}
                                disabled={this.state.DockStatusID === -1 || this.state.DockStatusID === 0 ? false : true}
                            />
                            <SearchOutlined className="Icon_Align" />
                            {/* <span className="required-label"></span> */}
                    {/* </div>  */}
                    {/* </Col> */}
                    {/* <Col className="gutter-row" span={6}> */}
                    {/* <div className="divFlex"> */}
                    {/* <Autocomplete
                                options={this.state.VTypeDropdownData}
                                onValueSelect={this.onSelectVType}
                                AutocompleteOnChange={this.VTypeAutoComplete}
                                aPICallRequired={true}
                                defaultValue={this.state.VehicleType}
                                PrefixMinLenght={0}
                                key={this.state.VehicleType}
                                label={t('DockManagement.Vehicle_Type')}
                                disabled={this.state.DockStatusID === -1 || this.state.DockStatusID === 0 ? false : true}
                            /><SearchOutlined className="Icon_Align" /> */}
                    {/* <span className="required-label"></span> */}
                    {/* </div> */}
                    {/* </Col> */}
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                autoComplete="off"
                                name="VehicleRegNo"
                                maxLength={15}
                                onChange={this.handleChange}
                                value={this.state.VehicleRegNo}
                                disabled={this.state.DockStatusID === -1 || this.state.DockStatusID === 0 ? false : true}
                            />
                            <label>{t('DockManagement.Vehicle_Reg_No')}</label>
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className='gutter-row' span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.VehicleTypeDropDownData}
                                defaultValue={this.state.VehicleType}
                                onValueSelect={this.onSelectVehicleType}
                                AutocompleteOnChange={this.VehicleTypeAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.VehicleType}
                                label={t('DockManagement.Vehicle_Type')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                autoComplete="off"
                                name="Drivercontactno"
                                maxLength={16}
                                onChange={this.handleChange}
                                value={this.state.Drivercontactno}
                                disabled={this.state.DockStatusID === -1 || this.state.DockStatusID === 0 ? false : true}
                            />
                            <label>{t('DockManagement.Drivercontactno')}</label>
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    {
                    (this.state.DockStatusID === 0 || this.state.DockStatusID === 7)
                    //  && this.state.IsWeightRequired === "1"
                      ?
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input type="text" required
                                    autoComplete="off"
                                    name="VehicleWeight"
                                    // key="VehicleWeight"
                                    maxLength={10}
                                    onChange={this.handleChange}
                                    // value={this.state.VehicleWeight}
                                    // disabled={this.state.DockStatusID === -1 || this.state.DockStatusID === 0 ? false : true}
                                />
                                <label>{t('InboundDetails.Vehicle_Weight')}</label>
                                <span className="required-label"></span>
                            </div>
                        </Col> : <></>
                    }
                    {/* {
                        this.state.DockStatusID === 1 && this.state.IsWeightRequired === "0" ?
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.DockDropdownData}
                                    onValueSelect={this.onSelectDocks}
                                    AutocompleteOnChange={this.DocksAutoComplete}
                                    defaultValue={this.state.DockName}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.DockName}
                                    label={t('DockManagement.Dock')}
                                    // disabled={true}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        : <Col span={6}></Col>
                    } */}
                    {/* <Col className="gutter-row button-alignment" span={6}>
                        {
                            this.state.DockStatusID === -1 ?
                                <>
                                    <Button onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('DockManagement.GateIn')}</Button>
                                    <Button onClick={() => this.Clear()}>{t('DockManagement.Clear')}<ClearOutlined /></Button>
                                </>
                                :
                                this.state.DockStatusID === 0 ?
                                    <>
                                        <Button onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('DockManagement.DockIn')}</Button>
                                        <Button onClick={() => this.Clear()}>{t('DockManagement.Clear')}<ClearOutlined /></Button>
                                    </>
                                    :
                                    <></>
                        }

                    </Col> */}
                </Row>
                <Row gutter={16}>
                    <Col className="gutter-row button-alignment" span={24}>
                        {
                            this.state.DockStatusID === 0 ?
                                <Button onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('InboundDetails.GateIn')}</Button>
                                :
                                // (this.state.DockStatusID === 7 || this.state.DockStatusID === 1) && this.state.IsWeightRequired === "1" ?
                                //     <Button onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('DockManagement.Save_Weight')}</Button>
                                //     :
                                    // this.state.DockStatusID === 1 ?
                                    //     <Button onClick={() => this.SaveUpdateReceivingDockManagement()}>{t('InboundDetails.DockIn')}</Button>
                                    //     :
                                        // this.state.DockStatusID === 2 || this.state.DockStatusID === 3 ?
                                        //     <Button onClick={() => this.EditDock1()}>{t('InboundDetails.DockOut')}</Button>
                                        //     :
                                            this.state.DockStatusID === 7 ?
                                                <Button onClick={() => this.EditDock1()}>{t('InboundDetails.GateOut')}</Button>
                                                :
                                                <></>
                        }
                    </Col>
                </Row>
                {
                    tableData.length !== 0 ? tableData[0].DockStatusID !== -1 ?
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    className='Table_Scroll'
                                    rowKey="Invoice"
                                    columns={this.ReceivingDocksColumns}
                                    dataSource={tableData}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: tableData !== undefined ? tableData.length <= 25 ? true : false : true
                                    }}
                                />
                                {/* <Table rowKey="Invoice" columns={this.ReceivingDocksColumns} dataSource={ReceivingDockData} onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}}  /> */}
                            </Col>
                        </Row>
                        : <></> : <></>
                }
            </div>
        );
    }
}
export default withTranslation()(ReceivingDockComponent)