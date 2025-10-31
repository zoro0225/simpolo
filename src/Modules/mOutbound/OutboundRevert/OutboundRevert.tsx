import { Button, Col, Row, Layout, Table, Select, Modal, Card, Pagination } from 'antd';
import { SearchOutlined, CloseOutlined, CalendarOutlined } from '@ant-design/icons';
import { OutboundRevertStoreCreation } from './OutboundRevertStore.store';
import React, { MouseEventHandler } from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData, IOutboundRevert } from './OutboundRevertUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundRevertService } from './OutboundRevertService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { OBDRevertListEntityObject } from "./OutboundRevertUtils"
import AlertConfirmationComponent from "../../../common/ConfirmationAlert/ConfirmationAlert";
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;
const { Option } = Select


@observer
class OutboundRevert extends React.Component<any, IOutboundRevert> {
    Service: Service;
    OutboundRevertServiceobj: OutboundRevertService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    OBDRevertListEntityObject: any = [];
    SetRevertOBDEntityObject: any = [];
    Picking_Revert_Columns: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.OutboundRevertServiceobj = new OutboundRevertService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            PageSize: 25,
            PageIndex: 1,
            StatusID: 0,
            CategoryID: 0,
            FromDate: '',
            ToDate: '',
            SearchText: '',
            show: false,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            loading: false,
            visible: false,
            Line: 0,
            Part_Number: 0,
            SO: 0,
            UOM: "",
            Order_Qty: 0,
            Location: 0,
            Pallet: 0,
            Assigned_Qty: 0,
            AssignedID: 0,
            Batch_No: 0,
            Mfg_Date: "",
            Exp_Date: "",
            MRP: 0,
            Serial_No: 0,
            Project_Ref_No: 0,
            Picked_Qty: 0,
            RTypeID: 0,
            RevertQty: 0,
            RevertStatus: '',
            DeliveryDocDate: "",
            AlertConfirmationShow: false,
            AlertMessage: "",
            AlertMessageTitle: "",
            AlertConfirmationShow1: false,
            AlertMessage1: "",
            AlertMessageTitle1: "",
            DeliveryStatusId: 0,
            OutboundId: 0,
            OBDNumber: "",
            DeliveryStatusTypeID: 0,
            TableData: [],
            SODetailsid: 0,
            HUSize: 0,
            BatchNo: "",
            MfgDate: "",
            ExpDate: "",
            SerialNo: "",
            ProjectRefNo: "",
            ReasonID: 0,
            DeliveryTypeID: 0,
            Picking_Revert_Columns:[]
        }
        this.columns = [
            { title: `${this.props.t('OutboundRevert.Delv_Doc_No')}`, dataIndex: 'OBDNumber', },
            { title: `${this.props.t('OutboundRevert.Tenant_Code')}`, dataIndex: 'Tenant' },
            { title: `${this.props.t('OutboundRevert.Customer_Code')}`, dataIndex: 'Customer' },
            { title: `${this.props.t('OutboundRevert.WH_Code')}`, dataIndex: 'Warehouse' },
            { title: `${this.props.t('OutboundRevert.Delv_Doc_Date')}`, dataIndex: 'DeliveryDocDate' },
            {
                title: `${this.props.t('OutboundRevert.So_Number')}`, dataIndex: 'SONumber',
                render: (text: any, record: any, index: any) => {
                    const ar: any = text?.split(',');
                    return (
                        <span>
                            {
                                ar?.length ? ar?.map((a: any) => <li>{a}</li>) : <></>
                            }
                        </span>
                    )
                }
            },
            { title: `${this.props.t('OutboundRevert.Status')}`, dataIndex: 'Status' },
            { title: `${this.props.t('OutboundRevert.OBD_Qty')}`, dataIndex: 'SOQty', align: 'right' },
            { title: `${this.props.t('OutboundRevert.Released_Qty')}`, dataIndex: 'OBDQty', align: 'right' },
            { title: `${this.props.t('OutboundRevert.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
            { title: `${this.props.t('OutboundRevert.Sorting_Qty')}`, dataIndex: 'SortingQty', align: 'right' },
            { title: `${this.props.t('OutboundRevert.PGI_Qty')}`, dataIndex: 'PGIQty', align: 'right' },
            { title: `${this.props.t('OutboundRevert.Loaded_Qty')}`, dataIndex: 'LoadedQty', align: 'right' },
            {
                title: `${this.props.t('OutboundRevert.Action')}`,
                dataIndex: 'RevertStatus',
                render: (text: any, record: any, index: any) =>
                    <span className='displayFlex'>
                        <Button onClick={() => this.AlertConfirmationShow(record)}>{text}</Button> &nbsp;
                    </span>
            },
            // {
            //     title: `${this.props.t('OutboundRevert.Line_Action')}`,
            //     dataIndex: '',
            //     // fixed: 'right',
            //     render: (text: any, record: any, index: any) =>
            //         <span className='displayFlex'>
            //             {record.DeliveryStatusID > 1 && record.RevertStatus !== "Revert PGI" ? <Button onClick={() => this.showModal(record)}>Line Item Revert</Button> : ''}
            //         </span>
            // }
        ];
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false, sticky_show: false });
            }, 3000);
        };
        this.handleCancel = () => {
            this.setState({
                visible: false, sticky_show: false, RevertQty: 0, RTypeID: 0
            });
        };
    }
    setColumns = () => {
        this.setState({
            Picking_Revert_Columns :[
                { title: `${this.props.t('OutboundRevert.Line')}`, dataIndex: 'LineNumber', align: 'right' },
                { title: `${this.props.t('OutboundRevert.SKU')}`, dataIndex: 'MCode' },
                { title: `${this.props.t('OutboundRevert.SO')}`, dataIndex: 'SONumber' },
                { title: `${this.props.t('OutboundRevert.UoM')}`, dataIndex: 'UoM' },
                { title: `${this.props.t('OutboundRevert.Order_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
                // { title: `${this.props.t('OutboundRevert.Location')}`, dataIndex: 'DisplayLocationCode' },
                // { title: `${this.props.t('OutboundRevert.Pallet')}`, dataIndex: 'CartonCode' },
                { title: `${this.props.t('OutboundRevert.Assigned_Qty')}`, dataIndex: 'AssignedQuantity', align: 'right' },
                // { title: `${this.props.t('OutboundRevert.HU')}`, dataIndex: '' },
                { title: `${this.props.t('OutboundRevert.Batch_No')}`, dataIndex: 'BatchNo' },
                { title: `${this.props.t('OutboundRevert.Mfg_Date')}`, dataIndex: 'MfgDate' },
                { title: `${this.props.t('OutboundRevert.Exp_Date')}`, dataIndex: 'ExpDate' },
                { title: `${this.props.t('OutboundRevert.MRP')}`, dataIndex: 'MRP', align: 'right' },
                { title: `${this.props.t('OutboundRevert.Serial_No')}`, dataIndex: 'SerialNo' },
                { title: `${this.props.t('OutboundRevert.Project_Ref_No')}`, dataIndex: 'ProjectRefNo' },
                { title: `${this.props.t('OutboundRevert.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' },
                // {
                //     title: `${this.props.t('OutboundRevert.Reason')}`,
                //     dataIndex: 'PGIQty',
                //     // fixed:'right',
                //     render: (text: any, record: any) => <Select value={record.ReasonType === null || record.ReasonType === undefined || record.ReasonType === '' ? 'Select Reason' : record.ReasonType} onChange={(event) => this.ReasonTypeID(event, record)} >
                //         <Option value="1">Damaged</Option>
                //         {/* <Option value="2">OBD Revert</Option> */}
                //         <Option value="3">Release Revert</Option>
                //         <Option value="4">PGI Revert</Option>
                //     </Select>
                // },
                {
                    title: 'RevertQty.',
                    dataIndex: '',
                    // fixed:'right',
                    render: (text: any, record: any) =>
                        <input type='text' min="0"
                            value={record.RevertQty === 0 || record.RevertQty === null || record.RevertQty === undefined || record.RevertQty === '' ? '' : record.RevertQty}
                            // defaultValue={this.state.RevertQty}
                            onKeyPress={(e) => this.PreventNagatives(e)}
                            onChange={(event) => this.RevertQty(event, record)}
                            className='table_input_text'
                        />
                },
                // {
                //     title: `${this.props.t('OutboundRevert.RevertQty')}`,
                //     dataIndex: 'RevertQty',
                //     // fixed:'right',
                //     render: (text: any) => 
                //     <input type='number' min="0.01" defaultValue={this.state.RevertQty} onKeyPress={(e) => this.PreventNagatives(e)}
                //             onChange={(event) => this.RevertQty(event)} className='table_input_text'
                //         />
                // },
                {
                    title: '',
                    dataIndex: 'RevertStatus',
                    align: 'center',
                    // fixed:'right',
                    render: (text: any, record: any, index: any) =>
                        <span className='displayFlex'>
                            {/* <Button onClick={() => this.SetRevertOBD(record)}>{text}</Button> &nbsp;
                        {record.DeliveryStatusID === 2 ? <SyncOutlined /> : ''} */}
                            {/* <Tooltip  title={'Revert Picking'}> */}
                            <Button onClick={() => this.AlertRevertbackShow(record)} >Revert</Button>
                            {/* </Tooltip> */}

                        </span>
                },
            ]
        })
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
        })
    }
    ReasonTypeID = (event: any, e: any) => {
        var ID = Number(event);
        var ReasonType: string = "";
        if (ID === 1) {
            ReasonType = 'Damaged';
        }
        if (ID === 2) {
            ReasonType = 'OBD Revert';
        }
        if (ID === 3) {
            ReasonType = 'Release Revert';
        }
        if (ID === 4) {
            ReasonType = 'PGI Revert';
        }
        var tempData = Object.assign([], this.state.TableData)
        let index = tempData.findIndex((data: any) => data.RowID === e.RowID)

        tempData[index].ReasonID = Number(event);
        tempData[index].ReasonType = ReasonType

        this.setState({ sticky_show: false, TableData: tempData })
    }
    // RevertQty = (e: any) => {
    //     this.setState({ RevertQty: Number(e.target.value),sticky_show:false })
    // }
    RevertQty = (e: any, record: any) => {
        var tempData = Object.assign([], this.state.TableData)
        let index = tempData.findIndex((data: any) => data.AssignedID === record.AssignedID)
        var RevertQty = e.target.value;
        var RevertStatus = tempData[0].RevertStatus;
        const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        if (e.target.value === "0") {
            tempData[index].RevertQty = "0";
            this.setState({ ...this.state, RevertQty: 0, TableData: tempData, sticky_show: false });
        }
        else if (e.target.value === "" || re.test(e.target.value)) {
            const Max = Math.max(tempData[index].AssignedQuantity, tempData[index].PickedQty, tempData[index].SOQuantity)
            // if(RevertStatus === "Release In Process" && tempData[index].AssignedQuantity < Number(e.target.value)) {
            //     tempData[index].RevertQty = RevertQty;
            //     this.setState({ ...this.state, TableData: tempData});
            //     this.stickyText(true, 'warning', 'warning', "Quantity Exceeded");//`${this.props.t('OutboundRevert_StickyMsg.No_Data_Found')}`);
            // }
            // else if(tempData[index].PickedQty !== null && tempData[index].PickedQty < Number(e.target.value)) {
            //     tempData[index].RevertQty = RevertQty;
            //     this.setState({ ...this.state, TableData: tempData});
            //     this.stickyText(true, 'warning', 'warning', "Quantity Exceeded");//`${this.props.t('OutboundRevert_StickyMsg.No_Data_Found')}`);
            // }
            if (Max < Number(e.target.value)) {
                // tempData[index].RevertQty = RevertQty;
                // this.setState({ ...this.state, TableData: tempData });
                this.stickyText(true, 'warning', 'warning', "Quantity exceeded");//`${this.props.t('OutboundRevert_StickyMsg.No_Data_Found')}`);
                return false
            }
            else {
                tempData[index].RevertQty = e.target.value
                this.setState({ ...this.state, TableData: tempData, sticky_show: false });
            }
        }
        this.setColumns()
    }
    PreventNagatives = (e: any) => {
        if (e.code === 'Minus') {
            e.preventDefault();
            this.setColumns()
        }
    }
    showModal = async (record: any) => {
        this.setState({ ...this.state, RevertQty: 0, sticky_show: false })
        this.OBDRevertListEntityObject = {
            "OutboundId": record.OutboundID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const data: any = await OutboundRevertStoreCreation.GetPickingRevertDataStore(this.OBDRevertListEntityObject);
        if (data.length) {
            this.setState({
                Line: record.LineNumber,
                Part_Number: record.MCode,
                SO: record.SONumber,
                UOM: record.UoM,
                Order_Qty: record.SOQuantity,
                Location: record.DisplayLocationCode,
                Pallet: record.CartonCode,
                Assigned_Qty: record.AssignedQuantity,
                AssignedID: record.AssignedID,
                Batch_No: record.BatchNo,
                Mfg_Date: record.MfgDate,
                Exp_Date: record.ExpDate,
                MRP: record.MRP,
                Serial_No: record.serialNo,
                Project_Ref_No: record.ProjectRefNo,
                Picked_Qty: record.PickedQty,
                RevertQty: record.PickedQty,
                RevertStatus: record.RevertStatus,
                OBDNumber: record.OBDNumber,
                sticky_show: false,
                visible: true,
                TableData: data
            })
        }
        else {
            this.setState({
                sticky_show: false,
                visible: true,
            })
        }
        this.setColumns()
    };

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", TenantID: 0, TenantName: "", sticky_show: false })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "USERID": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Select_Warehouse')}`);
            return false
        }
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", sticky_show: false })
        }
        this.ClearDropdownData();
        let TenantDataEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(TenantDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData, sticky_show: false });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    DeliveryStatus = (e: any) => {
        var val = Number(e);
        this.setState({ StatusID: val, sticky_show: false })
    }
    Selectcategory(e: any) {
        var val = Number(e);
        this.setState({ CategoryID: val, sticky_show: false })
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
    // async RevertOBD() {
    //     this.OBDRevertListEntityObject =
    //     {
    //         "TenantId": this.state.TenantID,
    //         "WareHouseId": this.state.WarehouseID,
    //         "NoofRecords": 25,
    //         "PageNo": 1,
    //         "StatusID": this.state.StatusID,
    //         "FromDate": this.state.FromDate,
    //         "ToDate": this.state.ToDate,
    //         "CategoryID": this.state.CategoryID,
    //         "SearchText": this.state.SearchText
    //     };

    //     OutboundRevertStoreCreation.getSetRevertOBDService(this.OBDRevertListEntityObject);
    // }
    async GetData() {
        this.setState({ sticky_show: false })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (this.state.CategoryID === null || this.state.CategoryID === undefined || this.state.CategoryID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Select_CategoryID')}`);
            return false;
        }
        if (this.state.SearchText === null || this.state.SearchText === undefined || this.state.SearchText === "") {
            this.stickyText(true, 'warning', 'Warning', "Please enter " + `${this.state.CategoryID === 1 ? "SO Number" : "OBD Number"}`);
            return false;
        }
        this.OBDRevertListEntityObject =
        {
            "fromDate": this.state.FromDate,
            "toDate": this.state.ToDate,
            "searchText": this.state.SearchText,
            "warehouseId": this.state.WarehouseID,
            "noofRecords": 25,
            "tenantID": this.state.TenantID,
            "pageNo": 1,
            "statusId": this.state.StatusID,
            "categoryID": this.state.CategoryID
        };
        const res: any = await OutboundRevertStoreCreation.getOBDRevertListStore(this.OBDRevertListEntityObject);
        if (!res) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.No_Data_Found')}`);
            return false;
        }
        this.setColumns()
    }
    async AlertRevertbackShow(record: any) {
        // if(record.ReasonID ===0|| record.ReasonID === undefined||record.ReasonID === null){
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Select_Reason_for_Revert')}`);
        //     return false;
        // }
        if (Number(record.RevertQty) === 0 || record.RevertQty === undefined || record.RevertQty === null || record.RevertQty === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Please_Enter_valid_Quantity')}`);
            return false;
        }
        // if(record.RevertStatus==="Release In Process"|| record.RevertQty === 0){
        //     if ((Number(record.RevertQty) > Number(record.AssignedQuantity))){
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Revert_should_be_less_than_Assigned_Quantity')}`);
        //     return false;
        //  } 
        // }
        // if((record.RevertStatus!=="Release In Process") && (Number(record.RevertQty)>Number(record.PickedQty))){
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Revert_should_be_less_than_Picked_Quantity')}`);
        //     return false;
        // }
        else {
            this.setState({
                sticky_show: false,
                AlertConfirmationShow1: true,
                AssignedID: record.AssignedID,
                RTypeID:record.ReasonID,
                OutboundId: record.OutboundID,
                SODetailsid: record.SODetailsid,
                RevertQty: record.RevertQty,
                HUSize: record.HUSize,
                BatchNo: record.BatchNo,
                MfgDate: record.MfgDate,
                ExpDate: record.ExpDate,
                SerialNo: record.SerialNo,
                ProjectRefNo: record.ProjectRefNo,
                AlertMessage1: `${this.props.t('OutboundRevert_StickyMsg.Are_you_sure_you_want_to_revert_line_item')}`
            })
        }
    }

    RevertBack = async (alertconfimrevertback: boolean) => {
        this.setState({ AlertConfirmationShow1: false, sticky_show: false })
        if (alertconfimrevertback) {
            let OBDRevertListEntityObject: OBDRevertListEntityObject = {
                "AssignedID": this.state.AssignedID,///need to know the value
                "RevertTypeID": this.state.RTypeID,
                "OutboundID": this.state.OutboundId,
                "RevertQty": this.state.RevertQty,
                //"SODetailsID": this.state.SODetailsid,
                "CreatedBy": this.UserInfo.UserID
            }
            // return false;
            const res: any = await this.OutboundRevertServiceobj.getOBDLinePickRevertService(OBDRevertListEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                //  var ID=Number(getData[0].N)
                if (getData[0].N === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('OutboundRevert_StickyMsg.Revert_Request_Completed')}`);
                    this.setState({ visible: false });
                    setTimeout(() => {
                        this.GetData();
                    }, 3000)
                }
                else if (getData[0].N === -1) {
                    this.stickyText(true, 'error', 'Error', `${this.props.t('OutboundRevert_StickyMsg.Please_Contact_Inventrax_Support_Team')}`);
                    this.setState({ visible: false });
                }
                else {
                    this.stickyText(true, 'error', 'Error', `${this.props.t('OutboundRevert_StickyMsg.Please_Contact_Inventrax_Support_Team')}`);
                }
            }
        }
    }
    async AlertConfirmationShow(record: any) {
        this.setState({
            sticky_show: false,
            DeliveryStatusId: record.DeliveryStatusID,
            OutboundId: record.OutboundID,
            OBDNumber: record.OBDNumber,
            DeliveryTypeID: record.DeliveryTypeID,
            AlertConfirmationShow: true,
            AlertMessage: record.RevertStatus === "Revert PGI" ? `${this.props.t('OutboundRevert_StickyMsg.Are_you_sure_you_want_to_revert_complete_OBD')} ${record.OBDNumber} ?` : `${this.props.t('OutboundRevert_StickyMsg.Are_you_sure_you_want_to_revert_back')} ${record.OBDNumber} ?`
        })
    }
    SetRevertOBD = async (alertconfirmation: boolean) => {
        this.setState({ AlertConfirmationShow: false, sticky_show: false })
        if (alertconfirmation) {
            let SetRevertOBDEntityObject = {
                OBDNumber : this.state.OBDNumber,
                deliveryTypeID:this.state.DeliveryTypeID,
                deliveryStatusID:this.state.DeliveryStatusId,
                outboundID: this.state.OutboundId,
                userID: this.UserInfo.UserID,
            }
            const res: any = await this.OutboundRevertServiceobj.getSetRevertOBDService(SetRevertOBDEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                if (Number(getData) === 1) {
                    this.stickyText(true, 'success', 'Success', `${this.props.t('OutboundRevert_StickyMsg.Revert_Request_Completed')}`);
                    this.setState({ visible: false });
                    setTimeout(()=> {
                        this.GetData();
                    },2000)
                }
                else if (getData === -3) {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundRevert_StickyMsg.Stock_is_not_avaiable_in_Bin_Location')}`);
                }
                else {
                    this.stickyText(true, 'warning', 'Warning', "Error while revert outbound");
                }
            }
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Revert Outbound";
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    onChangePagination = async(page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.OBDRevertListEntityObject =
        {
            "fromDate": this.state.FromDate,
            "toDate": this.state.ToDate,
            "searchText": this.state.SearchText,
            "warehouseId": this.state.WarehouseID,
            "noofRecords": PageSize,
            "tenantID": this.state.TenantID,
            "pageNo": page,
            "statusId": this.state.StatusID,
            "categoryID": this.state.CategoryID
        };
        this.setState({PageIndex:page,PageSize:PageSize})
        await OutboundRevertStoreCreation.getOBDRevertListStore(this.OBDRevertListEntityObject);
    };
    public render() {
        const { visible } = this.state;
        const { t } = this.props;
        //  const pageSizeOptions = ['25', '50', '75', '100'];
        const { OBDRevertListData } = OutboundRevertStoreCreation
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
                                        sendData={this.SetRevertOBD}
                                    />
                                    :
                                    <></>
                            }
                            {
                                this.state.AlertConfirmationShow1 ?
                                    <AlertConfirmationComponent
                                        display={this.state.AlertConfirmationShow1}
                                        DeleteMessageTitle={this.state.AlertMessageTitle1}
                                        DeleteMessage={this.state.AlertMessage1}
                                        sendData={this.RevertBack}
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
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            defaultValue={this.state.WHCode}
                                            onValueSelect={this.onSelectwarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={t('OutboundRevert.Warehouse')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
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
                                            label={t('OutboundRevert.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            value={this.state.FromDate}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('OutboundRevert.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            value={this.state.ToDate}
                                            onChange={this.handleChange}
                                        />
                                        <label>{t('OutboundRevert.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            defaultValue="Select Status"
                                            optionFilterProp="children"
                                            onSelect={(event: any) => this.DeliveryStatus(event)}
                                        >
                                            <Option value="0">Select Delivery Status</Option>
                                            <Option value="1">{t('OutboundRevert.Sent_to_Store')}</Option>
                                            <Option value="2">{t('OutboundRevert.On_Hold')}</Option>
                                            <Option value="5">{t('OutboundRevert.Sent_for_PGI')}</Option>
                                            {/* <Option value="4">{t('OutboundRevert.Delivered')}</Option> */}
                                        </Select>
                                        <label className="required-label-dropdown-label">{t('OutboundRevert.Delivery_Status')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            defaultValue="Select Category"
                                            optionFilterProp="children"
                                            onChange={(event) => this.Selectcategory(event)}
                                        >
                                            <Option value="0">Select Category</Option>
                                            <Option value="1">{t('OutboundRevert.SO_Number')}</Option>
                                            <Option value="2">{t('OutboundRevert.OBD_Number')}</Option>
                                        </Select>
                                        <span className="required-label"></span>
                                        <label className="required-label-dropdown-label">{t('OutboundRevert.Select_Category')}</label>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="text" required
                                            name="SearchText"
                                            onChange={this.handleChange}
                                            value={this.state.SearchText}
                                            autoComplete="off"
                                        />
                                        <label>{t('OutboundRevert.Search')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetData()}>{t('OutboundRevert.Search')}<SearchOutlined /></Button>
                                </Col>
                            </Row>
                            {OBDRevertListData.length <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="OutboundID"
                                                columns={this.columns}
                                                dataSource={OBDRevertListData}
                                                // style={{overflowX:'auto'}}
                                                // scroll={{ x: 2500 }}
                                                className='RevertOBDTable table-striped-rows'
                                                pagination={false}
                                                // pagination={{
                                                //     pageSizeOptions: pageSizeOptions,
                                                //     showSizeChanger: true,
                                                //     defaultPageSize: 25,
                                                //     hideOnSinglePage: OBDRevertListData !== undefined ? OBDRevertListData.length <= 25 ? true : false : true
                                                // }}
                                            />
                                            {
                                                OBDRevertListData[0]?.TotalRecords < 25 ? "" :
                                                    <Pagination
                                                        total={OBDRevertListData[0]?.TotalRecords}
                                                        defaultPageSize={this.state.PageSize}
                                                        defaultCurrent={this.state.PageIndex}
                                                        onChange={this.onChangePagination}
                                                        pageSizeOptions={pageSizeOptions}
                                                        //disabled={TotalCount < 10}
                                                        showSizeChanger
                                                    />
                                            }
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title="Line Item Revert"
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    className='PickingRevert'
                    footer={[
                        <Button key="back" onClick={this.handleCancel}>
                            {t('OutboundRevert.Close')}<CloseOutlined />
                        </Button>,
                        // <Button key="Clear" onClick={this.handleOk}>
                        //     Clear
                        // </Button>,
                        // <Button key="Save" onClick={() => this.handleOk()}>
                        //     Save
                        // </Button>
                    ]}
                >
                    {/* <Row gutter={16}>
                        <p><b> Delv. Doc.:</b> &nbsp; &nbsp;{this.state.DeliveryDocDate} </p>
                    </Row> */}
                    <Row gutter={16}>
                        <Col span={6}>
                            <h3><b>Warehouse:</b>&nbsp;&nbsp;{this.state.WHCode} </h3><br />
                        </Col>
                        <Col span={6}>
                            <h3><b>OBD Number:</b>&nbsp;&nbsp;{this.state.OBDNumber} </h3><br />
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={24} className='Table_Scroll'>
                            <Table
                                rowKey="RowId"
                                columns={this.state.Picking_Revert_Columns}
                                dataSource={this.state.TableData}
                                className="SOHeader_Table"
                                //   scroll={{ x: 1500,  }}
                                pagination={{
                                    pageSizeOptions: pageSizeOptions,
                                    showSizeChanger: true,
                                    defaultPageSize: 25,
                                    hideOnSinglePage: this.Picking_Revert_Columns !== undefined ? this.Picking_Revert_Columns.length <= 25 ? true : false : true
                                }}
                            />
                        </Col>
                    </Row>
                </Modal>

            </div>
        );
    }
}
export default withTranslation()(OutboundRevert)