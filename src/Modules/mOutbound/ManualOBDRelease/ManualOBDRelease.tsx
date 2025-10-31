import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SwapOutlined, RollbackOutlined, SearchOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { observer } from 'mobx-react';
import { ManualOBDReleaseStoreCreation } from './ManualOBDReleaseStore.store';
import { IKeyValueData, IReleaseOBDItems } from './ManualOBDReleaseUtils';
import { NavLink } from 'react-router-dom';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { ManualOBDReleaseService } from './ManualOBDReleaseService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

@observer
class ManualOBDRelease extends React.Component<any, IReleaseOBDItems>{
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    ReleaseOBDItemsServiceobj: ManualOBDReleaseService;
    columns: any = [];
    data: any = [];
    RegenerateSuggetionsEntityObject: any = [];
    ReleaseOutboundColumns: any = [];
    UserInfo: UserInfoEntity;
    DockEntityObject: any = [];

    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.ReleaseOBDItemsServiceobj = new ManualOBDReleaseService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            DockID: 0,
            DockNo: '',
            SelecteRowsValues: [],
            selectedRowKeys:[],
            DeliveryQtyArray: [],
            ReleaseOBDItemsData: [],
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            DeliveryStatusID: -2,
            WarehouseID: 0,
            WHCode: "",
            Suggestion: "",
            BatchNo: '',
            BatchNoDropdownData: [],
            ReleaseOBDData: [],
            AvailableQty: 0,
            ReleaseOutboundColumns:[]
        }
    } 
    setColumns = () => {
        this.setState({
            ReleaseOutboundColumns :[
                { title: `${this.props.t('CycleCountList.S_No')}`, dataIndex: 'SNO', render: (text: any, record: any, index: any) => (index + 1) },
                // {
                //     title: `${this.props.t('ReleaseOutboundSKU.Select')}`,
                //     dataIndex: '',
                //     textAlign: 'center',
                //     render: (text: any, record: any, index: any) =>
                //         <span >
                //             <Checkbox onChange={(event) => this.RegenerateSuggestionOnCheck(event, record)}></Checkbox>
                //         </span>
                // },
                { title: `${this.props.t('ReleaseOutboundSKU.So_Number')}`, dataIndex: 'SONumber' },
                { title: `${this.props.t('ReleaseOutboundSKU.Line_Number')}`, dataIndex: 'LineNumber' },
                { title: `${this.props.t('ReleaseOutboundSKU.SKU')}`, dataIndex: 'MCode' },
                { title: `${this.props.t('ReleaseOutboundSKU.SO_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
                // { title: `${this.props.t('ReleaseOutboundSKU.SUoM_Qty')}`, dataIndex: '', align: 'center' },
                { title: `${this.props.t('ReleaseOutboundSKU.Available_Qty')}`, dataIndex: 'AvailableQty', align: 'right' },
                { title: `${this.props.t('ReleaseOutboundSKU.Pending_Qty')}`, dataIndex: 'PendingDeliveryQty', align: 'right' },
                {
                    title: `${this.props.t('ReleaseOutboundSKU.Delivery_Qty')}`,
                    dataIndex: 'DeliveryQty',
                    className: 'align_right ',
                    render: (text: any, record: any) =>
                        <input type='text' defaultValue={text} className='table_input_text' onChange={(e) => { this.handleChangeQty(e, record) }} />
                    //render:(text:any) =>    <input type='number' defaultValue={text} className='table_input_text'/> 
                },
                {
                    title: 'Batch No.',
                    dataIndex: 'BatchNo',
                    render: (text: any, record: any) =>
                        <div className='divFlex' style={{ width: 'max-content' }}>
                            <Autocomplete
                                options={this.state.BatchNoDropdownData}
                                onValueSelect={(data: any) => this.onSelectBatchNo(data, record)}
                                defaultValue={text}
                                AutocompleteOnChange={() => this.BatchNoAutoComplete(record)}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={record.soDetailsID}
                                label=""
                            />
                        </div>
                },
                {
                    title: "Avb. Batch Qty.",
                    dataIndex: 'AvailableBtchQty',
                    align: 'right',
                    render: (text: any) => <>{text}</>,
                    key: 'AvailableBtchQty'
                },
                { title: `${this.props.t('ReleaseOutboundSKU.Total_Vol_CBM')}`, dataIndex: 'Volume', align: 'right' },
                { title: `${this.props.t('ReleaseOutboundSKU.Total_Weight_KG')}`, dataIndex: 'Weight', align: 'right' },
            ]
        })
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

    BatchNoAutoComplete = async (record: any) => {
        let GetSLOCEntityObject = {
            "warehouseID": this.state.WarehouseID,
            "pendingQty": record.PendingDeliveryQty,
            "soDetailsID": record.SODetailsID,
            "prefix": ""
        }
        const res: any = await this.DropdownServiceobj.getAvlBatchQtyService(GetSLOCEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].BatchQty, value: getData[i].BatchNo })
            }
        }
        this.setState({ BatchNoDropdownData: tempData, sticky_show: false });
        this.setColumns()
    }

    onSelectBatchNo = (data: any, e: any) => {
        var ReleaseOBDTempData = this.state.ReleaseOBDItemsData
        var index = ReleaseOBDTempData.findIndex((item: any) => item.SODetailsID === e.SODetailsID);
        ReleaseOBDTempData[index].BatchNo = data[0]?.value;
        ReleaseOBDTempData[index].AvailableBtchQty = data[0]?.key;
        this.setState({ ReleaseOBDItemsData: ReleaseOBDTempData });
        this.setColumns()
    }

    DocksAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DockID: 0, DockNo: "", dropdownData: [], sticky_show: false })
        }
        this.DockEntityObject = {
            "warehouseid": this.UserInfo.Warehouses,
            "isOutbound": 1
        }
        const res: any = await this.DropdownServiceobj.GetDocksService(this.DockEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DockID, value: getData[i].DockNo })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectDocks = (data: IKeyValueData[]) => {
        this.setState({ DockID: data[0].key, DockNo: data[0].value, dropdownData: [], sticky_show: false })
    }

    handleChangeQty(e: any, record: any) {
         
        var DeliveryQty = (e.target.value);
        var ReleaseOBDItemsDataTemp = this.state.ReleaseOBDItemsData
        var SelecteRowsValuesTemp = this.state.SelecteRowsValues
        if (record.PendingDeliveryQty < DeliveryQty) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_LessThan_Pending_Quantity')}`);
            var iindex = SelecteRowsValuesTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
            if (iindex >= 0) {
                SelecteRowsValuesTemp[iindex].DeliveryQty = DeliveryQty;
                setTimeout(() => {
                    this.setState({ SelecteRowsValues: SelecteRowsValuesTemp, sticky_show: false });
                }, 3000)
            }
        }
        else if (e.target.value !== "") {
            if (DeliveryQty < 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_Enter_MoreThan_Zero')}`);
                return false;
            }
            else {
                var index = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
                ReleaseOBDItemsDataTemp[index].DeliveryQty = DeliveryQty;
                this.setState({ ReleaseOBDItemsData: ReleaseOBDItemsDataTemp, sticky_show: false });

                var indexx = SelecteRowsValuesTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
                if (indexx > -1) {
                    SelecteRowsValuesTemp[indexx].DeliveryQty = DeliveryQty;
                    this.setState({ SelecteRowsValues: SelecteRowsValuesTemp, sticky_show: false });
                }
            }
        }
        else {
            var index1 = ReleaseOBDItemsDataTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
            ReleaseOBDItemsDataTemp[index1].DeliveryQty = "";
            this.setState({ ReleaseOBDItemsData: ReleaseOBDItemsDataTemp, sticky_show: false })

            var index2 = SelecteRowsValuesTemp.findIndex((item: any) => item.SODetailsID === record.SODetailsID);
            if (index2 > -1) {
                SelecteRowsValuesTemp[index2].DeliveryQty = DeliveryQty;
                this.setState({ SelecteRowsValues: SelecteRowsValuesTemp, sticky_show: false });
            }
        }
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
                // "LineNumber": record.LineNumber,
                "soDetailsID": record.SODetailsID,
                "DeliveryQty": record.DeliveryQty,
                "batchNo":null    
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
    RegenerateSuggetions = async (id: number) => {
        
        if (!this.state.SelecteRowsValues.length) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_select_atleast_one_SKU')}`);
            return false;
        }
        for (var i = 0; i < this.state.SelecteRowsValues.length; i++) {
            var DeliveryQty = this.state.SelecteRowsValues[i].DeliveryQty !== undefined || this.state.SelecteRowsValues[i].DeliveryQty !== null || this.state.SelecteRowsValues[i].DeliveryQty !== "" ? this.state.SelecteRowsValues[i].DeliveryQty : 0
            if (DeliveryQty <= 0) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_enter_Delivery_Quantity')}`);
                return false;
            }
        }
        if (id === 1) {
            if (this.state.DockID === 0 || this.state.DockID === undefined || this.state.DockID === null) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Please_select_Dock')}`);
                return false;
            }
        }
        // var encryptedText = AesEncryption.encrypt(this.state.SelecteRowsValues);

        
        this.RegenerateSuggetionsEntityObject =
        {
            "outboundID": Number(this.props.match.params.ObdId),
            "userID": this.UserInfo.UserID,
            "dockID": id === 0 ? 0 : this.state.DockID,
            "items": this.state.SelecteRowsValues
        }
        const res: any = await this.ReleaseOBDItemsServiceobj.RegenerateSuggetionsService(this.RegenerateSuggetionsEntityObject);
        if (res.status === 200) {
            var tempData = JSON.parse(res.data.result);
            if (Number(tempData) === -5) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Stock_not_available')}`);
                return false;
            }
           else if (Number(tempData) === -6) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.Location_is_Blocked_for_CC')}`);
                return false;
            }
            else if (Number(tempData) === -1) {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReleaseOBDItems_StickyMsg.This_OBD_is_already_in_Queue')}`);
            }
            else if (Number(tempData) === 1) {
                this.stickyText(true, 'success', 'Success',`${this.props.t('ReleaseOBDItems_StickyMsg.OBD_SKU_Released_Successfully')}`);
                setTimeout(() => {
                    this.componentDidMount();
                },2000)
            }
        }
        this.componentDidMount();
    }
    componentDidMount = async () => {
         
        document.title = "FalconWMS - Release Outbound";
        this.setColumns()
        let ReleaseOBDItemsEntityObject: any = {
            accountID: this.UserInfo.AccountID,
            obdNumber: this.props.match.params.ObdId

        };
        var getData: any = await ManualOBDReleaseStoreCreation.getReleaseOBDItemsStore(ReleaseOBDItemsEntityObject);
        if (getData.length){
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
            // let SugestionsEntityObject = {
            //     "LoginAccountId": this.UserInfo.AccountID,
            //     "LoginUserId": this.UserInfo.UserID,
            //     "LoginTanentId": this.UserInfo.TenantID
            // };
            // var getData1: any = await this.ReleaseOBDItemsServiceobj.ReleaseOutboundSugessionsService(SugestionsEntityObject);
             
            // if (getData1.status === 200) {
            //     var result = getData1.data.result;
            //     this.setState({ Suggestion: result })
            // }
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }
        
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    onSelectChange = (selectedRowKeys: any, selectedRows: any) => {
        this.setState({ selectedRowKeys: selectedRowKeys, SelecteRowsValues: selectedRows })        
    }
    public render() {
        const { ReleaseOBDItemsData } = this.state;
        const { t } = this.props;
        const { selectedRowKeys, SelecteRowsValues } = this.state;
        const rowSelection = {
            selectedRowKeys, SelecteRowsValues,
            onChange: this.onSelectChange,
        };
        //const { SelecteRowsValues } = this.state;
        //const rowSelection = { SelecteRowsValues,onChange: this.onSelectChange};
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
                                <Col className="gutter-row" span={18}>
                                    <span><b>{this.props.t('ReleaseOutbound.OBD_Number')} {ReleaseOBDItemsData.length ? ReleaseOBDItemsData[0].OBDNumber : ''}</b></span>
                                </Col>
                                <Col span={6} className="gutter-row button-alignment">
                                    <NavLink className="nav-link " exact to='/Outbound/ReleaseOutbound'>
                                        <Button ><RollbackOutlined />{this.props.t('ReleaseOutboundSKU.Back_To_List')}</Button>
                                    </NavLink>
                                </Col>
                            </Row>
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
                                <Col span={24}>
                                    <Table
                                        rowKey="SODetailsID"
                                        columns={this.state.ReleaseOutboundColumns}
                                        dataSource={ReleaseOBDItemsData}
                                        className='ReleaseOBDItemsTable Table_Scroll'
                                        rowSelection={rowSelection}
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
                                {
                                    this.state.DeliveryStatusID === 1 ?
                                        <>
                                            <Col className="gutter-row" span={6}>
                                                <div className="divFlex">
                                                    <Autocomplete
                                                        options={this.state.dropdownData}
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
                                                <Button onClick={() => this.RegenerateSuggetions(1)}>{t('ReleaseOutboundSKU.Release_Outbound')}<SwapOutlined></SwapOutlined></Button>
                                            </Col>
                                        </>
                                        :
                                        <Col className="gutter-row button-alignment" span={12}>
                                            <Button onClick={() => this.RegenerateSuggetions(0)}>{t('ReleaseOutboundSKU.Regenerate_Suggestion')}<SwapOutlined></SwapOutlined></Button>
                                        </Col>
                                }
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}
export default withTranslation()(ManualOBDRelease)