import { Layout, Collapse, Row, Col, Button, Checkbox, Tooltip, Table, Modal } from 'antd';
import { RollbackOutlined, DeleteOutlined, CalendarOutlined, ClearOutlined } from '@ant-design/icons';
import { SearchOutlined, PlusOutlined, CloseOutlined, SaveOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import React, { MouseEventHandler } from 'react';
import { ICycleCountDetails, IKeyValueData } from './CycleCountDetailsUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CycleCountDetailsStoreCreation } from './CycleCountDetailsStore.store';
import { CycleCountDetailsService } from './CycleCountDetailsService.service';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import moment from 'moment';
import StickyText from '../../../common/StickyText/StickyText';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
const { Panel } = Collapse;
const { Content } = Layout;


@observer
class CycleCountDetails extends React.Component<any, ICycleCountDetails> {
    columns: any = [];
    AccountDropdownEntityObject: any = [];
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    CycleCountDetailsServiceObj: CycleCountDetailsService;
    ZoneEntityObject: any = [];
    WarehouseDropdownEntityObject: any = [];
    FastMovingLocsTransferListEntityObject: any = [];
    FrequencyEntityObject: any = [];
    CycleCountTypeEntityObject: any = [];
    DeleteMaterialTransferEntityObject: any = [];
    CycleCountDetailsEntityObject: any = [];
    EntityConfigureListEntityObject: any = [];
    CycleCountHeaderEntityObject: any = [];
    RacksEntityObject: any = [];
    EntityDataEntityObject: any = [];
    CycleCountEntityObject: any = [];
    SaveupdateCycleCountHeaderEntityObject: any = [];
    SaveupdateEntityConfigureEntityObject: any = [];
    DeleteEntityConfigureEntityObject: any = [];
    handleOk: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.CycleCountDetailsServiceObj = new CycleCountDetailsService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            loading: false,
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            AccountDropdownData: [],
            WHDropdownData: [],
            ZoneDropdownData: [],
            CCTypeDropdownData: [],
            FrequencyDropdownData: [],
            CCEntityDropdownData: [],
            UserDropdownData: [],
            FromRackDropdownData: [],
            ToRackDropdownData: [],
            FromColumnDropdownData: [],
            ToColumnDropdownData: [],
            FromLevelDropdownData: [],
            ToLevelDropdownData: [],
            SKUDropdownData: [],
            AccountID: 0,
            CCM_MST_Freequency_ID: 0,
            FreequencyName: '',
            CCM_MST_CycleCount_ID: 0,
            CycleCountName: '',
            WarehouseID: 0,
            WHCode: '',
            AM_MST_Account_ID: 0,
            Account: '',
            ZoneId: 0,
            ZoneCode: '',
            ZoneName: '',
            AccountCycleCountName: '',
            CycleCountDuration: '',
            ValidThru: '',
            ValidFrom: '',
            Remarks: '',
            IsActive: 1,
            Active: 1,
            UserID: 0,
            FirstName: '',
            IsBlindCycleCount: 1,
            Entity_ID: 0,
            CCM_MST_CycleCountEntity_ID: 0,
            NewCCM_CNF_AccountCycleCountDetail_ID: 0,
            CycleCountEntityName: '',
            LocationRackID: 0,
            LocationRack: '',
            LocationColumnID: 0,
            LocationColumn: '',
            LocationLevelID: 0,
            LocationLevel: '',
            FromRackID: 0,
            FromLocationRack: '',
            FromColumnID: 0,
            FromLocationColumn: '',
            FromLevelID: 0,
            FromLocationLevel: '',
            ToRackID: 0,
            ToLocationRack: '',
            ToColumnID: 0,
            ToLocationColumn: '',
            ToLevelID: 0,
            ToLocationLevel: '',
            CCM_CNF_AccountCycleCountDetail_ID: 0,
            StatusName: "",
            FrequenctDropdownList: [],
            maxCycleCountDays: 0,
            CycleTimeInDays: 0,
            date: new Date().toLocaleString("en-AU"),
            MCode: "",
            MaterialMasterID: 0,
            ShipmentDate: "",
            SVRemarks: "",
            DeleteConfirmationShow: false,
            ccid: 0,
            id: 0,
            DeleteMessage: '',
            DeleteMessageTitle: ''
        }
        this.columns = [
            { title: `${this.props.t('CycleCountDetails.S_No')}`, dataIndex: 'SNO', render: (text: any, record: any, index: any) => (index + 1) },
            { title: `${this.props.t('CycleCountDetails.Cycle_Count_Entity')}`, dataIndex: 'CycleCountEntityName' },
            { title: `${this.props.t('CycleCountDetails.User')}`, dataIndex: 'FirstName' },
            { title: `${this.props.t('CycleCountDetails.SKU')}`, dataIndex: 'MCode', render: (text: any) => <span className='Nowrap'>{text}</span> },
            { title: `${this.props.t('CycleCountDetails.Rack')}`, dataIndex: 'Rack' },
            { title: `${this.props.t('CycleCountDetails.Column')}`, dataIndex: 'Column' },
            { title: `${this.props.t('CycleCountDetails.Level')}`, dataIndex: 'Level' },
            { title: 'ID', dataIndex: 'CCM_MST_CycleCountEntity_ID', className: "display_none" },
            {
                title: `${this.props.t('CycleCountDetails.Active')}`, dataIndex: 'IsActive',
                render: (text: any, record: any, index: any) =>
                    <span>
                        {text === true ? `${this.props.t('CycleCountDetails.Yes')}` : `${this.props.t('CycleCountDetails.No')}`}
                    </span>
            },
            {
                title: `${this.props.t('CycleCountDetails.Delete')}`,
                dataIndex: '',
                textAlign: 'center',
                render: (text: any, record: any, index: any) =>
                    <>
                        {this.state.StatusName === "Initiated" || this.state.StatusName === "Completed" ? null :
                            <span onClick={(event) => this.ConfirmDeleteEntityConfigure(record)}>
                                <Tooltip placement="left" title={this.props.t('CycleCountDetails.Delete')}>
                                    <DeleteOutlined />
                                </Tooltip>
                            </span>
                        }
                    </>
            },
        ]/*.filter(item => !item.hidden)*/;
        this.handleOk = () => {
            setTimeout(() => {
                this.setState({ loading: false, visible: false, sticky_show: false });
            }, 3000);
        };
        this.handleCancel = () => {
            this.setState({
                CCM_MST_CycleCountEntity_ID: 0,
                CycleCountEntityName: '',
                Entity_ID: 0,
                UserID: 0,
                MaterialMasterID:0,
                MCode:"",
                FirstName: '',
                FromRackID: 0,
                FromLocationRack: '',
                FromColumnID: 0,
                FromLocationColumn: "",
                FromLevelID: 0,
                FromLocationLevel: "",
                ToRackID: 0,
                ToLocationRack: "",
                ToColumnID: 0,
                ToLocationColumn: "",
                ToLevelID: 0,
                ToLocationLevel: "",
                sticky_show: false,
                visible: false
            });
        };
    }
    showModal = (record: any) => {
        this.componentDidMount();
        if (this.state.StatusName === "Initiated" || this.state.StatusName === "Completed") {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Intiated'));
            return false;
        }
        if (record.CCM_CNF_AccountCycleCountDetail_ID) {
            this.setState({
                ...record,
                sticky_show: false,
                visible: true
            })
        } else {
            this.setState({
                CCM_MST_CycleCountEntity_ID: 0,
                CycleCountEntityName: '',
                Entity_ID: 0,
                UserID: 0,
                FirstName: '',
                FromRackID: 0,
                FromLocationRack: '',
                FromColumnID: 0,
                FromLocationColumn: "",
                FromLevelID: 0,
                FromLocationLevel: "",
                ToRackID: 0,
                ToLocationRack: "",
                ToColumnID: 0,
                ToLocationColumn: "",
                ToLevelID: 0,
                ToLocationLevel: "",
                sticky_show: false,
                visible: true
            })
        }
    };
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            AccountDropdownData: [],
            WHDropdownData: [],
            ZoneDropdownData: [],
            CCTypeDropdownData: [],
            FrequencyDropdownData: [],
            CCEntityDropdownData: [],
            UserDropdownData: [],
            FromRackDropdownData: [],
            ToRackDropdownData: [],
            FromColumnDropdownData: [],
            ToColumnDropdownData: [],
            FromLevelDropdownData: [],
            ToLevelDropdownData: [],
            SKUDropdownData: []
        })
    }

    AccountAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ AccountID: 0, Account: '' });
        }
        this.ClearDropdownData()
        this.AccountDropdownEntityObject = {
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(this.AccountDropdownEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].AccountID, value: getData[i].Account })
            }
        }
        this.setState({ AccountDropdownData: tempData });
    }
    onSelectAccount = (data: IKeyValueData[]) => {
        this.setState({ AccountID: data[0].key, Account: data[0].value })
        this.ClearDropdownData()
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', ZoneId: 0, ZoneCode: "" });
        }
        this.ClearDropdownData()
        this.WarehouseDropdownEntityObject = {
            "UserID": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(this.WarehouseDropdownEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData, sticky_show: false });
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, ZoneId: 0, ZoneCode: "" })
        this.ClearDropdownData()
    }
    ZonesAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ ZoneId: 0, ZoneCode: '' });
        }
        this.ClearDropdownData()
        this.ZoneEntityObject = {
            "WarehouseID": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetZonesDropDownService(this.ZoneEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].LOC_CNF_Zone_ID, value: getData[i].ZoneName })
            }
        }
        this.setState({ ZoneDropdownData: tempData, sticky_show: false });
    }
    onSelectZones = (data: IKeyValueData[]) => {
        this.setState({ ZoneId: data[0].key, ZoneCode: data[0].value })
        this.ClearDropdownData()
    }
    CycleCountTypeAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CCM_MST_CycleCount_ID: 0, CycleCountName: '' });
        }
        this.ClearDropdownData()
        this.CycleCountTypeEntityObject = {
            "cycleCount_ID": 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCCListDataService(this.CycleCountTypeEntityObject);
        var getData = JSON.parse(res.data.result).Table1;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CCM_MST_CycleCount_ID, value: getData[i].CCName })
            }
        }
        this.setState({ CCTypeDropdownData: tempData, sticky_show: false });
    }
    onSelectCycleCountType = (data: IKeyValueData[]) => {
        this.setState({ CCM_MST_CycleCount_ID: data[0].key, CycleCountName: data[0].value })
        this.ClearDropdownData()
    }
    FrequencyAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CCM_MST_Freequency_ID: 0, FreequencyName: '' });
        }
        this.ClearDropdownData()
        this.FrequencyEntityObject = {
            "cycleCount_ID": 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCCListDataService(this.FrequencyEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        var FrequenctDropdownList = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                let days = getData[i].CycleTimeInDays === 1 ? 'Day' : 'Days';
                let value = getData[i].CycleTimeInDays + ' ' + days;
                tempData.push({ key: getData[i].CCM_MST_Freequency_ID, value: value })
                FrequenctDropdownList.push({
                    key: getData[i].CCM_MST_Freequency_ID,
                    value: value,
                    days: getData[i].CycleTimeInDays
                })
            }
        }
        this.setState({ FrequencyDropdownData: tempData, sticky_show: false, FrequenctDropdownList: FrequenctDropdownList });
    }
    onSelectFrequency = (data: IKeyValueData[]) => {
        var value = data[0].value;
        let FrequencyList: any = this.state.FrequenctDropdownList.find(item => item.value === value);
        var maxCycleCountDays = FrequencyList.days;
        this.setState({ CCM_MST_Freequency_ID: data[0].key, FreequencyName: data[0].value, sticky_show: false, maxCycleCountDays: maxCycleCountDays })
        this.ClearDropdownData()
    }
    CycleCountEntityAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ CCM_MST_CycleCountEntity_ID: 0, CycleCountEntityName: '' });
        }
        this.ClearDropdownData()
        this.CycleCountEntityObject = {
            "cycleCount_ID": 0
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCCListDataService(this.CycleCountEntityObject);
        var getData = JSON.parse(res.data.result).Table2;
        var tempData = [];

        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CCM_MST_CycleCountEntity_ID, value: getData[i].CC_EntityName })
            }
        }
        this.setState({ CCEntityDropdownData: tempData, sticky_show: false });
    }
    onSelectCycleCountEntity = (data: IKeyValueData[]) => {
        this.setState({ CCM_MST_CycleCountEntity_ID: data[0].key, CycleCountEntityName: data[0].value })
        this.ClearDropdownData()
    }
    UserAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ UserID: 0, FirstName: '' });
        }
        this.ClearDropdownData()
        this.EntityDataEntityObject = {
            "prefix": prefix,
            "tenantID": this.UserInfo.TenantID,
            "AccountID": this.UserInfo.AccountID,
            "WarehouseID": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCC_UserDropDownService(this.EntityDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ UserDropdownData: tempData, sticky_show: false });
    }
    onSelectEntityData = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FirstName: data[0].value })
        this.ClearDropdownData()
    }
    FromRacksAutoComplete = async (prefix: string) => {
        this.setState({ LocationRackID: 0, LocationRack: '' });
        this.ClearDropdownData()
        var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetRackService(this.RacksEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ FromRackDropdownData: tempData, sticky_show: false });
    }
    onSelectFromRacks = (data: IKeyValueData[]) => {
        this.setState({ FromRackID: data[0].key, FromLocationRack: data[0].value, sticky_show: false })
        this.ClearDropdownData()
    }
    ToRacksAutoComplete = async (prefix: string) => {
        this.setState({ LocationRackID: 0, LocationRack: '' });
        this.ClearDropdownData()
        var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetRackService(this.RacksEntityObject);

        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ ToRackDropdownData: tempData, sticky_show: false });
    }
    onSelectToRacks = (data: IKeyValueData[]) => {
        this.setState({ ToRackID: data[0].key, ToLocationRack: data[0].value, sticky_show: false })
    }
    FromColumnsAutoComplete = async (prefix: string) => {
        this.setState({ LocationColumnID: 0, LocationColumn: '' });
        this.ClearDropdownData()
        // var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetColumnListService(this.RacksEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].VALUE })
            }
        }
        this.setState({ FromColumnDropdownData: tempData });
    }
    onSelectFromColumns = (data: IKeyValueData[]) => {
        this.setState({ FromColumnID: data[0].key, FromLocationColumn: data[0].value, sticky_show: false })
        this.ClearDropdownData()
    }
    ToColumnsAutoComplete = async (prefix: string) => {
        this.setState({ LocationColumnID: 0, LocationColumn: '' });
        this.ClearDropdownData()
        // var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetColumnListService(this.RacksEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].VALUE })
            }
        }
        this.setState({ ToColumnDropdownData: tempData });
    }
    onSelectToColumns = (data: IKeyValueData[]) => {
        this.setState({ ToColumnID: data[0].key, ToLocationColumn: data[0].value, sticky_show: false })
    }
    FromLevelsAutoComplete = async (prefix: string) => {
        this.setState({ LocationLevelID: 0, LocationLevel: '' });
        this.ClearDropdownData()
        // var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetLevelListService(this.RacksEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ FromLevelDropdownData: tempData, sticky_show: false });
    }
    onSelectFromLevels = (data: IKeyValueData[]) => {
        this.setState({ FromLevelID: data[0].key, FromLocationLevel: data[0].value, sticky_show: false })
        this.ClearDropdownData()
    }
    ToLevelsAutoComplete = async (prefix: string) => {
        this.setState({ LocationLevelID: 0, LocationLevel: '' });
        this.ClearDropdownData()
        // var AccountCycleCount = this.props.match.params.CCID === undefined || this.props.match.params.CCID === null || this.props.match.params.CCID === "" || this.props.match.params.CCID === "0" ? 0 : Number(this.props.match.params.CCID)
        this.RacksEntityObject = {
            "ZoneID": this.state.ZoneId
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetLevelListService(this.RacksEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].ID, value: getData[i].Value })
            }
        }
        this.setState({ ToLevelDropdownData: tempData, sticky_show: false });
    }
    onSelectToLevels = (data: IKeyValueData[]) => {
        this.setState({ ToLevelID: data[0].key, ToLocationLevel: data[0].value, sticky_show: false })
        this.ClearDropdownData()
    }
    SKUAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ MaterialMasterID: 0, MCode: '' });
        }
        this.ClearDropdownData()
        this.EntityDataEntityObject = {
            "prefix": prefix,
            "tenantID": this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetCC_MaterialsDropDownService(this.EntityDataEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData, sticky_show: false });
    }
    onSelectSKU = (data: IKeyValueData[]) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
        this.ClearDropdownData()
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
    async IsActiveCheck(e: any) {

        if (e.target.checked) {
            this.setState({ IsActive: 1, sticky_show: false })
        }
        else {
            this.setState({ IsActive: 0, sticky_show: false })
        }
    }
    SaveUpdateCycleCountHeader = async () => {
        if (this.state.WarehouseID === 0 || this.state.WarehouseID === undefined || this.state.WarehouseID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.ZoneId === 0 || this.state.ZoneId === undefined || this.state.ZoneId === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Zone'));
            return false;
        }
        if (this.state.CCM_MST_CycleCount_ID === 0 || this.state.CCM_MST_CycleCount_ID === undefined || this.state.CCM_MST_CycleCount_ID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Cycle_Count_Type'));
            return false;
        }
        if (this.state.AccountCycleCountName === '' || this.state.AccountCycleCountName === undefined || this.state.AccountCycleCountName === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Ente_Cycle_Count_Name'));
            return false;
        }
        if (this.state.CCM_MST_Freequency_ID === 0 || this.state.CCM_MST_Freequency_ID === undefined || this.state.CCM_MST_Freequency_ID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Frequency'));
            return false;
        }
        if (this.state.CycleCountDuration === '' || this.state.CycleCountDuration === undefined || this.state.CycleCountDuration === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Enter_Cycle_Count_Duration'));
            return false;
        }
        if (this.state.ValidFrom === '' || this.state.ValidFrom === undefined || this.state.ValidFrom === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Enter_Valid_From'));
            return false;
        }
        this.SaveupdateCycleCountHeaderEntityObject = {
            "xml": {
                "AM_MST_Account_ID": this.UserInfo.AccountID,
                "WarehouseID": this.state.WarehouseID,
                "ZoneId": this.state.ZoneId,
                "TenantId": 0,//CCM_MST_CycleCount_ID
                "CCM_MST_CycleCount_ID": this.state.CCM_MST_CycleCount_ID,
                "AccountCycleCountName": this.state.AccountCycleCountName.trim(),
                "CCM_MST_Freequency_ID": this.state.CCM_MST_Freequency_ID,
                "CycleCountDuration": this.state.CycleCountDuration.toString(),
                "IsDeleted": 0,
                "Remarks": this.state.Remarks.trim(),
                "IsBlindCycleCount": this.state.IsBlindCycleCount.toString(),
                "IsActive": this.state.IsActive,
                "CCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCID),
                "CreatedBy": 0,
                "UpdatedBy": 0,
                "CreatedOn": 0,
                "UpdatedOn": 0,
                "NewCCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCID),
                "ValidFrom": this.state.ValidFrom,
                "ValidThru": this.state.ValidThru,
            },
            "LanguageType": "en",
            "updatedBy": this.UserInfo.UserID,
            "CCM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCID),
            "TenantId": this.UserInfo.TenantID,
        }
        const res: any = await this.CycleCountDetailsServiceObj.UpsertCycleCountHeaderDetailsService(this.SaveupdateCycleCountHeaderEntityObject);
        if (res.status === 200) {
            var getData: any = [];
            if (res.data?.result === "-5") {
                this.stickyText(true, 'warning', 'Warning', "CycleCount name already exists and is not the record being updated");
                this.componentDidMount();
            }
            else {
                getData = JSON.parse(res.data?.result)?.Table;
                var ID = Number(getData[0]?.CycleState);
                if (ID === 4) {
                    this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Header_Details_Updated_Successfully'));
                }
                else if (ID === 2) {
                    this.stickyText(true, 'warning', 'Warning', "User can update only valid to,  as cc is already completed");
                }
                else if (ID === 1) {
                    this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Intiated'));
                }
                else if (ID === 3) {
                    this.stickyText(true, 'warning', 'Warning', "Cannot update this cycle count, as there is no sequence.");
                }
                else {
                    this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Header_Details_Saved_Successfully'));
                    setTimeout(() => { this.props.history.push(`${`/Orders/HouseKeeping/CycleCountDetails/${getData[0]?.CycleCountID}`}`) }, 2000)
                }
            }
        }
        CycleCountDetailsStoreCreation.ClearStore();
        setTimeout(() => { this.componentDidMount(); }, 3000);
    }

    // SaveUpdateCycleCountShipmentDate = async () => {
    //     if (this.state.ShipmentDate === "" || this.state.ShipmentDate === undefined || this.state.ShipmentDate === null) {
    //         this.stickyText(true, 'warning', 'Warning', 'Please Select Shipment Date');
    //         return false;
    //     }
    //     if (this.state.SVRemarks === "" || this.state.SVRemarks === undefined || this.state.SVRemarks === null) {
    //         this.stickyText(true, 'warning', 'Warning', 'Please enter remarks');
    //         return false;
    //     }
    //     this.SaveupdateCycleCountHeaderEntityObject = {
    //         "ccid": this.props.match.params.CCID,
    //         "remarks": this.state.SVRemarks,
    //         "filename": "",
    //         "shipmentVerifiedDate": this.state.ShipmentDate
    //     }
    //     const res: any = await this.CycleCountDetailsServiceObj.SaveUpdateCycleCountDetailsService(this.SaveupdateCycleCountHeaderEntityObject);
    //     if (res.status === 200) {
    //         var getData = [];
    //         getData = JSON.parse(res.data.result);
    //         var ID = Number(getData);
    //         if (ID === 4) {
    //             this.stickyText(true, 'error', 'Error', this.props.t('CycleCountDetails_StickyMsg.internal_server_error'));
    //             this.componentDidMount();
    //         }
    //         else if (ID === 1) {
    //             this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Header_Details_Updated_Successfully'));
    //             this.componentDidMount();
    //         }
    //         else if (ID === 5) {
    //             this.stickyText(true, 'error', 'Error', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Name_Already_Exists'));
    //             this.componentDidMount();
    //         }
    //         else if (ID === -1) {
    //             this.stickyText(true, 'error', 'Error', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Intiated'));
    //             this.componentDidMount();
    //         }
    //         else {
    //             this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Header_Details_Saved_Successfully'));
    //             setTimeout(() => { this.props.history.push(`${`/Orders/HouseKeeping/CycleCountList`}`) }, 2000)
    //             this.componentDidMount();
    //         }
    //     }
    //     CycleCountDetailsStoreCreation.ClearStore();
    //     setTimeout(() => { this.componentDidMount(); }, 3000);
    // }
    async ActiveCheck(e: any) {

        if (e.target.checked) {
            this.setState({ Active: 1, sticky_show: false })
        }
        else {
            this.setState({ Active: 0, sticky_show: false })
        }
    }
    async SaveUpdateEntityConfigure() {
        if (this.state.CCM_MST_CycleCountEntity_ID === 0 || this.state.CCM_MST_CycleCountEntity_ID === undefined || this.state.CCM_MST_CycleCountEntity_ID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Cycle_Count_Entity'));
            return false;
        }
        if (this.state.UserID === 0 || this.state.UserID === undefined || this.state.UserID === null) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_User'));
            return false;
        }
        else if (this.state.CCM_MST_CycleCountEntity_ID === 5) {
            if (this.state.FromRackID === 0 || this.state.FromRackID === undefined || this.state.FromRackID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_From_Rack'));
                return false;
            }
            if (this.state.FromColumnID === 0 || this.state.FromColumnID === undefined || this.state.FromColumnID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_select_From_Column'));
                return false;
            }
            if (this.state.FromLevelID === 0 || this.state.FromLevelID === undefined || this.state.FromLevelID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_From_Level'));
                return false;
            }
            if (this.state.ToRackID === 0 || this.state.ToRackID === undefined || this.state.ToRackID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_To_Rack'));
                return false;
            }
            if (this.state.ToColumnID === 0 || this.state.ToColumnID === undefined || this.state.ToColumnID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_To_Column'));
                return false;
            }
            if (this.state.ToLevelID === 0 || this.state.ToLevelID === undefined || this.state.ToLevelID === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_To_Level'));
                return false;
            }

        }
        else {
            if (this.state.MCode === "" || this.state.MCode === undefined || this.state.MCode === null) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_User'));
                return false;
            }

        }

        this.SaveupdateEntityConfigureEntityObject = {
            "data": {
                "CCM_MST_CycleCountEntity_ID": this.state.CCM_MST_CycleCountEntity_ID,
                "entity_ID": this.state.UserID,
                "fromRackID": this.state.FromRackID,
                "fromColumnID": this.state.FromColumnID,
                "fromLevelID": this.state.FromLevelID,
                "toRackID": this.state.ToRackID,
                "toColumnID": this.state.ToColumnID,
                "toLevelID": this.state.ToLevelID,
                "ccM_CNF_AccountCycleCountDetail_ID": this.state.CCM_CNF_AccountCycleCountDetail_ID,
                "createdBy": this.UserInfo.UserID,
                "updatedBy": this.UserInfo.UserID,
                "createdOn": "",
                "updatedOn": "",
                "newCCM_CNF_AccountCycleCountDetail_ID": this.state.CCM_CNF_AccountCycleCountDetail_ID,
                "ccM_CNF_AccountCycleCount_ID": this.props.match.params.CCID,
                "ccM_MST_CycleCount_ID": this.state.CCM_MST_CycleCount_ID,
                "isActive": this.state.Active,
                "isDeleted": 0,
            },

            "CountQuantity": 0,
            "materialMasterID": this.state.MaterialMasterID,
            "userID": this.state.UserID
        }
        const res: any = await this.CycleCountDetailsServiceObj.SaveUpdateEntityConfigurationListService(this.SaveupdateEntityConfigureEntityObject);

        if (res.status === 200) {
            this.setState({ visible: false, sticky_show: false });
            var getData = [];
            getData = JSON.parse(res.data.result);
            var ID = Number(getData[0].N);
            if (ID === 1) {
                this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Entity_Configure_List_Saved_Successfully'));
                setTimeout(() => { this.componentDidMount(); }, 3000);
            }
            else if (ID === -1) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_select_single_entity'));
                setTimeout(() => { this.componentDidMount(); }, 3000);
            }
            else if (ID === -2) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Record_already_available'));
                setTimeout(() => { this.componentDidMount(); }, 3000);
            }
            else if (ID === -3) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.No_Data_Found'));
            }
            else if (ID === -4) {
                this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cannot_add_this_entity_as_it_is_already_Initiated_or_completed'));
            }
            setTimeout(() => { this.componentDidMount(); }, 3000);
        }
    }

    async ConfirmDeleteEntityConfigure(record: any) {
        this.setState({
            DeleteConfirmationShow: true,
            ccid: record.CCM_CNF_AccountCycleCount_ID,
            id: record.CCM_CNF_AccountCycleCountDetail_ID,
            DeleteMessage: `${this.props.t('ReceivingDockComponent_StickyMsg.Are_you_sure_you_want_to_delete')}`,
            sticky_show: false,
        })
    }

    DeleteEntityConfigure = async (deleteconfirmation: boolean) => {
        this.setState({ DeleteConfirmationShow: false, sticky_show: false })
        if (deleteconfirmation) {
            this.DeleteEntityConfigureEntityObject = {
                "ccid": this.state.ccid,
                "id": this.state.id,
                "userID": this.UserInfo.UserID
            }
            const res: any = await this.CycleCountDetailsServiceObj.DeleteEntityConfigurationListService(this.DeleteEntityConfigureEntityObject);
            if (res.status === 200) {
                var getData = JSON.parse(res.data.result);
                if (Number(getData) === 1) {
                    this.stickyText(true, 'warning', 'Warning', "Cannot delete this cycle count, as it is already initiated");
                }
                else if (Number(getData) === 2) {
                    this.stickyText(true, 'success', 'Success', this.props.t('CycleCountDetails_StickyMsg.Entity_Configure_List_Deleted_Successfully'));
                    setTimeout(() => {
                        this.componentDidMount()
                    }, 2000)
                }

            }
        }
    }
    disableFutureDate = () => {
        const today = new Date();
        today.setDate(today.getDate() + 0);
        const dd = String(today.getDate()).padStart(2, "0");
        const mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
        const yyyy = today.getFullYear();
        return yyyy + "-" + mm + "-" + dd;
    };
    clearpop = () => {
        this.setState({
            CCM_MST_CycleCountEntity_ID: 0,
            CycleCountEntityName: '',
            Entity_ID: 0,
            UserID: 0,
            MaterialMasterID: 0,
            MCode: "",
            FirstName: '',
            FromRackID: 0,
            FromLocationRack: '',
            FromColumnID: 0,
            FromLocationColumn: "",
            FromLevelID: 0,
            FromLocationLevel: "",
            ToRackID: 0,
            ToLocationRack: "",
            ToColumnID: 0,
            ToLocationColumn: "",
            ToLevelID: 0,
            ToLocationLevel: "",
            sticky_show: false,
            visible: true
        })
    }
    async componentDidMount() {
        document.title = "FalconWMS - Cycle Count Details";
        this.CycleCountDetailsEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "userID": this.UserInfo.UserID,
            "ccM_CNF_AccountCycleCount_ID": this.props.match.params.CCID
        }
        if (this.props.match.params.CCID !== "0") {
            const getData: any = await CycleCountDetailsStoreCreation.GetCycleCountDetailsStore(this.CycleCountDetailsEntityObject);

            if (getData.length) {
                var IsBlindCycleCount = getData[0].IsBlindCycleCount === true ? 1 : 0;
                var IsActive = getData[0].IsActive === true ? 1 : 0;
                this.setState({ ...getData[0], IsBlindCycleCount: IsBlindCycleCount, IsActive: IsActive, sticky_show:false })
                this.EntityConfigureListEntityObject = {
                    "aM_MST_Account_ID": this.UserInfo.AccountID,
                    "ccM_CNF_AccountCycleCount_ID": Number(this.props.match.params.CCID)
                }
                await CycleCountDetailsStoreCreation.GetEntityConfigurationListStore(this.EntityConfigureListEntityObject)
                this.CycleCountHeaderEntityObject = {
                    "accountID": this.UserInfo.AccountID,
                    "cycleCount_ID": Number(this.props.match.params.CCID)
                }
                const getData1: any = await CycleCountDetailsStoreCreation.GetShipmentVerificationListStore(this.CycleCountHeaderEntityObject)
                this.setState({ ShipmentDate: getData1[0].ShipmentVerificationDate, SVRemarks: getData1[0].SVRemarks, sticky_show:false })
            }
            else {
                LoginStoreCreation.ErrorURL(true)
            }

        }

    }

    public handleChange = (e: any) => {

        var input = e.target.value.replace(/  +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        if (e.target.name === "CycleCountDuration") {
            if (e.target.value === "") {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
            else {
                const re = /^([1-9][0-9]*)$/;
                if (re.test(e.target.value)) {
                    var maxCycleCountDays = Number(e.target.value);
                    if (this.state.CCM_MST_Freequency_ID === 0) {
                        this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Please_Select_Frequency_Type'));
                    }
                    else if (this.state.maxCycleCountDays === 0) {
                        if (this.state.CycleTimeInDays < maxCycleCountDays) {
                            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Duration_days_should_not_be_greater_than_frequency'));
                            setTimeout(() => {
                                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
                            }, 3000);
                        }
                        else {
                            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
                        }
                    }
                    else {
                        if (this.state.maxCycleCountDays < maxCycleCountDays) {
                            this.stickyText(true, 'warning', 'Warning', this.props.t('CycleCountDetails_StickyMsg.Cycle_Count_Duration_days_should_not_be_greater_than_frequency'));
                            setTimeout(() => {
                                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
                            }, 3000);
                        }
                        else {
                            this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
                        }
                    }
                }
                else {
                    this.setState({ ...this.state, [e.target.name]: "", sticky_show: false })
                }
            }
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    handleChange1 = (e: any) => {
        this.setState({ IsActive: e.target.checked, sticky_show: false });
    };

    render() {
        let Account = this.state.Account;
        if (isNaN(this.props.id)) {
            Account = this.UserInfo.Account;
        }
        const { visible } = this.state;
        const CycleCountDetailsData = this.state;
        const { EntityConfigurationList } = CycleCountDetailsStoreCreation;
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
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.DeleteEntityConfigure}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Row gutter={16}>
                            <Col span={18}>
                            </Col>
                            <Col span={6} className="gutter-row button-alignment">
                                <NavLink className="nav-link " exact to='./../CycleCountList'>
                                    <Button ><RollbackOutlined />{this.props.t('CycleCountDetails.Back_To_List')}</Button>
                                </NavLink>
                            </Col>
                        </Row>
                        <Collapse defaultActiveKey={[1, 2, 3]}>
                            <Panel header={this.props.t('CycleCountDetails.Cycle_Count_Header')} key="1">
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.AccountDropdownData}
                                                onValueSelect={this.onSelectAccount}
                                                AutocompleteOnChange={this.AccountAutoComplete}
                                                aPICallRequired={true}
                                                defaultValue={Account}
                                                PrefixMinLenght={0}
                                                disabled={true}
                                                key={Account}
                                                label={this.props.t('CycleCountDetails.Account')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.WHDropdownData}
                                                onValueSelect={this.onSelectWarehouse}
                                                defaultValue={this.state.WHCode}
                                                AutocompleteOnChange={this.WarehouseAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                key={this.state.WHCode}
                                                label={this.props.t('CycleCountDetails.Warehouse_Code')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.ZoneDropdownData}
                                                onValueSelect={this.onSelectZones}
                                                defaultValue={this.state.ZoneCode}
                                                AutocompleteOnChange={this.ZonesAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.ZoneCode}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                label={this.props.t('CycleCountDetails.Zone_Code')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.CCTypeDropdownData}
                                                onValueSelect={this.onSelectCycleCountType}
                                                defaultValue={this.state.CycleCountName}
                                                AutocompleteOnChange={this.CycleCountTypeAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.CycleCountName}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                label={this.props.t('CycleCountDetails.Cycle_Count_Type')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required autoComplete='off'
                                                name="AccountCycleCountName"
                                                value={CycleCountDetailsData.AccountCycleCountName}
                                                onChange={this.handleChange}
                                                maxLength={20}
                                                disabled={this.props.match.params.CCID === "0" ? false : true}
                                            />
                                            <label>{this.props.t('CycleCountDetails.Cycle_Count_Name')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.FrequencyDropdownData}
                                                onValueSelect={this.onSelectFrequency}
                                                defaultValue={this.state.FreequencyName}
                                                AutocompleteOnChange={this.FrequencyAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.FreequencyName}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                label={this.props.t('CycleCountDetails.Frequency')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="text" required autoComplete="off"
                                                name="CycleCountDuration"
                                                value={CycleCountDetailsData.CycleCountDuration}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('CycleCountDetails.Cycle_Count_Duration_in_Day')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="Date" autoComplete='off'
                                                name="ValidFrom"
                                                min={new Date().toISOString().split('T')[0]}
                                                max={this.state.ValidThru}
                                                value={this.state.ValidFrom !== 'Invalid date' || this.state.ValidFrom !== null ? moment(this.state.ValidFrom).format("YYYY-MM-DD") : ''}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('CycleCountDetails.Valid_Form')}</label>
                                            <CalendarOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8}>
                                        <div className="divFlex">
                                            <input type="Date" autoComplete='off'
                                                name="ValidThru"
                                                min={this.state.ValidFrom === "" ? new Date().toISOString().split('T')[0] : this.state.ValidFrom}
                                                value={this.state.ValidThru !== 'Invalid date' || this.state.ValidThru !== null ? moment(this.state.ValidThru).format("YYYY-MM-DD") : ''}
                                                onChange={this.handleChange}
                                            />
                                            <label>{this.props.t('CycleCountDetails.Valid_To')}</label>
                                            <CalendarOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col span={8}>
                                        <div className="divFlex">
                                            <input type="text" required autoComplete='off'
                                                name="Remarks"
                                                value={CycleCountDetailsData.Remarks}
                                                onChange={this.handleChange}
                                                maxLength={200}
                                                disabled={this.state.StatusName === "Initiated" ? true : false}
                                            />
                                            <label>{this.props.t('CycleCountDetails.Remarks')} </label>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={3}>
                                        <Checkbox checked={this.state.IsActive !== 0 ? true : false} onChange={(event) => this.IsActiveCheck(event)}
                                            disabled={this.state.StatusName === "Initiated" ? true : false}>{this.props.t('CycleCountDetails.Active')}
                                        </Checkbox>

                                    </Col>
                                    <Col className="gutter-row button-alignment" span={13}>
                                        {
                                            (this.props.match.params.CCID === "0") ?
                                                <Button onClick={() => this.SaveUpdateCycleCountHeader()}>{this.props.t('CycleCountDetails.Create')} <SaveOutlined /></Button>
                                                :
                                                <Button onClick={() => this.SaveUpdateCycleCountHeader()}>{this.props.t('CycleCountDetails.Update')}<SaveOutlined /></Button>
                                        }
                                    </Col>
                                </Row>
                            </Panel>
                            {
                                (this.props.match.params.CCID !== "0") ?
                                    <>
                                        <Panel header={this.props.t('CycleCountDetails.Entity_Configuration')} key="2">
                                            <Row gutter={16}>
                                                <Col span={21}>
                                                </Col>
                                                <Col span={3} className="gutter-row button-alignment">
                                                    <Button onClick={(record) => this.showModal(record)}>{this.props.t('CycleCountDetails.Add')}<PlusOutlined /></Button>
                                                </Col>
                                            </Row>
                                            <Row gutter={16}>
                                                <Col span={24}>
                                                    <Table
                                                        rowKey="UniqueID"
                                                        className="table-striped-rows"
                                                        columns={this.columns}
                                                        dataSource={EntityConfigurationList}
                                                        pagination={{
                                                            pageSizeOptions: pageSizeOptions,
                                                            showSizeChanger: true,
                                                            defaultPageSize: 25,
                                                            hideOnSinglePage: EntityConfigurationList !== undefined ? EntityConfigurationList.length <= 25 ? true : false : true
                                                        }}
                                                    />
                                                </Col>
                                            </Row>
                                        </Panel>
                                        {/* <Panel header={this.props.t('CycleCountDetails.Shipment_Verification')} key="3">

                                            <Row gutter={16}>
                                                <Col className="gutter-row" span={8}>
                                                    <div className="divFlex">
                                                        <input type="Date" autoComplete='off'
                                                            name="ShipmentDate"
                                                            value={this.state.ShipmentDate !== 'Invalid date' || this.state.ShipmentDate !== null ? moment(this.state.ShipmentDate).format("YYYY-MM-DD") : ''}
                                                            onChange={this.handleChange}
                                                        />
                                                        <label>{this.props.t('CycleCountDetails.Shipment_Verification_Date')}</label>
                                                        <CalendarOutlined className="Icon_Align" />
                                                        <span className="required-label"></span>
                                                    </div>
                                                </Col>
                                                <Col span={8}>
                                                    <div className="divFlex">
                                                        <input type="text" required autoComplete='off'
                                                            name="SVRemarks"
                                                            value={CycleCountDetailsData.SVRemarks}
                                                            onChange={this.handleChange}
                                                            maxLength={200}
                                                        />
                                                        <label>{this.props.t('CycleCountDetails.Remarks')} </label>
                                                        <span className="required-label"></span>
                                                    </div>
                                                </Col>

                                                <Col className="gutter-row button-alignment" span={8}>

                                                    <Button onClick={() => this.SaveUpdateCycleCountShipmentDate()}>{this.props.t('CycleCountDetails.Save')} <SaveOutlined /></Button>

                                                </Col>
                                            </Row>
                                        </Panel> */}
                                    </>
                                    : null
                            }
                        </Collapse>
                    </div>
                </Content>
                <Modal
                    visible={visible}
                    title={this.props.t('CycleCountDetails.Entity_Configuration')}
                    onOk={this.handleOk}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button key="Close" onClick={this.handleCancel}>
                            {this.props.t('CycleCountDetails.Close')}<CloseOutlined />
                        </Button>,
                        <Button key="Clear" onClick={this.clearpop}>
                            {this.props.t('CycleCountDetails.Clear')}<ClearOutlined />
                        </Button>,
                        <Button key="Save" onClick={() => this.SaveUpdateEntityConfigure()}>
                            {this.props.t('CycleCountDetails.Save')}<SaveOutlined />
                        </Button>
                    ]}
                >
                    <Row gutter={16}>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.CCEntityDropdownData}
                                    onValueSelect={this.onSelectCycleCountEntity}
                                    defaultValue={this.state.CycleCountEntityName}
                                    AutocompleteOnChange={this.CycleCountEntityAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.CycleCountEntityName}
                                    label={this.props.t('CycleCountDetails.Cycle_Count_Entity')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        <Col className="gutter-row" span={12} >
                            <div className="divFlex">
                                <Autocomplete
                                    options={this.state.UserDropdownData}
                                    onValueSelect={this.onSelectEntityData}
                                    defaultValue={this.state.FirstName}
                                    AutocompleteOnChange={this.UserAutoComplete}
                                    aPICallRequired={true}
                                    PrefixMinLenght={0}
                                    key={this.state.FirstName}
                                    label={this.props.t('CycleCountDetails.User')}
                                />
                                <SearchOutlined className="Icon_Align" />
                                <span className="required-label"></span>
                            </div>
                        </Col>
                    </Row>
                    {
                        this.state.CCM_MST_CycleCountEntity_ID === 5 ?
                            <>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.FromRackDropdownData}
                                                onValueSelect={this.onSelectFromRacks}
                                                defaultValue={this.state.FromLocationRack}
                                                AutocompleteOnChange={this.FromRacksAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.FromLocationRack}
                                                label={this.props.t('CycleCountDetails.From_Rack')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.FromColumnDropdownData}
                                                onValueSelect={this.onSelectFromColumns}
                                                defaultValue={this.state.FromLocationColumn}
                                                AutocompleteOnChange={this.FromColumnsAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.FromLocationColumn}
                                                label={this.props.t('CycleCountDetails.From_Column')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.FromLevelDropdownData}
                                                onValueSelect={this.onSelectFromLevels}
                                                defaultValue={this.state.FromLocationLevel}
                                                AutocompleteOnChange={this.FromLevelsAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.FromLocationLevel}
                                                label={this.props.t('CycleCountDetails.From_Level')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.ToRackDropdownData}
                                                onValueSelect={this.onSelectToRacks}
                                                defaultValue={this.state.ToLocationRack}
                                                AutocompleteOnChange={this.ToRacksAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.ToLocationRack}
                                                label={this.props.t('CycleCountDetails.To_Rack')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.ToColumnDropdownData}
                                                onValueSelect={this.onSelectToColumns}
                                                defaultValue={this.state.ToLocationColumn}
                                                AutocompleteOnChange={this.ToColumnsAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.ToLocationColumn}
                                                label={this.props.t('CycleCountDetails.To_Column')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={8} >
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.ToLevelDropdownData}
                                                onValueSelect={this.onSelectToLevels}
                                                defaultValue={this.state.ToLocationLevel}
                                                AutocompleteOnChange={this.ToLevelsAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.ToLocationLevel}
                                                label={this.props.t('CycleCountDetails.To_Level')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                </Row>
                            </> : <></>}
                    {this.state.CCM_MST_CycleCountEntity_ID === 2 ?
                        <>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={12} >
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.SKUDropdownData}
                                            onValueSelect={this.onSelectSKU}
                                            defaultValue={this.state.MCode}
                                            AutocompleteOnChange={this.SKUAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={this.props.t('CycleCountDetails.SKU')}
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                            </Row>
                        </> : <></>
                    }
                    <Row gutter={16}>
                        <Col>
                            <Checkbox checked={this.state.Active !== 0 ? true : false} onChange={(event) => this.ActiveCheck(event)}>{this.props.t('CycleCountDetails.Active')}</Checkbox>
                        </Col>
                    </Row>
                </Modal>
            </div>
        )
    }
}

export default withTranslation()(CycleCountDetails);