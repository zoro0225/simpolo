import 'antd/dist/antd.css';
import { Layout, Row, Col, Button, Table, Tooltip } from 'antd';
import { SearchOutlined, EditOutlined, SaveOutlined, DeleteOutlined } from "@ant-design/icons";
import { observer } from 'mobx-react';
import React from 'react';
import { ItemMasterRequestService } from './ItemMasterRequestService.service';
import { DropdownService } from '../../../common/Services/MasterDataAutoComplete/DropdownService.service';
import { MaterialMasterService } from '../MaterialMasterList/MaterialMasterService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { ItemMasterRequestStoreCreation } from './ItemMasterRequestStore.store';
// import { t } from 'i18next';
import StickyText from '../../../common/StickyText/StickyText';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { t } from 'i18next';
const { Content } = Layout;

interface IKeyValueData {
    key: number,
    value: string
}

function onChange(pagination: any, filters: any, sorter: any, extra: any) {
    //console.log("params", pagination, filters, sorter, extra);
}

interface IReplenishment {
    LocationDropdownData: IKeyValueData[];
    WHDropdownData: IKeyValueData[];
    sticky_show: boolean;
    sticky_message: string;
    sticky_type: string;
    sticky_title: string;
    LocationID: number;
    Location: string;
    WarehouseID: number;
    WarehouseLoc: string;
    MaterialMasterID: number;
    MinimumStockLevel: number;
    MaximumStockLevel: number;
    ReorderQtyMin: number;
    ReorderQtyMax: number;
    TenantID: number;
    BinEditMode: boolean,
    MaterialEditMode: boolean,
    BinActionType: number
    MaterialActionType: number,
    BinReplenishmentId: number
    RequirementPlanningID: number

    BinDeleteConfirmationShow: boolean
    BinDeleteMessageTitle: string
    BinDeleteMessage: string

    MaterialDeleteConfirmationShow: boolean
    MaterialDeleteMessageTitle: string
    MaterialDeleteMessage: string

}
@observer
class ReplenishmentComponent extends React.Component<any, IReplenishment> {
    DropdownServiceobj: DropdownService;
    MaterialMasterListObj: MaterialMasterService;
    ItemMasterRequestServiceObj: ItemMasterRequestService;
    SupplierAttachmentsColumns: any = [];
    UserInfo: UserInfoEntity;
    BasicMaterailListTemp: any;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    MaterialReplenishmentColumns: any[];
    BinReplenishmentColumns: any[];
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new DropdownService();
        this.MaterialMasterListObj = new MaterialMasterService();
        this.ItemMasterRequestServiceObj = new ItemMasterRequestService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.state = {
            LocationDropdownData: [],
            WHDropdownData: [],
            sticky_show: false,
            sticky_message: "",
            sticky_type: "",
            sticky_title: "",
            LocationID: 0,
            Location: "",
            WarehouseID: 0,
            WarehouseLoc: "",
            MaterialMasterID: 0,
            MinimumStockLevel: 0,
            MaximumStockLevel: 0,
            ReorderQtyMin: 0,
            ReorderQtyMax: 0,
            TenantID: 0,
            BinEditMode: false,
            MaterialEditMode: false,
            BinActionType: 1,
            MaterialActionType: 1,
            BinReplenishmentId: 0,
            RequirementPlanningID: 0,

            BinDeleteConfirmationShow: false,
            BinDeleteMessageTitle: "",
            BinDeleteMessage: "",

            MaterialDeleteConfirmationShow: false,
            MaterialDeleteMessageTitle: "",
            MaterialDeleteMessage: ""
        };

        this.BinReplenishmentColumns = [
            { title: `${this.props.t('EditItemMasterRequest.Location')}`, dataIndex: "Location" },
            { title: `${this.props.t('EditItemMasterRequest.Min_Stock')}`, dataIndex: "MinimumStockLevel", align: "right" },
            { title: `${this.props.t('EditItemMasterRequest.Max_Stock')}`, dataIndex: "MaximumStockLevel", align: "right" },
            { title: `${this.props.t('EditItemMasterRequest.Create_By')}`, dataIndex: "CreatedName" },
            {
                title: `${this.props.t('EditItemMasterRequest.Edit')}`, dataIndex: "", key: "x",
                render: (text: any, record: any, index: any) => (
                    <span onClick={(event) => this.EditBinReplenishment(record)}>
                        <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                    </span>
                ),
            },
            {
                title: `${this.props.t('EditItemMasterRequest.Delete')}`,
                render: (text: any, record: any, index: any) => (
                    <span onClick={(event) => this.DeleteBinDeleteConfirmationShow(record)}>
                        <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Delete')}>
                            <DeleteOutlined />
                        </Tooltip>
                    </span>
                ),
            }
        ];

