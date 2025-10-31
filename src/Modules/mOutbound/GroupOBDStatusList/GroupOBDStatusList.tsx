import { Component } from 'react'
import { Button, Col, Row, Layout, Table, Select, Card, Checkbox, Tag, Modal } from 'antd'
import { SearchOutlined, PlusOutlined, CalendarOutlined, SaveOutlined, EditOutlined } from '@ant-design/icons';
import { IKeyValueData, IOBDLoadPointMapping } from './GroupOBDStatusListUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { OBDLoadPointMappingStoreCreation } from './GroupOBDStatusListStore.store';
import { OBDLoadPointMappingService } from './GroupOBDStatusListService.service';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import moment from 'moment';
import { AesEncryption } from '../../../common/EncryptionDecryption/EncDec';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

const { Content } = Layout;
const { Option } = Select;

class OBDLoadPointMapping extends Component<any, IOBDLoadPointMapping> {
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundServiceobj: OBDLoadPointMappingService;
    UserInfo: any;
    columns: any[];
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundServiceobj = new OBDLoadPointMappingService();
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
            OBDLoadPointMappingModifiedTable: [],
            DockDropdownData: [],
            DockID: 0,
            Dock: '',
            IsPickListCreate: 0,
            CustomerValue: [],
            VehicleNumbers: [],
            VehicleNumber: [],
            OBDNumber: "",
            LoadingPointID: 0,
            LoadingPoint: "",
            TokenNumber : "",
            TokenNumberDropdownData : [],
            VLPDStatus : "",
            VLPDStatusDropDown : [],
            VLPDStatusID : 0,
            isModalVisible : false,
            SelectedRow : []
        }
        this.columns = [
            { title: `${this.props.t('DeliveryCreation.Tenant_Name')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('DeliveryCreation.SO_Number')}`, dataIndex: 'OBDNumber' },
            { title: `${this.props.t('DeliveryCreation.SO_Date')}`, dataIndex: 'OBDDate' },
            { title: `${this.props.t('DeliveryCreation.SO_Type')}`, dataIndex: 'OBDTYPE' },
            {title : `${this.props.t('DeliveryCreation.Loading_Point')}`, dataIndex :'LoadingPoint', key:'LoadingPoint'},
            { title: `${this.props.t('DeliveryCreation.Vehicle_Number')}`, dataIndex: 'VehicleNumber' },
            {
                title: `${this.props.t('DeliveryCreation.Token_Number')}`,
                dataIndex: 'TokenNumber',
                align: 'center',
                render: (text: any, record: any, index: number) => (
                    <>
                        {text && (
                            <Tag color="geekblue" key={index} style={{ marginRight: '8px' }}>
                                {text}
                            </Tag>
                        )}
                        <EditOutlined
                            onClick={() => this.ShowEditModal(record)}
                        />
                    </>
                ),
            },
            { title: `${this.props.t('DeliveryCreation.Status')}`, dataIndex: 'Status' },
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
            LoadingPointDropdownData: [],
            TokenNumberDropdownData : [],
            VLPDStatusDropDown : []
        })
    }
    ShowEditModal = (record: any) => {
        this.setState({
            isModalVisible: true,
            SelectedRow: record,
            TokenNumber: record.TokenNumber || '',
            sticky_show : false
        });
    };
    handleCancelModel = () => {
        this.setState({
            isModalVisible: false,
            TokenNumber: '',
            SelectedRow: [],
            sticky_show : false
        });
    };

    SaveTokenNumber = async () => {
        const { SelectedRow, OBDLoadPointMappingModifiedTable, TokenNumber } = this.state;
        if (!TokenNumber || TokenNumber.trim() === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_Token_Number')}`);
            return;
        }
        const updatedTableData = OBDLoadPointMappingModifiedTable.map((row: any) => {
            if (row.OutboundID === SelectedRow.OutboundID) {
                return { ...row, TokenNumber: TokenNumber };
            }
            return row;
        });

        this.setState({
            OBDLoadPointMappingModifiedTable: updatedTableData,
            SelectedRow: [],
            TokenNumber: '',
            isModalVisible: false,
        });
        const TokenNumberServiceEntityObject = {
            OutboundID: SelectedRow.OutboundID,
            TokenNumber: TokenNumber,
        };
        const res: any  = await this.OutboundServiceobj.getTokenNumberService(TokenNumberServiceEntityObject);
        var getData = JSON.parse(res.data.result);
        if(res.status === 200){
            if (getData?.Table[0].S) {
                this.stickyText(true, 'success', 'Success', getData?.Table[0].S);
                return false
            }
            if (getData?.Table[0]?.N) {
                this.stickyText(true, 'error', 'Error', getData?.Table[0].N);
                return false
            }
        }
    }

    handleChangeQty(e: any, record: any) {
        const re = /^\d{0,5}(\.\d{0,4})?$/;
        var modifyqty = (e.target.value);
        var ReleaseOBDItemsDataTemp: any = this.state.OBDLoadPointMappingModifiedTable
        var index = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.OutboundID === record.OutboundID);
        if (e.target.value === "" || re.test(e.target.value)) {
            if (modifyqty > record.pendingqty) {
                e.preventDefault()
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`)
            }
            else {
                ReleaseOBDItemsDataTemp[index].modifyqty = modifyqty;
                this.setState({ OBDLoadPointMappingModifiedTable: ReleaseOBDItemsDataTemp, sticky_show: false });
            }
        }
        else {
            if (modifyqty > record.pendingqty) {
                e.preventDefault()
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`)
            }
            else {
                ReleaseOBDItemsDataTemp[index].modifyqty = modifyqty;
                this.setState({ OBDLoadPointMappingModifiedTable: ReleaseOBDItemsDataTemp, sticky_show: false });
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
            this.setState({ TenantID: 0, TenantName: "", SOType: '', DeliverySite: '', Customers: [], CustomerValue: [], Customerdropdown: [] })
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
    VLPDStatusAutoComplete = async (prefix: any) => {
        if (prefix === "") {
            this.setState({ VLPDStatus: '' });
        }
        this.ClearDropdownData();
        let TenantEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.OutboundServiceobj.getVLPDStatusService(TenantEntityObject);
        if (res.status === 200) {
            var getData = JSON.parse(res.data.result).Table;
            if (getData.length === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
            }
            else {
                var tempData: any = [];
                for (var i = 0; i < getData.length; i++) {
                   tempData.push({ key: getData[i].StatusID, value: getData[i].StatusName })
                }
                this.setState({ VLPDStatusDropDown: tempData, sticky_show: false });
            }
        }
    }
    onSelectVLPDStatus = (data: any) => {
        this.setState({ VLPDStatusID: data[0]?.key, VLPDStatus: data[0]?.value })
        this.ClearDropdownData();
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

    GetOBDData = async (flag: any) => {
        this.setState({ OBDLoadPointMappingModifiedTable: [] })
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        // if (!this.state.Customers.length) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_Customer')}`);
        //     return false;
        // }
        let tempIDs: any = []
        for (let i = 0; i < this.state.Customers.length; i++) {
            tempIDs.push(this.state.Customers[i].key)
        }
        let vehicles = this.state.VehicleNumber.map((data: any) => data.value);
        let OBDLoadPointMappingEntityObject =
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
            "VehicleNo": vehicles.toString(),
            "TokenNumber" : this.state.TokenNumber,
            "StatusID" : this.state.VLPDStatusID,
            "LoadingPointID" : this.state.LoadingPointID
        };
        const res: any = await OBDLoadPointMappingStoreCreation.getLoadingPointsStore(OBDLoadPointMappingEntityObject);
        if (res.length === 0) {
            if (flag === 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.NoData')}`);
                this.setState({ OBDLoadPointMappingModifiedTable: [] })
                return false;
            }
        }
        else {
            this.setState({ OBDLoadPointMappingModifiedTable: res, selectedRowKeys: [], OBDType: '' })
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
        this.setState({ CustomerID: [], CustomerName: '' });
        this.ClearDropdownData();
        let CustomerEntityObject = {
            "prefix": '',
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "AccountID": this.UserInfo.AccountID,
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
        this.setState({ DeliveryType: e, OBDLoadPointMappingModifiedTable: [], sticky_show: false })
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
    SaveLoadPoint = () => {
        const { selectedRowKeys, OBDLoadPointMappingModifiedTable } = this.state;
        const updatedTableData = OBDLoadPointMappingModifiedTable.map((row: any) => {
            if (selectedRowKeys.includes(row.OutboundID)) {
                return {
                    ...row,
                    LoadingPoint: this.state.LoadingPoint
                };
            }
            return row;
        });
        this.setState({ OBDLoadPointMappingModifiedTable: updatedTableData, selectedRowKeys: [], LoadingPoint: '', LoadingPointID: 0, sticky_show: false });
    }

    SubmitLoadPoint = async () => {
        const tableData = this.state.OBDLoadPointMappingModifiedTable;
        const rowsToSubmit = tableData.filter((row: any) => row.LoadingPoint && row.LoadingPoint.trim() !== '');

        if (rowsToSubmit.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryCreation_StickyMsg.Please_select_at_least_one_record')}`);
            return false;
        }
        let tempJsonData: any = rowsToSubmit.map((row: any) => ({
            OutboundID: row.OutboundID,
            LoadingPoint: row.LoadingPoint
        }));
        let OBDLoadPointMappingEntityObject =
        {
            "inputjson": JSON.stringify(tempJsonData),
            "Warehouseid": this.state.WarehouseID,
            "UserID": this.UserInfo.UserID,
            "TenantID": this.state.TenantID,
            "OutboundIDs": rowsToSubmit.map((row: any) => row.OutboundID).toString()
        };
        const res: any = await this.OutboundServiceobj.saveLoadingPointsService(OBDLoadPointMappingEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        if (res.status === 200) {
            if (getData[0]?.S) {
                this.stickyText(true, 'success', 'Success', getData[0].S);
                setTimeout(() => {
                    this.setState({ sticky_show: false });
                }, 10000);
                this.GetOBDData(1);
            }
            else if (getData[0]?.N) {
                this.stickyText(true, 'error', 'Error', getData[0].N);
            }
            else {
                this.stickyText(true, 'error', 'Error', `${this.props.t('DeliveryCreation_StickyMsg.Error')}`);
            }
        }
    }

    async componentDidMount() {
        document.title = "FalconWMS - Group OBD Creation";
    };

    render() {
        const { t } = this.props;
        const { selectedRowKeys } = this.state;
        const rowSelection = { selectedRowKeys, onChange: this.onSelectChange, getCheckboxProps: (record: any) => ({disabled: record.LoadingPoint ? true : false})};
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
                                    </div>
                                </Col>
                                <Col span={6} className='gutter-row' style={{paddingLeft: '0px', paddingRight: '0px'}}>
                                    <Select
                                        mode="multiple"
                                        size="middle"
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
                                    {/* <span className="required-label"></span> */}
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
                                        {/* <span className="required-label"></span> */}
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
                                <Col className='gutter-row' span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.VLPDStatusDropDown}
                                            defaultValue={this.state.VLPDStatus}
                                            onValueSelect={this.onSelectVLPDStatus}
                                            AutocompleteOnChange={this.VLPDStatusAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.VLPDStatus}
                                            label={t('DeliveryCreation.Status')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className='gutter-row button-alignment' span={24}>
                                    <Button onClick={() => this.GetOBDData(0)}>{this.props.t('DeliveryCreation.Get_Data')}</Button>
                                </Col>
                            </Row>
                            {this.state.OBDLoadPointMappingModifiedTable <= 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24} className="Table_Scroll">
                                            <Table
                                                rowKey="OutboundID"
                                                columns={this.columns}
                                                // rowSelection={rowSelection}
                                                dataSource={this.state.OBDLoadPointMappingModifiedTable}
                                                scroll={{ x: 'max-content' }}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: this.state.OBDLoadPointMappingModifiedTable !== undefined ? this.state.OBDLoadPointMappingModifiedTable.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                        <Modal
                            visible={this.state.isModalVisible}
                            title={this.props.t('DeliveryCreation.Token_Number')}
                            onCancel={this.handleCancelModel}
                            onOk={this.handleCancelModel}
                            footer={[
                                <Button onClick={this.SaveTokenNumber}><SaveOutlined style={{ fontSize: '10px' }} />{this.props.t('DeliveryCreation.Save')}</Button>
                            ]}
                        >
                            <Row gutter={16}>
                                <Col className="gutter-row" span={24}>
                                    <div className="divFlex">
                                        <input
                                            type="text"
                                            placeholder="Enter Token Number"
                                            value={this.state.TokenNumber || ''}
                                            onChange={(e) => this.setState({ TokenNumber: e.target.value })}
                                        />
                                        <label>{t('DeliveryCreation.Token_Number')}</label>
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

export default withTranslation()(OBDLoadPointMapping)
