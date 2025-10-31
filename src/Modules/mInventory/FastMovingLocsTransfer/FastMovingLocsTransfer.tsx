import { Row, Col, Layout, Button, Table, Tooltip, Card, Modal } from 'antd'
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, ExclamationCircleFilled, EyeFilled } from '@ant-design/icons';
import { Link, NavLink } from 'react-router-dom';
import React from 'react';
import { IFastMovingLocsTransfer, IKeyValueData } from './FastMovingLocsTransferUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';

import { FastMovingLocsTransferStoreCreation } from './FastMovingLocsTransferStore.store';
import { observer } from 'mobx-react';
import { FastMovingLocsTransferService } from './FastMovingLocsTransferService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { DateFormatStoreCreation } from '../../../common/Stores/DateFormatStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class FastMovingLocsTransfer extends React.Component<any, IFastMovingLocsTransfer>  {
    columns: any = [];
    ViewModalcolumns: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    FastMovingLocsTransferServiceobj: FastMovingLocsTransferService;
    TransferTypeEntityObject: any = [];
    FastMovingLocsTransferListEntityObject: any = [];
    WarehouseDropdownEntityObject: any = [];
    FulfillStatusDropdownEntityObject: any = [];
    MaterialTransfer_InitiateToInProcessEntityObject: any = [];
    DeleteOrderOnSuccessEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.FastMovingLocsTransferServiceobj = new FastMovingLocsTransferService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TTypeDropdownData: [],
            StatusDropdownData: [],
            WHDropdownData: [],
            SAPRefDropdownData: [],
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
            TransferRequestID: 0,
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: '',
            AccountID: 0,
            SAPReferenceNumber: '',
            PickListModalVisible:false,
            ViewPicklistModalTableData:[]
        }
        this.columns = [
            { title: `${this.props.t('FastMovingLocsTransfer.S_No')}`, dataIndex: 'SNo', render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('FastMovingLocsTransfer.Tenant')}`, dataIndex: 'TenantName', width: 100 },
            { title: `${this.props.t('FastMovingLocsTransfer.WH_Code')}`, dataIndex: 'WareHouse' },
            { title: `${this.props.t('FastMovingLocsTransfer.Transfer_Reg_No')}`, dataIndex: 'TransferRequestNumber' },
            { title: `${this.props.t('FastMovingLocsTransfer.Transfer_Type')}`, dataIndex: 'TransferType' },
            { title: `${this.props.t('FastMovingLocsTransfer.Created_By')}`, dataIndex: 'CreatedBy' },
            {
                title: `${this.props.t('FastMovingLocsTransfer.Crerated_On')}`, dataIndex: 'CreatedOn',
                render: (text: any, record: any, index: any) => {
                    return (
                        <span>  {DateFormatStoreCreation.DateFormat(text)}</span>
                    )
                }
            },
            { title: 'TransferRequestID', dataIndex: 'TransferRequestID', className: 'display_none' },
            {
                title: `${this.props.t('FastMovingLocsTransfer.Status')}`,
                dataIndex: '',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {record.StatusID === 1 || record.StatusID === 3 || record.StatusID === 4 || record.StatusID === 5 || record.StatusID === 9 || record.StatusID === 8 ?
                            <span>{record.FulfillStatus}</span> :
                            record.StatusID === 2 ?
                                <Button onClick={() => this.MaterialTransfer_InitiateToInProcess(record)}>{this.props.t('FastMovingLocsTransfer.Initiate')}</Button>
                                // : record.StatusID === 5 ?
                                //     <Button onClick={() => this.MaterialTransfer_InitiateToInProcess(record)}>Hold</Button>
                                : record.StatusID === 7 ?
                                    <Button onClick={() => this.MaterialTransfer_ReInitaite(record)}>{this.props.t('FastMovingLocsTransfer.SAP_Error')}</Button>
                                    : record.StatusID === 10 ?
                                        <Button onClick={() => this.MaterialTransfer_InitiateToInProcess(record)}>UnBlock</Button>
                                        : <Button onClick={() => this.MaterialTransfer_ReInitaite(record)}>{this.props.t('FastMovingLocsTransfer.WMS_Error')}</Button>
                        }
                    </span>
            },
            {
                title: `${this.props.t('FastMovingLocsTransfer.SAP_Ref')}`,
                dataIndex: '',
                key: 'x',
                className:"ExclamationCircleFilled",
                render: (text: any, record: any, index: any) =>
                    <span className="ExclamationCircleFilled">
                        {record.StatusID === 7 || record.StatusID === 8 ? 
                            <Tooltip title={record.SAPReferenceNumber}>
                                <ExclamationCircleFilled />
                            </Tooltip>
                                :  record.StatusID === 4 || record.StatusID === 9 ?  
                                    <span>{record.SAPReferenceNumber}</span>
                                        :  <></>
                        }
                    </span>
            },
            { title: `${this.props.t('PickList.View')}`, render: (record: any) => <><EyeFilled onClick={() => this.MaterialListVisible(record)} /></>, align: 'center' },
            {
                title: `${this.props.t('FastMovingLocsTransfer.Edit')}`,
                dataIndex: '',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <Link to={`${`./InternalTransferRequest`}/${record.TransferRequestID}`}>
                        <span><Tooltip placement="left" title={this.props.t('FastMovingLocsTransfer.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                        </span>
                    </Link>,
            },
            {
                title: 'Delete',
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <span onClick={(event) => this.DeleteMaterialTransferShow(record.TransferRequestID)}>
                        {record.StatusID === 1 || record.StatusID === 2 ? 
                            <Tooltip placement="left" title={this.props.t('FastMovingLocsTransfer.Delete')}>
                                <DeleteOutlined />
                            </Tooltip>
                            : null
                        }
                    </span>
            },
        ];
        this.ViewModalcolumns = [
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
            { title: `${this.props.t('InternalTransferRequest.To_Location')}`, dataIndex: 'ToLocation' },
            { title: `${this.props.t('BatchPickList.Assigned_Qty')}`, dataIndex: 'AssignedQty', align: 'right' },
            { title: `${this.props.t('PickList.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            TTypeDropdownData: [],
            StatusDropdownData: [],
            WHDropdownData: [],
            SAPRefDropdownData: []
        })
    }
    MaterialListVisible = async (record: any) => {
            let ViewPickListEntityObject = {
                "TransferRequestID": record.TransferRequestID,
            }
            const res: any = await this.FastMovingLocsTransferServiceobj.getMaterialPickListService(ViewPickListEntityObject);
            var getData = JSON.parse(res.data.result).Table;
            this.setState({ ViewPicklistModalTableData: getData, PickListModalVisible: !this.state.PickListModalVisible, sticky_show: false })
    }
    handleCancelModel = () => {
        this.setState({ PickListModalVisible: false, sticky_show: false, ViewPicklistModalTableData: []})
    }
    TransferTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TransferTypeID: 0, TransferType: "" });
        }
        this.ClearDropdownData();
        this.TransferTypeEntityObject = {

        }
        const res: any = await this.CommonAutoCompleteServicesObj.getTransferTypeService(this.TransferTypeEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TransferTypeID, value: getData[i].TransferType })
            }
        }
        this.setState({ TTypeDropdownData: tempData });
    }
    onSelectTransferType = (data: IKeyValueData[]) => {
        this.setState({ TransferTypeID: data[0].key, TransferType: data[0].value });
        this.ClearDropdownData();
    }
    FulfillStatusAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ FulfillStatusID: 0, FulfillStatus: "" });
        }
        this.ClearDropdownData();
        this.FulfillStatusDropdownEntityObject = {}
        const res: any = await this.CommonAutoCompleteServicesObj.getTransferTypeService(this.FulfillStatusDropdownEntityObject);
        var getData = JSON.parse(res.data.result).Table1;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].FulfillStatusID, value: getData[i].FulfillStatus })
            }
        }
        this.setState({ StatusDropdownData: tempData });
    }
    onSelectFulfillStatus = (data: IKeyValueData[]) => {
        this.setState({ FulfillStatusID: data[0].key, FulfillStatus: data[0].value })
        this.ClearDropdownData();
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "" });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetFastMovingWHService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    SerachQADRefAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ SAPReferenceNumber: "" });
        }
        this.ClearDropdownData();
        this.WarehouseDropdownEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetLoadSAPReferenceService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: i + 1, value: getData[i].SAPReferenceNumber })
            }
        }
        this.setState({ SAPRefDropdownData: tempData });
    }
    onSelectSerachQADRef = (data: IKeyValueData[]) => {
        this.setState({ SAPReferenceNumber: data[0].value })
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
    async MaterialTransfer_InitiateToInProcess(record: any) {
        this.MaterialTransfer_InitiateToInProcessEntityObject = {
            "TransferRequestedID": record.TransferRequestID,
            "userID": this.UserInfo.UserID,
            "transferTypeID": this.state.TransferTypeID
        }
        if (record.TransferType === "Bin To Bin") {
            const res: any = await this.FastMovingLocsTransferServiceobj.SaveUpdateTransferBintoBinDetailsService(this.MaterialTransfer_InitiateToInProcessEntityObject)
            if (res.status === 200) {
                var getData: any;
                getData = Number(res.data.result);
                if (getData === -999) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Contains_No_Items'));
                }
                else if (getData >= 0) {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                else if (getData === -1) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.There_are_No_Items_Added_in_Transfer_Details'));
                }
                else if (getData === -7) {
                    this.stickyText(true, 'error', 'Error', "Error from SAP");
                }
                else if (getData === -8) {
                    this.stickyText(true, 'error', 'Error', 'Connection Error');
                }
                else if (getData === -9) {
                    this.stickyText(true, 'error', 'Error', 'No  Data Found');
                }
                else {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000)
            }
        }
        else {
            const res: any = await this.FastMovingLocsTransferServiceobj.SaveUpdateTransferBintoBinDetailsService(this.MaterialTransfer_InitiateToInProcessEntityObject)
            if (res.status === 200) {
                var GetData :any;
                GetData = Number(res.data.result);
                if (GetData === -999) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Contains_No_Items'));
                }
                else if (GetData >= 0) {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                else if (GetData === -1) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.There_are_No_Items_Added_in_Transfer_Details'));
                }
                else if (GetData === -7) {
                    this.stickyText(true, 'error', 'Error', "Error from SAP");
                }
                else if (GetData === -8) {
                    this.stickyText(true, 'error', 'Error', 'Connection Error');
                }
                else if (GetData === -9) {
                    this.stickyText(true, 'error', 'Error', 'No  Data Found');
                }
                else {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000)
            }
        }
    }
    async MaterialTransfer_ReInitaite(record: any) {
        let ReInitiateTransferDetailsEntityObject = {
            "TransferRequestedID": record.TransferRequestID,
            "userID": this.UserInfo.UserID,
            "transferTypeID": this.state.TransferTypeID
        }
        // if (record.TransferType === "Bin To Bin") {
        //     const res: any = await this.FastMovingLocsTransferServiceobj.SaveUpdateTransferBintoBinDetailsService(this.MaterialTransfer_InitiateToInProcessEntityObject)
        //     if (res.status === 200) {
        //         var getData: any;
        //         getData = Number(res.data.result);
        //         if (getData === -999) {
        //             this.stickyText(true, 'error', 'Error', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Contains_No_Items'));
        //         }
        //         else if (getData >= 0) {
        //             this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
        //         }
        //         else if (getData === -1) {
        //             this.stickyText(true, 'error', 'Error', this.props.t('FastMovingLocsTransfer_StickyMsg.There_are_No_Items_Added_in_Transfer_Details'));
        //         }
        //         else if (getData === -7) {
        //             this.stickyText(true, 'error', 'Error', "Error from SAP");
        //         }
        //         else if (getData === -8) {
        //             this.stickyText(true, 'error', 'Error', 'Connection Error');
        //         }
        //         else if (getData === -9) {
        //             this.stickyText(true, 'error', 'Error', 'No  Data Found');
        //         }
        //         else {
        //             this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
        //         }
        //         setTimeout(() => {
        //             this.componentDidMount()
        //         }, 3000)
        //     }
        // }
        // else {
            const res: any = await this.FastMovingLocsTransferServiceobj.ReInitiateTransferDetailsService(ReInitiateTransferDetailsEntityObject)
            if (res.status === 200) {
                var GetData :any;
                GetData = Number(res.data.result);
                if (GetData === -999) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Contains_No_Items'));
                }
                else if (GetData >= 0) {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                else if (GetData === -1) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('FastMovingLocsTransfer_StickyMsg.There_are_No_Items_Added_in_Transfer_Details'));
                }
                else if (GetData === -7) {
                    this.stickyText(true, 'error', 'Error', "Error from SAP");
                }
                else if (GetData === -8) {
                    this.stickyText(true, 'error', 'Error', 'Connection Error');
                }
                else if (GetData === -9) {
                    this.stickyText(true, 'error', 'Error', 'No  Data Found');
                }
                else {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.Order_Intitated_Successfully'));
                }
                setTimeout(() => {
                    this.componentDidMount()
                }, 3000)
            // }
        }
    }
    async DeleteMaterialTransferShow(TransferRequestID: any) {
        this.setState({
            TransferRequestID: TransferRequestID,
            DeleteConfirmationShow: true,
            sticky_show: false,
            DeleteMessage: this.props.t('FastMovingLocsTransfer_StickyMsg.Are_you_sure_you_want_to_delete')
        })
    }
    DeleteMaterialTransfer = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false, })
        if (deleteconfirmation) {
            let DeleteMaterialTransferEntityObject: any = {
                transferRequestID: this.state.TransferRequestID
            }
            const res: any = await this.FastMovingLocsTransferServiceobj.DeleteFastMovingLocsTransferService(DeleteMaterialTransferEntityObject);
            if (res.status === 200) {
                var N = JSON.parse(res.data.result);
                if (Number(N) === 1) {
                    this.stickyText(true, 'success', 'Success', this.props.t('FastMovingLocsTransfer_StickyMsg.SKU_Transfer_Successfully_Deleted'));
                    setTimeout(() => {
                        this.componentDidMount()
                    }, 3000)
                }
                else {
                    this.stickyText(true, 'error', 'error', 'Error while creation');
                }

            }
        }
    }
    GetListBySearch() {
        this.FastMovingLocsTransferListEntityObject = {
            "transferTypeId": this.state.TransferTypeID,
            "statusId":  this.state.FulfillStatusID,
            "accountID": this.UserInfo.AccountID,
            "userID": this.UserInfo.UserID,
            "warehouseID": this.state.WarehouseID,
            "sapReferenceNumber": this.state.SAPReferenceNumber
        }
        FastMovingLocsTransferStoreCreation.getFastMovingLocsTransferStore(this.FastMovingLocsTransferListEntityObject)
    }

    componentDidMount() {
        document.title = "FalconWMS - Fast Moving";
        this.setState({ sticky_show: false })
        this.FastMovingLocsTransferListEntityObject = {
            "transferTypeId": 0,
            "statusId": 0,
            "accountID": this.UserInfo.AccountID,
            "userID": this.UserInfo.UserID,
            "warehouseID": this.state.WarehouseID,
            "sapReferenceNumber": ""
        }
        FastMovingLocsTransferStoreCreation.getFastMovingLocsTransferStore(this.FastMovingLocsTransferListEntityObject)
    }

    public render() {
        const { FastMovingLocsTransferList } = FastMovingLocsTransferStoreCreation;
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
                                        sendData={this.DeleteMaterialTransfer}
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
                                            options={this.state.TTypeDropdownData}
                                            onValueSelect={this.onSelectTransferType}
                                            defaultValue={this.state.TransferType}
                                            AutocompleteOnChange={this.TransferTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.TransferType}
                                            label={this.props.t('FastMovingLocsTransfer.Transfer_Type')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.StatusDropdownData}
                                            onValueSelect={this.onSelectFulfillStatus}
                                            defaultValue={this.state.FulfillStatus}
                                            AutocompleteOnChange={this.FulfillStatusAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.FulfillStatus}
                                            label={this.props.t('FastMovingLocsTransfer.Status')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            defaultValue={this.state.WHCode}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.WHCode}
                                            label={this.props.t('FastMovingLocsTransfer.Warehouse')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SAPRefDropdownData}
                                            onValueSelect={this.onSelectSerachQADRef}
                                            defaultValue={this.state.SAPReferenceNumber}
                                            AutocompleteOnChange={this.SerachQADRefAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SAPReferenceNumber}
                                            label={this.props.t('FastMovingLocsTransfer.Search_SAP_Ref')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={18}></Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.GetListBySearch()}>{this.props.t('FastMovingLocsTransfer.Search')}<SearchOutlined /></Button>
                                    <NavLink className="nav-link" exact to='./InternalTransferRequest/0'>
                                        <Button >{this.props.t('FastMovingLocsTransfer.Add')} <PlusOutlined /></Button>
                                    </NavLink>
                                </Col>
                            </Row>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        rowKey="TransferRequestID"
                                        className="table-striped-rows"
                                        columns={this.columns}
                                        dataSource={FastMovingLocsTransferList}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: FastMovingLocsTransferList !== undefined ? FastMovingLocsTransferList.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                        <Modal
                                visible={this.state.PickListModalVisible}
                                className='BatchPickListModal'
                                title={this.props.t('DeliveryPickNote.Pick_List')}
                                onCancel={this.handleCancelModel}
                                footer={[
                                    <Button onClick={this.handleCancelModel}>Close</Button>
                                ]}
                            >
                                <Row gutter={16}>
                                    <Col span={24} className='Table_Scroll' >
                                        <Table
                                            rowKey='outbound_customerpoid'
                                            columns={this.ViewModalcolumns}
                                            dataSource={this.state.ViewPicklistModalTableData}
                                            // scroll={{ x: 1400, y: '32vh' }}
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
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(FastMovingLocsTransfer);