        this.MaterialReplenishmentColumns = [
            { title: `${this.props.t('EditItemMasterRequest.Warehouse')}`, dataIndex: "WarehouseLoc" },
            { title: `${this.props.t('EditItemMasterRequest.Min_Stock')}`, dataIndex: "ReorderQtyMin", align: 'right' },
            { title: `${this.props.t('EditItemMasterRequest.Max_Stock')}`, dataIndex: "ReorderQtyMax", align: 'right' },
            { title: `${this.props.t('EditItemMasterRequest.Create_By')}`, dataIndex: "CreatedName" },
            {
                title: `${this.props.t('EditItemMasterRequest.Edit')}`,
                dataIndex: "",
                key: "x",
                render: (text: any, record: any, index: any) => (
                    <span onClick={(event) => this.EditMaterialReplenishment(record)}>
                        <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Edit')}>
                            <EditOutlined />
                        </Tooltip>
                    </span>
                ),
            },
            {
                title: `${this.props.t('EditItemMasterRequest.Delete')}`,
                render: (text: any, record: any, index: any) => (
                    <span onClick={(event) => this.DeleteMaterialDeleteConfirmationShow(record)}>
                        <Tooltip placement="left" title={this.props.t('EditItemMasterRequest.Delete')}>
                            <DeleteOutlined />
                        </Tooltip>
                    </span>
                ),
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            LocationDropdownData: [],
            //WHDropdownData: [],
        })
    }
    BinsAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({
                LocationID: 0,
                Location: ""
            });
        }
        this.ClearDropdownData();
        let BinsEntityObject = {
            prefix: prefix,
            AccountID: this.UserInfo.AccountID,
            UserID:this.UserInfo.UserID
        };
        const res: any = await this.CommonAutoCompleteServicesObj.GetBin(BinsEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({
                    key: getData[i].LocationID,
                    value: getData[i].Location,
                });
            }
        }
        this.setState({ LocationDropdownData: tempData });
    };
    onSelectBins = (data: IKeyValueData[]) => {
        this.setState({ LocationID: data[0].key, Location: data[0].value });
        this.ClearDropdownData();
    };
    WarehouseAutoComplete = async (prefix: string) => {
        if (!this.state.WHDropdownData.length) {
            if (prefix === "") {
                this.setState({
                    WarehouseID: 0,
                    WarehouseLoc: ""
                });
            }
            this.ClearDropdownData();
            let WarehouseEntityObject = {
                accountID: this.UserInfo.AccountID,
                tenantID: this.UserInfo.TenantID
            };
            const res: any = await this.ItemMasterRequestServiceObj.getMaterialParameterAutoCompleteService(WarehouseEntityObject);
            var getData = JSON.parse(res.data.result);
            var tempData = [];
            if (res.status === 200) {
                for (var i = 0; i < getData.Table5.length; i++) {
                    tempData.push({
                        key: getData.Table5[i].WarehouseID,
                        value: getData.Table5[i].WarehouseLoc,
                    });
                }
            }
            this.setState({ WHDropdownData: tempData });
        }
    };
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WarehouseLoc: data[0].value });
        this.ClearDropdownData();
    };

    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show });
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message,
        });
        return false;
    }
    EditBinReplenishment(record: any) {
        this.setState({
            LocationID: record.LocationID,
            Location: record.Location,
            MinimumStockLevel: record.MinimumStockLevel,
            MaximumStockLevel: record.MaximumStockLevel,
            sticky_show: false,
            BinEditMode: true,
            BinReplenishmentId: record.BinReplenishmentId,
            BinActionType: 2 //Update
        });
    }
    DeleteBinDeleteConfirmationShow = (record: any) => {
        this.setState({
            BinReplenishmentId: record.BinReplenishmentId,
            BinDeleteConfirmationShow: true,
            BinDeleteMessage: "Are you sure you want to delete bin replenishment?"
        })
    }
    BinDeleteInfo = async (deleteconfirmation: boolean) => {
        this.setState({
            BinDeleteConfirmationShow: false
        })
        if (deleteconfirmation)
            this.BinReplenishmentSave(3);
    }
    async SaveUpdateBinReplenishmentDetails() {
        if (this.state.LocationID === 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_Select_Location'));
            return false;
        }
        if (this.state.MinimumStockLevel <= 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_Min_stock_level'));
            return false;
        }
        if (this.state.MaximumStockLevel <= 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_Ente_Max_stock_level'));
            return false;
        }
        if (Number(this.state.MinimumStockLevel) > (Number(this.state.MaximumStockLevel))) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Min_Stock_Value_Should_be_less_than_Max_Stock_Value'));
            return false;
        }
        this.BinReplenishmentSave(0);
    }
    async BinReplenishmentSave(ActionType: number) {
        let SaveUpdateReplenishmentEntityObject = {
            MaterialMasterID: this.props.MMID,
            LocationID: this.state.LocationID,
            MinimumStockLevel: this.state.MinimumStockLevel === null ? 0 : this.state.MinimumStockLevel,
            MaximumStockLevel: this.state.MaximumStockLevel === null ? 0 : this.state.MaximumStockLevel,
            TenantID: this.BasicMaterailListTemp.TenantID,
            LoginUserId: this.UserInfo.UserID,
            AccountID: this.UserInfo.AccountID,
            BinReplenishmentId: this.state.BinReplenishmentId,
            ActionType: ActionType === 3 ? 3 : this.state.BinActionType
        };
        // const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateBinReplenishmentService(SaveUpdateReplenishmentEntityObject);
        // if (res.status === 200) {
        //     var getData = [];
        //     getData = JSON.parse(res.data.entityObject.result);
        //     var ID = getData.Table.length ? getData.Table[0].N : 0;
        //     if (ID === 1) {
        //         this.stickyText(true, "success", "success", this.props.t('EditItemMasterRequest_StickyMsg.Bin_Replenishment_Created_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 2) {
        //         this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.Bin_Replenishment_Updated_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 3) {
        //         this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.Bin_Replenishment_Deleted_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 4) {
        //         this.stickyText(true, "error", "error", this.props.t('EditItemMasterRequest_StickyMsg.Location_Already_Exist'));
        //         return false;
        //     }
        //     else {
        //         this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Error_occur_While_Updating'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        // }
    }
    EditMaterialReplenishment(record: any) {
        this.setState({
            WarehouseID: record.WarehouseID,
            WarehouseLoc: record.WarehouseLoc,
            ReorderQtyMin: record.ReorderQtyMin,
            ReorderQtyMax: record.ReorderQtyMax,
            sticky_show: false,
            MaterialEditMode: true,
            RequirementPlanningID: record.RequirementPlanningID,
            MaterialActionType: 2 //Update
        });
    }
    DeleteMaterialDeleteConfirmationShow = (record: any) => {
        this.setState({
            RequirementPlanningID: record.RequirementPlanningID,
            WarehouseID: record.WarehouseID,
            MaterialDeleteConfirmationShow: true,
            MaterialDeleteMessage: "Are you sure you want to delete material replenishment?"
        })
    }
    MaterialDeleteInfo = async (deleteconfirmation: boolean) => {
        this.setState({
            MaterialDeleteConfirmationShow: false
        })
        if (deleteconfirmation)
            this.MaterialReplenishmentSave(3)
    }
    async SaveUpdateMaterialReplenishmentDetails() {
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.ReorderQtyMin_Warehouse'));
            return false;
        }
        if (this.state.ReorderQtyMin <= 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_Min_Reorder_value'));
            return false;
        }
        if (this.state.ReorderQtyMax <= 0) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Please_enter_Max_Reorder_value'));
            return false;
        }
        if (Number(this.state.ReorderQtyMin) > (Number(this.state.ReorderQtyMax))) {
            this.stickyText(true, "warning", "Warning", this.props.t('EditItemMasterRequest_StickyMsg.Reorder_Min_Value_should_be_less_than_the_Reorder_Max_Value'));
            return false;
        }
        this.MaterialReplenishmentSave(0)
    }
    async MaterialReplenishmentSave(ActionType: number) {
        let SaveUpdateReplenishmentEntityObject = {
            MaterialMasterID: this.props.MMID,
            WarehouseID: this.state.WarehouseID,
            ReorderQtyMin: this.state.ReorderQtyMin === null ? 0 : this.state.ReorderQtyMin,
            ReorderQtyMax: this.state.ReorderQtyMax === null ? 0 : this.state.ReorderQtyMax,
            TenantID: this.BasicMaterailListTemp.TenantID,
            LoginUserId: this.UserInfo.UserID,
            AccountID: this.UserInfo.AccountID,
            RequirementPlanningID: this.state.RequirementPlanningID,
            ActionType: ActionType === 3 ? 3 : this.state.MaterialActionType
        };
        // const res: any = await this.ItemMasterRequestServiceObj.SaveUpdateMaterialReplenishmentService(SaveUpdateReplenishmentEntityObject);
        // if (res.status === 200) {
        //     var getData = [];
        //     getData = JSON.parse(res.data.entityObject.result);
        //     var ID = getData.Table.length ? getData.Table[0].N : 0;
        //     if (ID === 1) {
        //         this.stickyText(true, "success", "success", this.props.t('EditItemMasterRequest_StickyMsg.Material_Replenishment_Created_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 2) {
        //         this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.Material_Replenishment_Updated_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 3) {
        //         this.stickyText(true, "success", "Success", this.props.t('EditItemMasterRequest_StickyMsg.Material_Replenishment_Deleted_Successfully'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        //     else if (ID === 4) {
        //         this.stickyText(true, "error", "error", this.props.t('EditItemMasterRequest_StickyMsg.Warehouse_Already_Exist'));
        //         return false;
        //     }
        //     else {
        //         this.stickyText(true, "error", "Error", this.props.t('EditItemMasterRequest_StickyMsg.Error_occur_While_Updating'));
        //         this.ReloadFunction();
        //         return false;
        //     }
        // }
    }
    ReloadFunction = async () => {
        let ItemMasterRequestEntityObject = {
            MaterialMasterID: this.props.MMID,
            AccountID_New: this.UserInfo.AccountID,
            LoginAccountId: this.UserInfo.AccountID,
            LoginUserId: this.UserInfo.UserID,
            LoginTanentId: this.UserInfo.TenantID
        };
        // await ItemMasterRequestStoreCreation.getPageLoadDataStore(ItemMasterRequestEntityObject);
        // setTimeout(() => {
        //     this.setState({
        //         LocationID: 0,
        //         Location: "",
        //         MinimumStockLevel: 0,
        //         MaximumStockLevel: 0,
        //         WarehouseID: 0,
        //         WarehouseLoc: "",
        //         ReorderQtyMin: 0,
        //         ReorderQtyMax: 0,
        //         BinEditMode: false,
        //         MaterialEditMode: false,
        //         BinActionType: 1,
        //         MaterialActionType: 1,
        //         BinReplenishmentId: 0,
        //         RequirementPlanningID: 0,
        //         sticky_show: false
        //     })
        //     this.componentDidMount()
        // }, 1000);
    }
    componentDidMount = async () => {
        const data: any = await ItemMasterRequestStoreCreation.getSupplierDetailsStore();
        this.setState({ ...data[0], WarehouseID: 0, sticky_show: false });
        await ItemMasterRequestStoreCreation.getMaterialReplenismentStore();
        await ItemMasterRequestStoreCreation.getBinReplenismentStore();
    };
    public handleChange = (e: any) => {
        if (e.target.value === "") {
            this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
        }
        else if (e.target.value === "0") {
            this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
        }
        else {
            const re = /^([1-9][0-9]*)$/;
            if (re.test(e.target.value)) {
                this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
            }
            else {
                this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
            }
        }
    };
    
    public render() {
        //  const { t } = this.props;
        const { BinReplenismentList, MaterialReplenismentList } = ItemMasterRequestStoreCreation;
        //  let SupplierAttachmentPath = END_POINT_S3_Bucket + ''+this.state.filepath;
        return (
            <div>
                <Content>
                    <div >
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
                        
                        <Row gutter={16}>
                            <fieldset className="field">
                                <legend className="legend_style">{t('EditItemMasterRequest.Bin_Replenishment')}</legend>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.LocationDropdownData}
                                                defaultValue={this.state.Location}
                                                onValueSelect={this.onSelectBins}
                                                AutocompleteOnChange={this.BinsAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                disabled={this.state.BinEditMode}
                                                key={this.state.Location}
                                                label={t('EditItemMasterRequest.Select_Location')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input
                                                type="text"
                                                required
                                                maxLength={6}
                                                autoComplete="off"
                                                name="MinimumStockLevel"
                                                value={this.state.MinimumStockLevel === 0 ? "" : this.state.MinimumStockLevel}
                                                onChange={this.handleChange}
                                            />
                                            <label>{t('EditItemMasterRequest.Min_Stock_Level')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input
                                                type="text"
                                                required
                                                maxLength={6}
                                                autoComplete="off"
                                                name="MaximumStockLevel"
                                                value={
                                                    this.state.MaximumStockLevel === 0 ? "" : this.state.MaximumStockLevel}
                                                onChange={this.handleChange}
                                            />
                                            <label>{t('EditItemMasterRequest.Max_Stock_Level')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>

                                    <Col className="gutter-row IsButtonRequired" span={6}>
                                        <div className="btn__align">
                                            <Button onClick={() => this.SaveUpdateBinReplenishmentDetails()}>
                                                {t('EditItemMasterRequest.Save')} <SaveOutlined />
                                            </Button>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col span={24}>
                                        <Table
                                            rowKey="RequirementPlanningID"
                                            columns={this.BinReplenishmentColumns}
                                            dataSource={BinReplenismentList}
                                            onChange={onChange}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: BinReplenismentList !== undefined ? BinReplenismentList.length <= 25 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </fieldset>
                        </Row>
                        <Row gutter={16} style={{ paddingTop: '15px' }}>
                            <fieldset className="field">
                                <legend className="legend_style">
                                    {t('EditItemMasterRequest.Material_Replenishment')}
                                </legend>
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.WHDropdownData}
                                                defaultValue={this.state.WarehouseLoc}
                                                onValueSelect={this.onSelectWarehouse}
                                                AutocompleteOnChange={this.WarehouseAutoComplete}
                                                disabled={this.state.MaterialEditMode}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.WarehouseLoc}
                                                label={t('EditItemMasterRequest.Warehouse')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input
                                                type="text"
                                                required
                                                autoComplete="off"
                                                maxLength={6}
                                                name="ReorderQtyMin"
                                                value={this.state.ReorderQtyMin === 0 ? "" : this.state.ReorderQtyMin}
                                                onChange={this.handleChange}
                                            />
                                            <label>{t('EditItemMasterRequest.Min_Stock_Level')}.</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input
                                                type="text"
                                                required
                                                maxLength={6}
                                                autoComplete="off"
                                                name="ReorderQtyMax"
                                                value={this.state.ReorderQtyMax === 0 ? "" : this.state.ReorderQtyMax}
                                                onChange={this.handleChange}
                                            />
                                            <label>{t('EditItemMasterRequest.Max_Stock_Level')}</label>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>

                                    <Col className="gutter-row IsButtonRequired" span={6}>
                                        <div className="btn__align">
                                            <Button onClick={() => this.SaveUpdateMaterialReplenishmentDetails()}>
                                                {t('EditItemMasterRequest.Save')} <SaveOutlined />
                                            </Button>
                                            {/* */}
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16}>
                                    <Col span={24}>
                                        <Table
                                            rowKey="RequirementPlanningID"
                                            columns={this.MaterialReplenishmentColumns}
                                            dataSource={MaterialReplenismentList}
                                            onChange={onChange}
                                            pagination={{
                                                pageSizeOptions: pageSizeOptions,
                                                showSizeChanger: true,
                                                defaultPageSize: 25,
                                                hideOnSinglePage: MaterialReplenismentList !== undefined ? MaterialReplenismentList.length <= 25 ? true : false : true
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </fieldset>
                        </Row>
                    </div>
                </Content>
            </div>
        );
    }
}

export default  withTranslation()(ReplenishmentComponent)