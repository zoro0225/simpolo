import { Component } from 'react';
import { Row, Col, Button, Table, Card } from 'antd';
import { CalendarOutlined, SearchOutlined } from '@ant-design/icons';
import { withTranslation } from 'react-i18next';
import { Content, Footer } from 'antd/lib/layout/layout';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { IKeyValueData } from '../../TPL/AccountList/AccountListUtils';
import { IMaterialType } from './ExpiryDateReportUtils';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { GetExpMaterialListNewStore } from './ExpiryDateReportStore.store';
import { observer } from 'mobx-react';

@observer
class ExpiryDateReport extends Component<any, IMaterialType> {
    columns: any = [];
    data: any = [];
    TenantListEntityObject: any = [];
    UserInfo: UserInfoEntity;
    DropdownServiceobj: CommonAutoCompleteServices;
    constructor(props: any) {
        super(props);
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            TenantDropdownData: [],
            SKUDropdownData: [],
            selectedRowKeys: [],
            selectedRows:[],
            Tenant: "",
            SKU: "",
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            ToDate: "",
            FromDate: "",
            printdesc: "",
            TenantID: 0,
            TenantName: "",
            MaterialMasterID: 0,
            MCode: ""
        }
        this.columns = [
            { title: `${this.props.t('ExpiryDateReport.SKU')}`, dataIndex: 'SKU' },
            { title: `${this.props.t('ExpiryDateReport.Location')}`, dataIndex: 'Location' },
            { title: `${this.props.t('ExpiryDateReport.Pallet')}`, dataIndex: 'Pallet' },
            { title: `${this.props.t('ExpiryDateReport.Batch_No')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('ExpiryDateReport.Storage_Location')}`, dataIndex: 'StorageLocation' },
            { title: `${this.props.t('ExpiryDateReport.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('ExpiryDateReport.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('ExpiryDateReport.Created_On')}`, dataIndex: 'CreatedOn' },
            { title: `${this.props.t('ExpiryDateReport.Print')}`, dataIndex: 'WHCode' },
        ];
    }
    SkipLogTenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantName: ''
            })
        }
        this.TenantListEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.UserInfo.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.SiteListDropdownService(this.TenantListEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectSkipLogTenantMaterial = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
    }
    SKUAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({})
        }
        let SKUEntityObject: any = {
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetMaterialsForExpiryDate_RPRTDropdownService(SKUEntityObject);
        var getData = JSON.parse(res.data.result)
        var tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode })
            }
        }
        this.setState({ SKUDropdownData: tempData })
    }
    onSelectSKU = (data: any) => {
        this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value })
    }
    async GetDataBySearch() {
        if (this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', "Please select tenant");
            return false;
        }
        let GetContainerDataEntityObject: any = {
            "tenantID": this.state.TenantID,
            "materialID": this.state.MaterialMasterID,
            "fromdate": this.state.FromDate,
            "todate": this.state.ToDate
        }
        const res: any = await GetExpMaterialListNewStore.ExpMaterialListStore(GetContainerDataEntityObject);
        if (res === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('PalletManagement_StickyMsg.No_data_found'));
            return false;
        }
    }
    LBAutoComplete = async (prefix: string) => {
        // if (this.state.WareHouseID === 0) {
        //     this.stickyText(true, 'error', 'error', `${this.props.t('Location_StickyMsg.Please_Select_Warehouse')}`);
        //     return false;
        // }
        // if (prefix === "") {
        //     this.setState({ LabelTypeID: 0, LabelType: "", sticky_show: false });
        // }
        // this.ClearDropdownData();
        // this.LableDropdownEntityObject = {
        //     "WarehouseID": this.state.WareHouseID,
        //     "flag": 1
        // };
        // const res: any = await this.DropdownServiceobj.getBarCodeLabelAccountDropdownService(
        //     this.LableDropdownEntityObject
        // );
        // var getData = JSON.parse(res.data.entityObject.result);
        // if (getData.length === 0) {
        //     this.stickyText(true, 'warning', 'Warning', `${this.props.t('Location_StickyMsg.Please_Add_Label_In_Warehouse')}`);
        //     return false;
        // }
        // var tempData = [];

        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({
        //             key: getData[i].tenantbarcodetypeid,
        //             value: getData[i].printdesc,
        //         });
        //     }
        // }
        // this.setState({ LabelDropdownData: tempData });
    };
    onSelectLabel = (data: any) => {

        // this.setState({ tenantbarcodetypeid: data[0].key, printdesc: data[0].value, sticky_show: false });
        // this.ClearDropdownData();
    };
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
    onSelectChange = (selectedRowKeys: any,selectedRows:any) => {
        this.setState({ selectedRowKeys, selectedRows, sticky_show: false });
    };
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    ClearExpiryDateLog = async () => {
        const transferRequestCaptureIDs = this.state.selectedRows.map((item: any) => ({ "transferRequestCaptureID": item.TransferRequestCaptureID }));
        let ClearExpiryDateLogEntityObject = {
            "transferRequestData":  transferRequestCaptureIDs
        }
        const res: any = await GetExpMaterialListNewStore.ClearExpiryDateLog(ClearExpiryDateLogEntityObject);
        if (res === 1) {
            this.stickyText(true, 'success', 'Succcss', 'Successfully cleared expired date log');
            setTimeout(() => {
                this.setState({ selectedRowKeys : []})
                this.GetDataBySearch()                
            },3000)
        }
        else {
            this.stickyText(true, 'warning', 'Warning', 'Error while processing');
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Expiry Date Report";
    }
    public render() {
        const { t } = this.props;
        const { expReturns } = GetExpMaterialListNewStore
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
                                        sendData={this.getDatafromChild}
                                        key={this.state.sticky_title}
                                    />
                                    :
                                    <></>
                            }
                        </>
                        <Card>
                            <div className="NavBar">
                                <Row gutter={24}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.TenantDropdownData}
                                                onValueSelect={this.onSelectSkipLogTenantMaterial}
                                                AutocompleteOnChange={this.SkipLogTenantAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                defaultValue={this.state.Tenant}
                                                key={this.state.Tenant}
                                                label={this.props.t('ExpiryDateReport.Tenant')} />
                                            <span className="required-label"></span>
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.SKUDropdownData}
                                                onValueSelect={this.onSelectSKU}
                                                AutocompleteOnChange={this.SKUAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                defaultValue={this.state.MCode}
                                                key={this.state.MCode}
                                                label={this.props.t('ExpiryDateReport.SKU')} />
                                            <SearchOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="date"
                                                name="FromDate"
                                                min={this.state.ToDate}
                                                defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                            <label>{this.props.t('OutboundSummary.From_Date')}</label>

                                            <CalendarOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <input type="date"
                                                name="ToDate"
                                                min={this.state.FromDate}
                                                defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                            <label>{this.props.t('OutboundSummary.To_Date')}</label>

                                            <CalendarOutlined className="Icon_Align" />
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={24}>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <select id="lstPrinters">
                                                <option >{t('ExpiryDateReport.List_of_Printers')}</option>
                                            </select>
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row" span={6}>
                                        <div className="divFlex">
                                            <Autocomplete
                                                options={this.state.TenantDropdownData}
                                                onValueSelect={this.onSelectLabel}
                                                defaultValue={this.state.printdesc}
                                                AutocompleteOnChange={this.LBAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key="printdesc"
                                                label={this.props.t('ExpiryDateReport.Label_Type')}
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                            <span className="required-label"></span>
                                        </div>
                                    </Col>
                                    <Col className="gutter-row button-alignment" span={12}>
                                        <Button onClick={() => this.GetDataBySearch()}>{this.props.t('ExpiryDateReport.Search')} <SearchOutlined /></Button>
                                    </Col>
                                </Row >
                            </div>
                            <Row>
                                <Col span={24}>
                                    <Table
                                        rowKey="SNo"
                                        className="table-striped-rows"
                                        columns={this.columns}
                                        rowSelection={rowSelection}
                                        dataSource={expReturns}
                                        pagination={{
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: expReturns !== undefined ? expReturns.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Button onClick={this.ClearExpiryDateLog}>Clear Expiry Date Log</Button>
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(ExpiryDateReport);