import { Component } from 'react'
import { Button, Col, Row, Layout, Table, Select, Card, Checkbox, Tag, Modal } from 'antd'
import { SearchOutlined, PlusOutlined, CalendarOutlined, EditOutlined, SaveOutlined } from '@ant-design/icons';
import { IKeyValueData, IDeliveryCreation } from './DeliveryCreationUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { DeliveryCreationStoreCreation } from './DeliveryCreationStore.store';
import { DeliveryCreationService } from './DeliveryCreationService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import moment from 'moment';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { OBDLoadPointMappingService } from '../OBDLoadPointMapping/OBDLoadPointMappingService.service';
const { Content } = Layout;
const { Option } = Select;

class DeliveryCreation extends Component<any, IDeliveryCreation> {
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundServiceobj: DeliveryCreationService;
    DeliveryServiceObj : OBDLoadPointMappingService;
    UserInfo: any;
    // PartialDeliverycolumns: any[];
    // FullDeliverycolumns: any[];
    columns: any[];
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundServiceobj = new DeliveryCreationService();
        this.DeliveryServiceObj = new OBDLoadPointMappingService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            Customerdropdown: [],
            SOTypeDropdownData: [],
            DeliverySiteDropdownData: [],
            VehicleNumberDropdownData: [],
            LoadingPointDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            selectedRowKeys: [],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            FromDate: '',
            ToDate: '',
            DeliverySite: '',
            Customers: [],
            SOTypeID: 0,
            SOType: '',
            DeliveryType: '',
            OBDType: '',
            CustomerID: [],
            CustomerName: '',
            DeliveryCreationModifiedTable: [],
            DockDropdownData: [],
            DockID: 0,
            Dock: '',
            IsPickListCreate: 0,
            SortingType: '',
            CustomerValue: [],
            VehicleNumbers: [],
            VehicleNumber: [],
            OBDNumber: "",
            LoadingPointID: 0,
            LoadingPoint: "",
            isModalVisible : false,
            ObdID : 0,
            LoadingPointIDModal : 0,
            LoadingPointModal : "",
            TokenNumberDropdownData : [],
            TokenNumber : ''
        }

        // this.PartialDeliverycolumns = [
        //     { title: `${this.props.t('DeliveryCreation.S_No')}`, dataIndex: 'slno', align: 'right' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Number')}`, dataIndex: 'sonumber' },
        //     { title: `${this.props.t('DeliveryCreation.SKU')}`, dataIndex: 'mcode', render: (text: any) => <span className='Nowrap'>{text}</span> },
        //     { title: `${this.props.t('DeliveryCreation.Description')}`, dataIndex: 'mdescription' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Type')}`, dataIndex: 'sotype', render: (text: any) => <span className='Nowrap'>{text}</span> },
        //     { title: `${this.props.t('DeliveryCreation.Line_No')}`, dataIndex: 'linenumber', align: 'right' },
        //     { title: `${this.props.t('DeliveryCreation.Customer_Name')}`, dataIndex: 'customername' },
        //     { title: `${this.props.t('DeliveryCreation.Customer_Code')}`, dataIndex: 'customercode' },
        //     { title: `${this.props.t('DeliveryCreation.Delivery_Date')}`, dataIndex: 'deliveryduedate' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Date')}`, dataIndex: 'sodate' },
        //     { title: `${this.props.t('DeliveryCreation.delivery_Site')}`, dataIndex: 'deliverySite' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Qty')}`, dataIndex: 'soquantity', align: 'right' },
        //     { title: `${this.props.t('DeliveryCreation.Pending_Qty')}`, dataIndex: 'pendingqty', align: 'right', },

        //     {
        //         title: `${this.props.t('DeliveryCreation.Modify_OBD_Qty')}`, dataIndex: 'modifyqty', align: 'right',
        //         render: (text: any, record: any) => <>
        //             <input type='text' value={text} onChange={(e) => { this.handleChangeQty(e, record) }} style={{ width: '60px' }} />
        //         </>
        //     }
        // ];
        // this.FullDeliverycolumns = [
        //     { title: `${this.props.t('DeliveryCreation.S_No')}`, dataIndex: 'slno', align: 'right' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Number')}`, dataIndex: 'OBDNumber' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Date')}`, dataIndex: 'OBDDate' },
        //     { title: `${this.props.t('DeliveryCreation.SO_Type')}`, dataIndex: 'OBDTYPE' },
        //     { title: `${this.props.t('DeliveryCreation.Customer_Name')}`, dataIndex: 'customername' },
        //     { title: `${this.props.t('DeliveryCreation.Customer_Code')}`, dataIndex: 'customercode' },
        //     { title: `${this.props.t('DeliveryCreation.Delivery_Site')}`, dataIndex: 'deliverySite' },
        //     { title: `${this.props.t('DeliveryCreation.Delivery_Date')}`, dataIndex: 'deliveryduedate' }

        // ];
        this.columns = [
            { title: `${this.props.t('DeliveryCreation.S_No')}`, dataIndex: 'slno', align: 'right' },
            { title: `${this.props.t('DeliveryCreation.Tenant_Name')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('DeliveryCreation.SO_Number')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('DeliveryCreation.SO_Date')}`, dataIndex: 'OBDDate' },
            { title: `${this.props.t('DeliveryCreation.SO_Type')}`, dataIndex: 'OBDTYPE' },
            { title: `${this.props.t('DeliveryCreation.Token_Number')}`, dataIndex: 'TokenNumber', className:'ExclamationCircleFilled'},
            {
                title: `${this.props.t('DeliveryCreation.Loading_Point')}`, dataIndex: 'LoadingPoint', render: (text: any, record: any, index: number) => (text ? (<><Tag color="geekblue" key={index}>{text}</Tag>
                    <EditOutlined onClick={() => this.ShowEditModal(record)} style={{marginLeft :'8px'}}/>
                    {record.LoadPointDate && (
                        <div style={{ fontSize: '12px', color: 'red' }}>
                            {record.LoadPointDate}
                        </div>
                    )}
                </>
                ) : <></>
                )
            },
            { title: `${this.props.t('DeliveryCreation.Vehicle_Number')}`, dataIndex: 'VehicleNumber' },
            { title: `${this.props.t('DeliveryCreation.Supplying_Site')}`, dataIndex: 'SupplyingSite' },
            { title: `${this.props.t('DeliveryCreation.Customer_Name')}`, dataIndex: 'customername' },
            { title: `${this.props.t('DeliveryCreation.Customer_Code')}`, dataIndex: 'customercode' },
            { title: `${this.props.t('DeliveryCreation.Delivery_Site')}`, dataIndex: 'deliverySite' },
            { title: `${this.props.t('DeliveryCreation.Delivery_Date')}`, dataIndex: 'deliveryduedate' }
        ];
    }

    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            SOTypeDropdownData: [],
            DeliverySiteDropdownData: [],
            VehicleNumberDropdownData: [],
            TokenNumberDropdownData : []
        })
    }

    handleChangeQty(e: any, record: any) {
        const re = /^\d{0,5}(\.\d{0,4})?$/;
        var modifyqty = (e.target.value);
        var ReleaseOBDItemsDataTemp: any = this.state.DeliveryCreationModifiedTable
        var index = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.slno === record.slno);
        if (e.target.value === "" || re.test(e.target.value)) {
            if (modifyqty > record.pendingqty) {
                e.preventDefault()
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`)
            }
            else {
                ReleaseOBDItemsDataTemp[index].modifyqty = modifyqty;
                this.setState({ DeliveryCreationModifiedTable: ReleaseOBDItemsDataTemp, sticky_show: false });
            }
        }
        else {
            if (modifyqty > record.pendingqty) {
                e.preventDefault()
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`)
            }
            else {
                ReleaseOBDItemsDataTemp[index].modifyqty = modifyqty;
                this.setState({ DeliveryCreationModifiedTable: ReleaseOBDItemsDataTemp, sticky_show: false });
            }
        }
    }

    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "", selectedRowKeys: "", SOType: '', DeliverySite: '', Customers: [], CustomerValue: [], Customerdropdown: [] })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject = {
            "userid": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
        }
        else {
            var tempData: any = [];
            if (res.status === 200) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
                }
            }
            this.setState({ WHDropdownData: tempData, sticky_show: false });
        }
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, TenantID: 0, TenantName: "" });
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "" })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
        }
        else {
            var tempData = [];
            if (res.status === 200) {
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
                }
            }
            this.setState({ TenantDropdownData: tempData, sticky_show: false });
        }
    }

    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    // VehicleNumberAutoComplete = async (prefix: any) => {
    //     if (prefix === "") {
    //         this.setState({ VehicleNumber: '' })
    //     }
    //     this.ClearDropdownData();
    //     if (this.state.WarehouseID === 0) {
    //         this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
    //         return false;
    //     }
    //     let SOTypeEntityObject = {
    //         "tenantid": this.state.TenantID,
    //         "warehouseid": this.state.WarehouseID,
    //         "prefix": prefix
    //     }
    //     const res: any = await this.OutboundServiceobj.getVehicleNumberForOBDService(SOTypeEntityObject);
    //     if (res.status === 200) {
    //         var getData = JSON.parse(res.data.result).Table;
    //         if (getData.length === 0) {
    //             this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
    //         }
    //         else {
    //             var tempData: any = [];
    //             for (var i = 0; i < getData.length; i++) {
    //                 tempData.push({ key: i+1, value: getData[i].VehicleNo })
    //             }
    //             this.setState({ VehicleNumberDropdownData: tempData, sticky_show: false });
    //         }
    //     }
    // }
    // onSelectVehicleNumber = (data: any) => {
    //     this.setState({ VehicleNumber: data[0].value, VehicleNumberID: data[0].key });
    //     this.ClearDropdownData();
    // }
    SOTypeAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ SOType: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let SOTypeEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.OutboundServiceobj.getSOTypeService(SOTypeEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: getData[i].SOTypeID, value: getData[i].sotype })
                }
                this.setState({ SOTypeDropdownData: tempData, sticky_show: false });
            }
        }
    }
    onSelectSOType = (data: any) => {
        this.setState({ SOType: data[0].value, SOTypeID: data[0].key });
        this.ClearDropdownData();
    }

    DeliverySiteAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ DeliverySite: '' })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        let TenantEntityObject = {
            "prefix": prefix,
            "loginaccountid": this.UserInfo.AccountID,
            "logintenantid": this.state.TenantID,
        }
        const res: any = await this.OutboundServiceobj.getDeliverySiteService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                    tempData.push({ key: i + 1, value: getData[i].DeliverySite })
                }
                this.setState({ DeliverySiteDropdownData: tempData, sticky_show: false });
            }
        }
    }

    onSelectDeliverySite = (data: any) => {
        this.setState({ DeliverySite: data[0].value })
        this.ClearDropdownData();
    }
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

    LoadingPointAutoCompleteModal = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ LoadingPointModal: '', LoadingPointIDModal: 0 })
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
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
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
    onSelectLoadingPointModal = (data: any) => {
        this.setState({ LoadingPointIDModal: data[0]?.key, LoadingPointModal: data[0]?.value })
        this.ClearDropdownData();
    }
    ShowEditModal = (record : any) => {
        this.setState({
            isModalVisible : true,
            ObdID: record.OutboundID,
            LoadingPointIDModal: record.LoadingPointID, 
            LoadingPointModal: record.LoadingPoint
        })
    }
    handleCancelModel = () => {
        this.setState({ isModalVisible: false, sticky_show: false, LoadingPointIDModal: 0, LoadingPointModal: "" })
    }
    SaveLoadPoint = async (record: any) => {
        if (this.state.LoadingPointIDModal === 0 || this.state.LoadingPointIDModal === null || this.state.LoadingPointIDModal === undefined) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_Loading_Point')}`);
            return false;
        }
        let UpdateOBDLoadPointDataEntityObj =
        {
            "warehouseid": this.state.WarehouseID,
            "UserId": this.UserInfo.UserID,
            "LoadPointID": this.state.LoadingPointIDModal,
            "OutboundID" : this.state.ObdID
        };
        const res : any = await this.OutboundServiceobj.UpdateOBDLoadPointDataService(UpdateOBDLoadPointDataEntityObj)
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            if (getData[0]?.S) {
                this.stickyText(true, 'success', 'Success', getData[0].S);
                setTimeout(() => {
                    this.setState({ selectedRowKeys: [], sticky_show: false, OBDType: '', Dock: '', IsPickListCreate: 0, SortingType: '', isModalVisible : false, LoadingPointIDModal: 0, LoadingPointModal: "" })
                    this.forceUpdate();
                    this.GetOBDData(1)
                }, 3000)
            }
            else if (getData[0]?.N) {
                this.stickyText(true, 'error', 'Error', getData[0].N);
            }
            else {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryCreation_StickyMsg.Error')}`);
            }
        }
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

    public handleChange = (e: any) => {

        if (e.target.name === 'IsPickListCreate') {
            if (e.target.checked === true) {
                this.setState({ ...this.state, [e.target.name]: 1, sticky_show: false })
            }
            else this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false })
        }
        else {
            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
        }
    }

    SortingType = (e: any) => {
        this.setState({ SortingType: e, sticky_show: false })
    }

    GetOBDData = async (flag: any) => {
        this.setState({ DeliveryCreationModifiedTable: [] })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        // if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Tenant')}`);
        //     return false;
        // }
        // if (this.state.DeliveryType === null || this.state.DeliveryType === undefined || this.state.DeliveryType === '') {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Delivery_Type')}`);
        //     return false;
        // }
        if (this.state.SOTypeID === null || this.state.SOTypeID === undefined || this.state.SOTypeID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_OBD_Type')}`);
            return false;
        }
        let tempIDs: any = []
        for (let i = 0; i < this.state.Customers.length; i++) {
            tempIDs.push(this.state.Customers[i].key)
        }
        let vehicles = this.state.VehicleNumber.map((data: any) => data.value);
        let DeliveryCreationEntityObject =
        {
            "tenantid": this.state.TenantID,
            "UserId": this.UserInfo.UserID,
            "accountid": this.UserInfo.AccountID,
            "warehouseid": this.state.WarehouseID,
            "obdnumber": this.state.OBDNumber,
            "customerids": tempIDs.toString(),
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate,
            "isfulldelivery": Number(this.state.DeliveryType),
            "sitecode": this.state.DeliverySite,
            "sotypeid": this.state.SOTypeID,
            "loadingpointid": this.state.LoadingPointID,
            "VehicleNo": vehicles.toString(),
            "TokenNumber" : this.state.TokenNumber
        };
        const res: any = await DeliveryCreationStoreCreation.getSOStore(DeliveryCreationEntityObject);
        if (res.length === 0) {
            if (flag === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
                this.setState({ DeliveryCreationModifiedTable: [] })
                return false;
            }
        }
        else {
            this.setState({ DeliveryCreationModifiedTable: res, selectedRowKeys: [], OBDType: '' })
            this.forceUpdate();
        }
    }

    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }

    onSelectChange = (selectedRowKeys: any) => {
        this.setState({ selectedRowKeys, sticky_show: false });
    };

    CustomerMutliselect = async () => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        // if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Tenant')}`);
        //     return false;
        // }
        this.setState({ CustomerID: [], CustomerName: '' });
        this.ClearDropdownData();
        let CustomerEntityObject = {
            "prefix": '',
            "TenantID": this.state.TenantID,
            "LoggedTenantID": this.UserInfo.TenantID,
        }
        const res: any = await this.OutboundServiceobj.getCustomerService(CustomerEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerID, value: getData[i].CustomerName })
            }
        }
        this.setState({ Customerdropdown: tempData, sticky_show: false });
    }

    onSelectCustomer = (value: any, data: any) => {
        this.setState({ Customers: data, sticky_show: false, CustomerValue: value })
    }
    vehicleNumberMutliselect = async () => {
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        // if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundCreation_StickyMsg.Please_Select_Tenant')}`);
        //     return false;
        // }
        this.setState({ VehicleNumbers: '' });
        let SOTypeEntityObject = {
            "tenantid": this.state.TenantID,
            "warehouseid": this.state.WarehouseID,
            "prefix": ""
        }
        const res: any = await this.OutboundServiceobj.getVehicleNumberForOBDService(SOTypeEntityObject);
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
    onSelectVehicle = (value: any, data: any) => {
        this.setState({ VehicleNumber: data, sticky_show: false, VehicleNumbers: value })
    }

    onChangeDeliveryType = (e: any) => {
        this.setState({ DeliveryType: e, DeliveryCreationModifiedTable: [], sticky_show: false })
    }

    onChangeOBDType = (e: any) => {
        this.setState({ OBDType: e, sticky_show: false })
    }

    DockAutoComplete = async (prefix: any) => {
        let DockEntityObject = {
            "warehouseid": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetDocksService(DockEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockNo })
            }
        }
        this.setState({ DockDropdownData: tempData, sticky_show: false });
    }


    onSelectDock = (data: any) => {
        this.setState({ DockID: data[0].key, Dock: data[0].value })
        this.ClearDropdownData();
    }

    CreateOutbound = async () => {
        if (this.state.selectedRowKeys.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_at_least_one_record')}`);
            return false;
        }
        // if (this.state.OBDType === '') {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_OBD_Type')}`);
        //     return false;
        // }
        // if (this.state.Dock === null || this.state.Dock === undefined || this.state.Dock === '') {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_Staging_Location')}`);
        //     return false;
        // }
        // if (this.state.IsPickListCreate === 1) {
        //     if (this.state.SortingType === null || this.state.SortingType === undefined || this.state.SortingType === '') {
        //         this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_Sorting_Type')}`);
        //         return false;
        //     }
        // }
        let Datalength = this.state.selectedRowKeys.length
        let tempJsonData = []
        for (let i = 0; i < Datalength; i++) {
            var index = this.state.DeliveryCreationModifiedTable.findIndex((data: any) => data.slno === this.state.selectedRowKeys[i])
            if (index > -1) {
                if (this.state.DeliveryCreationModifiedTable[index].modifyqty === '') {
                    this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_Modified_Quantity_for_Selected_records')}`);
                    return false;
                }
                tempJsonData.push(this.state.DeliveryCreationModifiedTable[index])
            }
        }
        var encryptedText = AesEncryption.encrypt(tempJsonData);
        let OBDDeliveryCreationEntityObject =
        {
            "inputjson": encryptedText,
            "warehouseid": this.state.WarehouseID,
            "deliverytypeid": Number(this.state.OBDType),
            "loginaccountid": this.UserInfo.AccountID,
            "loginuserid": this.UserInfo.UserID,
            "logintanentid": this.state.TenantID,
            "dockid": this.state.DockID,
            "deliveryflag": this.state.IsPickListCreate,
            "sortingtype": Number(this.state.SortingType)
        };
        const res: any = await DeliveryCreationStoreCreation.getOBDCreationStore(OBDDeliveryCreationEntityObject);
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            return false;
        }
        else {
            if (res[0].Success.includes('Success')) {
                this.stickyText(true, 'success', 'Success', res[0].Success);
                setTimeout(() => {
                    this.setState({ selectedRowKeys: [], sticky_show: false, OBDType: '', Dock: '', IsPickListCreate: 0, SortingType: '' })
                    this.forceUpdate();
                    this.GetOBDData(1)
                }, 2000)
            }
            else {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Error')}`);
            }
        }
    }

    async componentDidMount() {
        document.title = "FalconWMS - Group OBD Creation";
    };

    render() {
        const { t } = this.props;
        const { selectedRowKeys } = this.state;
        const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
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
                                            label={t('DeliveryCreation.Warehouse')}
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
                                            label={t('DeliveryCreation.Tenant')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        {/* <span className="required-label"></span> */}
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SOTypeDropdownData}
                                            defaultValue={this.state.SOType}
                                            onValueSelect={this.onSelectSOType}
                                            AutocompleteOnChange={this.SOTypeAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.SOType}
                                            label={t('DeliveryCreation.SO_Type')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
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
                                <Col className='gutter-row' span={6}>
                                    {/* <div className="divFlex"> */}
                                    {/* <Autocomplete
                                            options={this.state.VehicleNumberDropdownData}
                                            defaultValue={this.state.VehicleNumber}
                                            onValueSelect={this.onSelectVehicleNumber}
                                            AutocompleteOnChange={this.VehicleNumberAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.VehicleNumber}
                                            label={t('DeliveryCreation.Vehicle_Number')}
                                        />
                                        <SearchOutlined className="Icon_Align" /> */}
                                    <Select
                                        mode="multiple"
                                        size='middle'
                                        placeholder={t('DeliveryCreation.Vehicle_Number')}
                                        onChange={(value, key) => this.onSelectVehicle(value, key)}
                                        onFocus={this.vehicleNumberMutliselect}
                                        style={{ width: '100%' }}
                                        value={this.state.VehicleNumber}
                                        options={this.state.VehicleNumberDropdownData}
                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                    />
                                    {/* </div> */}
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.DeliverySiteDropdownData}
                                            defaultValue={this.state.DeliverySite}
                                            onValueSelect={this.onSelectDeliverySite}
                                            AutocompleteOnChange={this.DeliverySiteAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.DeliverySite}
                                            label={t('DeliveryCreation.Delivery_Site')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                {/* </Row>
                            <Row gutter={16}> */}
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <input
                                            type="date"
                                            autoComplete="off"
                                            max={this.state.ToDate}
                                            name="FromDate"
                                            value={
                                                this.state.FromDate !== "Invalid date" ||
                                                    this.state.FromDate !== null
                                                    ? moment(this.state.FromDate).format(
                                                        "YYYY-MM-DD"
                                                    )
                                                    : ""
                                            }
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('DeliveryCreation.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <input
                                            type="date"
                                            autoComplete="off"
                                            min={this.state.FromDate}
                                            name="ToDate"
                                            value={
                                                this.state.ToDate !== "Invalid date" ||
                                                    this.state.ToDate !== null
                                                    ? moment(this.state.ToDate).format(
                                                        "YYYY-MM-DD"
                                                    )
                                                    : ""
                                            }
                                            onChange={this.handleChange}
                                        />
                                        <label>{this.props.t('DeliveryCreation.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col span={6}>
                                    <Select
                                        mode="multiple"
                                        size='middle'
                                        placeholder={t('DeliveryCreation.Please_select_Customer')}
                                        onChange={(value, key) => this.onSelectCustomer(value, key)}
                                        onFocus={this.CustomerMutliselect}
                                        style={{ width: '100%' }}
                                        value={this.state.CustomerValue}
                                        options={this.state.Customerdropdown}
                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                        maxTagCount={Infinity}
                                        tagRender={(props) => {
                                            const { label, closable, onClose } = props;
                                            return (
                                                <div className="custom-select-tag">
                                                    <span style={{ flex: 1 }}>{label}</span>
                                                    {
                                                        closable && (
                                                          <span className="close-btn" onClick={onClose}>×</span>
                                                    )}
                                                </div>
                                            );
                                        }}
                                    />
                                </Col>
                                {/* <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Select
                                            showSearch
                                            style={{ fontSize: 11 }}
                                            placeholder={t('DeliveryCreation.Select_Delivery_Type')}
                                            optionFilterProp="children"
                                            onSelect={(event: any) => this.onChangeDeliveryType(event)}
                                            getPopupContainer={(trigger: any) => trigger.parentElement}
                                        >
                                            <Option value="0">{t('DeliveryCreation.Partial_Delivery')}</Option>
                                            <Option value="1">{t('DeliveryCreation.Full_Delivery')}</Option>
                                        </Select>
                                        <label style={{ top: '-25px' }} >{this.props.t('DeliveryCreation.Delivery_Type')}</label>
                                        <span className="required-label"></span>
                                    </div>
                                </Col> */}
                                {/* </Row>
                            <Row gutter={16}>
                                <Col span={18}></Col> */}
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
                                <Col className='gutter-row button-alignment' span={6}>
                                    <Button onClick={() => this.GetOBDData(0)}>{this.props.t('DeliveryCreation.Get_Data')}</Button>
                                    {/* <Button onClick={() => this.GetOBDData(0)}>Get Data</Button> */}
                                    {/* <Button>Clear<ClearOutlined /></Button> */}
                                </Col>
                            </Row>
                            {this.state.DeliveryCreationModifiedTable <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className="Table_Scroll">
                                            {/* {this.state.DeliveryType === '0' ?
                                                <Table
                                                    rowKey="slno"
                                                    columns={this.PartialDeliverycolumns}
                                                    rowSelection={rowSelection}
                                                    dataSource={this.state.DeliveryCreationModifiedTable}
                                                    pagination={{
                                                        pageSizeOptions: pageSizeOptions,
                                                        showSizeChanger: true,
                                                        defaultPageSize: 25,
                                                        hideOnSinglePage: this.state.DeliveryCreationModifiedTable !== undefined ? this.state.DeliveryCreationModifiedTable.length <= 25 ? true : false : true
                                                    }}
                                                />
                                                : this.state.DeliveryType === '1' ?
                                                    <Table
                                                        rowKey="slno"
                                                        columns={this.FullDeliverycolumns}
                                                        rowSelection={rowSelection}
                                                        dataSource={this.state.DeliveryCreationModifiedTable}
                                                        pagination={{
                                                            pageSizeOptions: pageSizeOptions,
                                                            showSizeChanger: true,
                                                            defaultPageSize: 25,
                                                            hideOnSinglePage: this.state.DeliveryCreationModifiedTable !== undefined ? this.state.DeliveryCreationModifiedTable.length <= 25 ? true : false : true
                                                        }}
                                                    />
                                                    : ''
                                            } */}
                                            <Table
                                                rowKey="slno"
                                                columns={this.columns}
                                                rowSelection={rowSelection}
                                                dataSource={this.state.DeliveryCreationModifiedTable}
                                                scroll={{ x: 'max-content' }}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: this.state.DeliveryCreationModifiedTable !== undefined ? this.state.DeliveryCreationModifiedTable.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        {/* <Col span={5}>
                                            <div className="divFlex">
                                                <Select
                                                    showSearch
                                                    style={{ fontSize: 11 }}
                                                    placeholder={t('DeliveryCreation.Select_OBD_Type')}
                                                    optionFilterProp="children"
                                                    value={this.state.OBDType === "1" ? t('DeliveryCreation.Single_OBD') : this.state.OBDType === "2" ? t('DeliveryCreation.Multiple_OBD') : t('DeliveryCreation.Select_OBD_Type')}
                                                    onSelect={(event: any) => this.onChangeOBDType(event)}
                                                    getPopupContainer={(trigger: any) => trigger.parentElement}
                                                >
                                                    <Option value="1">{this.props.t('DeliveryCreation.Single_OBD')}</Option>
                                                    <Option value="2">{this.props.t('DeliveryCreation.Multiple_OBD')}</Option>
                                                </Select>
                                                <label style={{ top: '-25px' }} >{this.props.t('DeliveryCreation.OBD_Type')}</label>
                                                <span className="required-label"></span>
                                            </div>
                                        </Col> */}
                                        <Col span={5}>
                                            {/* <div className="divFlex">
                                                <Autocomplete
                                                    options={this.state.DockDropdownData}
                                                    defaultValue={this.state.Dock}
                                                    onValueSelect={this.onSelectDock}
                                                    AutocompleteOnChange={this.DockAutoComplete}
                                                    aPICallRequired={true}
                                                    PrefixMinLenght={0}
                                                    key={this.state.Dock}
                                                    label={t('DeliveryCreation.Staging_Location')}
                                                />
                                                <SearchOutlined className="Icon_Align" />
                                                <span className="required-label"></span>
                                            </div> */}
                                        </Col>
                                        <Col span={8}>
                                            {/* <Checkbox name='IsPickListCreate' checked={this.state.IsPickListCreate === 1 ? true : false} onChange={this.handleChange}>
                                                {this.props.t('DeliveryCreation.Create_PickList')}
                                            </Checkbox> */}
                                        </Col>
                                        <Col span={5}>
                                            {this.state.IsPickListCreate === 1 ?
                                                <div className="divFlex">
                                                    <Select
                                                        showSearch
                                                        style={{ fontSize: 11 }}
                                                        placeholder={t('DeliveryCreation.Select_Sorting_Type')}
                                                        optionFilterProp="children"
                                                        onSelect={(event: any) => this.SortingType(event)}
                                                        getPopupContainer={(trigger: any) => trigger.parentElement}
                                                    >
                                                        <Option value="1"> {this.props.t('DeliveryCreation.Manual_Sorting')} </Option>
                                                        <Option value="2">{this.props.t('DeliveryCreation.Automation_Sorting')}</Option>
                                                    </Select>
                                                    <label style={{ top: '-25px' }} >{this.props.t('DeliveryCreation.Sorting_Type')}</label>
                                                    <span className="required-label"></span>
                                                </div>
                                                :
                                                ""
                                            }
                                        </Col>
                                        <Col className='gutter-row button-alignment' span={6} >
                                            <Button onClick={() => this.CreateOutbound()}>{t('DeliveryCreation.Create_OBD')} <PlusOutlined /></Button>
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                        <Modal
                            visible={this.state.isModalVisible}
                            title={this.props.t('DeliveryCreation.Loading_Point')}
                            onCancel={this.handleCancelModel}
                            onOk={this.handleCancelModel}
                            footer={[
                                <Button onClick={this.SaveLoadPoint}><SaveOutlined style={{ fontSize: '10px' }} />{this.props.t('DeliveryCreation.Save')}</Button>
                            ]}
                        >
                            <Row gutter={16}>
                                <Col className='gutter-row' span={24}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.LoadingPointDropdownData}
                                            defaultValue={this.state.LoadingPointModal}
                                            onValueSelect={this.onSelectLoadingPointModal}
                                            AutocompleteOnChange={this.LoadingPointAutoCompleteModal}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.LoadingPointModal}
                                            label={t('DeliveryCreation.Loading_Point')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                        </Modal>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(DeliveryCreation)
