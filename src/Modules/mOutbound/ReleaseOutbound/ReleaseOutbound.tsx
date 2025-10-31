import { Layout, Row, Col, Button, Table, Pagination, Card, Modal } from 'antd';
import { SearchOutlined, SwapOutlined } from '@ant-design/icons';
import React, { MouseEventHandler } from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData, IOutboundRelease } from './ReleaseOutboundUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { ReleaseOutboundStoreCreation } from './ReleaseoutboundStore.store';
import outbound from './../../../Assets/Images/release.svg';
import { observer } from 'mobx-react';
// import { Link } from 'react-router-dom';
import { ReleaseOBDItemsEntityObject } from './../ReleaseOBDItems/ReleaseOBDItemsUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { ReleaseOBDItemsStoreCreation } from '../ReleaseOBDItems/ReleaseOBDItemsStore.store';
import { ReleaseOBDItemsService } from '../ReleaseOBDItems/ReleaseOBDItemsService.service';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { Link } from 'react-router-dom';
const { Content } = Layout;


@observer
class ReleaseOutbound extends React.Component<any, IOutboundRelease>{
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    ReleaseOBDItemsServiceobj: ReleaseOBDItemsService;
    columns: any = [];
    data: any = [];
    OBDNumbersEntityObject: any = [];
    TenantEntityObject: any = [];
    ReleaseOBDEntityObject: any = [];
    ReleaseOutboundColumns: any = [];
    UserInfo: UserInfoEntity;
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.ReleaseOBDItemsServiceobj = new ReleaseOBDItemsService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantDropdownData: [],
            OBDNumberDropdownData: [],
            DockDropdownData: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            TenantID: 0,
            TenantName: '',
            OutBoundID: 0,
            OBDNumber: '',
            PageSize: 25,
            PageIndex: 1,
            visible:false,
            ReleaseOBDItemsData:[],
            DeliveryStatusID:0,
            SelecteRowsValues:[],
            DockID: 0,
            DockNo: '',
            Suggestion: '',
            OBDID:0,
            selKeys: [],
            DeliveryQty:0
        }

        this.columns = [
            // { title: `${this.props.t('CycleCountList.S_No')}`, dataIndex: 'SNO',  render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('ReleaseOutbound.Tenant')}`, dataIndex: 'CompanyName' },
            
            { title: "Customer", dataIndex: 'CustomerName' },
            { title: "Warehouse", dataIndex: 'WHCode' },
            { title: "SONumber", dataIndex: 'SONumber' },
            { title: `${this.props.t('ReleaseOutbound.OBD_Numbers')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('ReleaseOutbound.OBD_Date')}`, dataIndex: 'OBDDate' },
            { title: `${this.props.t('ReleaseOutbound.Total_Qty')}`, dataIndex: 'SOQty', align: 'right' },
            { title: `${this.props.t('ReleaseOutbound.Total_Line_Items')}`, dataIndex: 'TotalLineItems' , align: 'right'},
            { title: `${this.props.t('ReleaseOutbound.Release_Qty')}`, dataIndex: 'ReleaseQty', align: 'right' },
            {
                title: `${this.props.t('ReleaseOutbound.Release')}`,
                dataIndex: '',
                render: (text: any, record: any, index: any) =>
                    <Link target="_blank" to={`${`/Outbound/ReleaseOutboundSKU`}/${record.OutboundID}`}>
                    {/* <span className="Icons" onClick={() => this.showModal(record.OutboundID)}> */}
                        <img src={outbound} alt="outbound" />
                    {/* </span> */}
                 </Link>
            },
        ];
        this.ReleaseOutboundColumns = [
            { title: `${this.props.t('ReleaseOutboundSKU.So_Number')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('ReleaseOutboundSKU.Line_Number')}`, dataIndex: 'LineNumber', align: 'right' },
            { title: `${this.props.t('ReleaseOutboundSKU.SKU')}`, dataIndex: 'MCode',width:250,
            render: (text: any, record: any) => {
                return (
                    <div style={{ display: 'flex' }}>
                        <span>{text}</span>
                        {record.SOQuantity > record.AvailableQty ? <span className="Notify"></span>:""}
                    </div>
                )
            } },
            { title: `${this.props.t('ReleaseOutboundSKU.Total_UoM_Qty')}`, dataIndex: 'UOM' , align: 'center'},
            { title: `${this.props.t('ReleaseOutboundSKU.SO_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
            { title: `${this.props.t('ReleaseOutboundSKU.Available_Qty')}`, dataIndex: 'AvailableQty' , align: 'right'},
            { title: `${this.props.t('ReleaseOutboundSKU.Pending_Qty')}`, dataIndex: '', align: 'right',
                render: (text: any, record: any, index: any) =>
                <span >
                    {record.PendingDeliveryQty} / {record.SOQuantity}
                </span>
            },
            {
                title: `${this.props.t('ReleaseOutboundSKU.Delivery_Qty')}`,
                dataIndex: 'DeliveryQty',  align: 'right',
                render: (text: any, record: any) =>
                    <input type='text'  value={text} className='table_input_text' onChange={(e) => { this.handleChangeQty(e, record) }} />
                //render:(text:any) =>    <input type='number' defaultValue={text} className='table_input_text'/> 
            },
            // { title: `${this.props.t('ReleaseOutboundSKU.Unit_Vol_CBM')}`, dataIndex: 'VolumeInCBM' },
            // { title: `${this.props.t('ReleaseOutboundSKU.Unit_Weight_KG')}`, dataIndex: 'MWeight' },
            { title: `${this.props.t('ReleaseOutboundSKU.Total_Vol_CBM')}`, dataIndex: 'Volume', align: 'right' },
            { title: `${this.props.t('ReleaseOutboundSKU.Total_Weight_KG')}`, dataIndex: 'Weight' , align: 'right'},
        ];
        this.handleOk = () => {
            this.setState({
                visible: false,
                sticky_show: false,
                DockID:0,
                DockNo:''
            });
        };

        this.handleCancel = () => {
            this.setState({
                visible: false,
                sticky_show: false,
                DockID:0,
                DockNo:''
            });
        };
    }
    RegenerateSuggestionOnCheck(e: any, record: any) {
         
        if (record.DeliveryQty === 0 || record.DeliveryQty === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_MoreThan_Zero')}`);
            return false;
        }
        let obj: any = [];
        obj = this.state.SelecteRowsValues;
        if (e.target.checked) {
            obj.push({
                "AvailableQty": record.AvailableQty,
                "ChildKitQuantity": record.ChildKitQuantity,
                "DeliveryQty": record.DeliveryQty,
                "DeliveryStatusID": record.DeliveryStatusID,
                "DispatchQty": record.DispatchQty,
                "Ischild": record.Ischild,
                "KitPlannerID": record.KitPlannerID,
                "LineNumber": record.LineNumber,
                "MCode": record.MCode,
                "MDescription": record.MDescription,
                "MWeight": record.MWeight,
                "OBDDate": record.OBDDate,
                "OBDNumber": record.OBDNumber,
                "OutboundID": record.OutboundID,
                "PendingDelivery": record.PendingDeliveryQty,
                "RevertQty": record.RevertQty,
                "SODate": record.SODate,
                "SODetailsID": record.SODetailsID,
                "SONumber": record.SONumber,
                "SOQuantity": record.SOQuantity,
                "Volume": record.Volume,
                "VolumeInCBM": record.VolumeInCBM,
                "Weight": record.Weight,

            })
        }
        else {
            var index3 = obj.findIndex((item: any) => item.LineNumber === record.LineNumber);
            if (index3 > -1) {
                obj.splice(index3, 1);
            }
        }
        this.setState({ SelecteRowsValues: obj, sticky_show: false });
        this.forceUpdate();
    }
    showModal = async (OutboundID: any) => {
         
        this.setState({
            visible: true,
            sticky_show: false,
            ReleaseOBDItemsData: [],
            OBDID:OutboundID
        });
        let ReleaseOBDItemsEntityObject: ReleaseOBDItemsEntityObject = {
            AccountID: this.UserInfo.AccountID,
            OutboundID: OutboundID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID

        };
        var getData: any = await ReleaseOBDItemsStoreCreation.getReleaseOBDItemsStore(ReleaseOBDItemsEntityObject);
         
        if (getData.length) {
            var RowKeys = getData.map((data: any) => data.SODetailsID).reduce((cur: any, prev: any) => {
                cur = [...cur, prev]
                return cur
            }, []);
            this.setState({ selKeys: RowKeys, SelecteRowsValues: getData })
            if (getData[0].Error) {
                this.stickyText(true, 'error', 'Error', getData[0].Error);
                return false;
            }
            else if (getData[0].DeliveryStatusID > 1) {
                this.setState({ DeliveryStatusID: 0, ReleaseOBDItemsData: getData })
            }
            else {
                this.setState({ DeliveryStatusID: 1, ReleaseOBDItemsData: getData })
            }
            let SugestionsEntityObject = {
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID
            };
            var getData1: any = await this.ReleaseOBDItemsServiceobj.ReleaseOutboundSugessionsService(SugestionsEntityObject);
             
            if (getData1.status === 200) {
                var result = getData1.data.entityObject.result;
                this.setState({ Suggestion: result })
            }
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }
    }
    clear_popup = () => {
        this.setState({
            visible: true,
            sticky_show: false,
        });
    };
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TenantDropdownData: [],
            OBDNumberDropdownData: [],
        })
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", OutBoundID: 0, OBDNumber: "" })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "accountID": this.UserInfo.AccountID,
            "Prefix": prefix,
            "userid":this.UserInfo.UserID,
            "tenantID":this.UserInfo.TenantID
        }
        const res: any = await this.DropdownServiceobj.getTenantDropdown_Account_User_Tenant_Service(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result);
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

    OBDNumbersAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ OutBoundID: 0, OBDNumber: "" })
        }
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOutbound_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.OBDNumbersEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "TenantId": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetLoadOBDNumbersDropDownService(this.OBDNumbersEntityObject);
        var getData = JSON.parse(res.data.result).Table;
         
        var tempData = [];
        if (res.status === 200) {
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOutbound_StickyMsg.NoData')}`);
                return false;
            }
            else {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].OutBoundID, value: getData[i].OBDNumber })
                }
            }
        }
        this.setState({ OBDNumberDropdownData: tempData, sticky_show: false });
    }

    onSelectOBDNumbers = (data: IKeyValueData[]) => {
        this.setState({ OutBoundID: data[0].key, OBDNumber: data[0].value })
    }
    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockNo: "", DockDropdownData: [], sticky_show: false })
        }
        var DockEntityObject = {
            "OutboundID": this.state.OBDID,
            "IsOutbound": 1
        }
        const res: any = await this.DropdownServiceobj.GetLoadOBDNumbersDropDownService(DockEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockNo })
            }
        }
        this.setState({ DockDropdownData: tempData });
    }
    onSelectDocks = (data: IKeyValueData[]) => {
        this.setState({ DockID: data[0].key, DockNo: data[0].value, DockDropdownData: [], sticky_show: false })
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
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }
    handleChangeQty(e: any, record: any) {
        const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        var DeliveryQty = (e.target.value);
        var ReleaseOBDItemsDataTemp = this.state.ReleaseOBDItemsData
        var SelecteRowsValuesTemp = this.state.SelecteRowsValues
        if (e.target.value === "0") {
            let tempData = Object.assign([], this.state.ReleaseOBDItemsData)
            let index = tempData.findIndex((data: any) => data.SODetailsID === record.SODetailsID)
            tempData[index].DeliveryQty = e.target.value
            this.setState({ ...this.state, DeliveryQty: e.target.value, sticky_show: false, ReleaseOBDItemsData: tempData });
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            if (record.PendingDeliveryQty < Number(DeliveryQty)) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`);
                this.setState({ SelecteRowsValues: SelecteRowsValuesTemp });
            }
            else {
                let tempData = Object.assign([], this.state.ReleaseOBDItemsData)
                let index = tempData.findIndex((data: any) => data.SODetailsID === record.SODetailsID)
                tempData[index].DeliveryQty = e.target.value
                this.setState({ ...this.state, DeliveryQty: e.target.value, sticky_show: false, ReleaseOBDItemsData: tempData });
            }
        }
        else if (!re.test(e.target.value)) {
            this.setState({ SelecteRowsValues: SelecteRowsValuesTemp });
        }
        else if (e.target.value !== "") {
            if (DeliveryQty < 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_MoreThan_Zero')}`);
                return false;
            }
            else {
                var index1 = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
                ReleaseOBDItemsDataTemp[index1].DeliveryQty = DeliveryQty;
                this.setState({ ReleaseOBDItemsData: ReleaseOBDItemsDataTemp, sticky_show: false });

                var indexx = SelecteRowsValuesTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
                if (indexx > -1) {
                    SelecteRowsValuesTemp[indexx].DeliveryQty = DeliveryQty;
                    this.setState({ SelecteRowsValues: SelecteRowsValuesTemp, sticky_show: false });
                }
            }
        }
        else {
            let index1 = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
            ReleaseOBDItemsDataTemp[index1].DeliveryQty = "";
            this.setState({ ReleaseOBDItemsData: ReleaseOBDItemsDataTemp, sticky_show: false })

            var index2 = SelecteRowsValuesTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
            if (index2 > -1) {
                SelecteRowsValuesTemp[index2].DeliveryQty = DeliveryQty;
                this.setState({ SelecteRowsValues: SelecteRowsValuesTemp, sticky_show: false });
            }
        }
    }
    RegenerateSuggetions = async () => {
         
        if (!this.state.SelecteRowsValues.length) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_select_atleast_one_SKU')}`);
            return false;
        }
        for (var i = 0; i < this.state.SelecteRowsValues.length; i++) {
            //var DeliveryQty = this.state.SelecteRowsValues[i].DeliveryQty !== undefined || this.state.SelecteRowsValues[i].DeliveryQty !== null || this.state.SelecteRowsValues[i].DeliveryQty !== "" ? this.state.SelecteRowsValues[i].DeliveryQty : 0
            var DeliveryQty = this.state.SelecteRowsValues[i].DeliveryQty === undefined || this.state.SelecteRowsValues[i].DeliveryQty === null || this.state.SelecteRowsValues[i].DeliveryQty === "" ? 0 : this.state.SelecteRowsValues[i].DeliveryQty
            if (DeliveryQty <= 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_enter_Delivery_Quantity')}`);
                return false;
            }
        }
        if (this.state.DockID === 0 || this.state.DockID === undefined || this.state.DockID === null) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_select_Dock')}`);
            return false;
        }
        // encryption
        var encryptedText = AesEncryption.encrypt(this.state.SelecteRowsValues);

        var RegenerateSuggetionsEntityObject =
        {
            "OutBoundID": this.state.OBDID,
            "UserID": this.UserInfo.UserID,
            "DockID": this.state.DockID,
            "DataJson": encryptedText,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        //return false;
        const res: any = await this.ReleaseOBDItemsServiceobj.RegenerateSuggetionsService(RegenerateSuggetionsEntityObject);
        if (res.status === 200) {
            var tempData = JSON.parse(res.data.entityObject.result);
            if (tempData[0].N === -5) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Stock_not_available')}`);
                return false;
            }
            else if (tempData[0].N === -10) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.PGI_already_done')}`);
                return false;
            }
            else if (tempData[0].N === 6) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Location_is_Blocked_for_CC')}`);
                return false;
            }
            else if (tempData[0].N === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.This_OBD_is_already_in_Queue')}`);
            }
            else {
                this.stickyText(true, 'success', 'Success', `${this.props.t('ReleaseOBDItems_StickyMsg.OBD_SKU_Released_Successfully')}`);
            }
        }
        setTimeout(() => {  
            //window.location.reload();
            this.componentDidMount();
        }, 2000)
    }
    onChangePagination = (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.ReleaseOBDEntityObject =
        {
            "obdNumber": this.state.OBDNumber,
            "accountID_New": this.UserInfo.AccountID,
            "TenantId": this.state.TenantID,
            "userID_New": this.UserInfo.UserID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "PageIndex": page,
            "PageSize": PageSize,
        };
        ReleaseOutboundStoreCreation.getReleaseOBDStore(this.ReleaseOBDEntityObject);
    };
    async GetData() {
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOutbound_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.ReleaseOBDEntityObject =
        {
            "obdNumber": this.state.OBDNumber,
            "accountID_New": this.UserInfo.AccountID,
            "TenantId": this.state.TenantID,
            "userID_New": this.UserInfo.UserID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "pageIndex": 1,
            "pageSize": 25
        };
        const ReleaseOutboundData: any = await ReleaseOutboundStoreCreation.getReleaseOBDStore(this.ReleaseOBDEntityObject);
        if (ReleaseOutboundData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOutbound_StickyMsg.NoData')}`);
        }
    }
    componentDidMount() {
        this.setState({
            visible:false,
            DockID:0,
            DockNo:'',
            sticky_show:false
        })
        document.title = "FalconWMS - Release Outbound";
        this.ReleaseOBDEntityObject =
        {
            "obdNumber": "",
            "accountID_New": this.UserInfo.AccountID,
            "tenantID_New": this.UserInfo.TenantID,
            "userID_New": this.UserInfo.UserID,
            "userTypeID_New": this.UserInfo.UserTypeID,
            "pageIndex": 1,
            "pageSize": 25
        };
        ReleaseOutboundStoreCreation.getReleaseOBDStore(this.ReleaseOBDEntityObject);
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false, visible: false })
    }
    rowSelection = {
        onChange: (selectedRowKeys: React.Key[], selectedRows: any[]) => {
            if (selectedRowKeys.length === 0) {
                this.setState({ selKeys: [], SelecteRowsValues: [], sticky_show: false })
            }
            else {
                this.setState({ SelecteRowsValues: selectedRows, selKeys: selectedRowKeys, sticky_show: false })
            }
        },
    }
    public render() {
        const pageSizeOptions = ['25', '50', '75', '100'];
        const { ReleaseOutboundData, TotalRecords } = ReleaseOutboundStoreCreation;
        const { t } = this.props;
        const { ReleaseOBDItemsData } = this.state;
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
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={9}></Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            defaultValue={this.state.TenantName}
                                            onValueSelect={this.onSelectTenant}
                                            AutocompleteOnChange={this.TenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TenantName}
                                            label={t('ReleaseOutbound.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OBDNumberDropdownData}
                                            defaultValue={this.state.OBDNumber}
                                            onValueSelect={this.onSelectOBDNumbers}
                                            AutocompleteOnChange={this.OBDNumbersAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.OBDNumber}
                                            label={t('ReleaseOutbound.OBD_Numbers')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={3}>
                                    <Button onClick={() => this.GetData()}>{t('ReleaseOutbound.Search')} <SearchOutlined /></Button>
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        className="table-striped-rows"
                                        columns={this.columns}
                                        dataSource={ReleaseOutboundData}
                                        pagination={false}
                                    />
                                    {/* <Table columns={this.columns} dataSource={ReleaseOutboundData} onChange={onChange} pagination={{defaultPageSize: 10, hideOnSinglePage: true}} /> */}
                                </Col>
                            </Row>
                            {
                                TotalRecords < 25 ? "" :
                                    <Pagination
                                        total={TotalRecords}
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

                    <Modal
                        visible={this.state.visible}
                        title={t('ReleaseOutbound.Release')}
                        onOk={this.handleOk}
                        onCancel={this.handleCancel}
                        className='ReleaseOutboundModal HideFooterModal'
                        footer={[ ]}
                    >
                        <Row gutter={16}>
                            <Col className="gutter-row" span={8}>
                                <span><h5><b>{t('ReleaseOutboundSKU.Total_Vol_CBM_header')}{ReleaseOBDItemsData.length ? ReleaseOBDItemsData[0].VolumeInCBM : ''}</b></h5></span>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <span><h5><b>{t('ReleaseOutboundSKU.Total_Weight_KG_header')}{ReleaseOBDItemsData.length ? ReleaseOBDItemsData[0].MWeight : ''}</b></h5></span>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <span><h5><b>{t('ReleaseOutboundSKU.Suggestion')}{this.state.Suggestion}</b></h5></span>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={24} className='Table_Scroll'>
                                <Table
                                    rowKey="SODetailsID"
                                    columns={this.ReleaseOutboundColumns}
                                    dataSource={ReleaseOBDItemsData}
                                    className='ReleaseOBDItemsTable Table_Scroll'
                                    rowSelection={{
                                        selections: true,
                                        selectedRowKeys: this.state.selKeys,
                                        ...this.rowSelection,
                                    }}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: ReleaseOBDItemsData !== undefined ? ReleaseOBDItemsData.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row button-alignment" span={12}></Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.DockDropdownData}
                                        defaultValue={this.state.DockNo}
                                        onValueSelect={this.onSelectDocks}
                                        AutocompleteOnChange={this.DocksAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.DockNo}
                                        label={t('ReleaseOutboundSKU.Dock')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <Button onClick={() => this.RegenerateSuggetions()}>{t('ReleaseOutboundSKU.Release_Outbound')}<SwapOutlined></SwapOutlined></Button>
                            </Col>
                        </Row>
                    </Modal>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(ReleaseOutbound)