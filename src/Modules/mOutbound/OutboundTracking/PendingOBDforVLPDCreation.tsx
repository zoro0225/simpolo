import { Layout, Table, Row, Col, Button, Tooltip } from 'antd';
import { SearchOutlined, FileExcelOutlined, SettingOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { OutboundTrackingStoreCreation } from './OutboundTrackingStore.store';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { Link } from 'react-router-dom';
import XLSX from 'xlsx-color';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundTrackingService } from './OutboundTrackingService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

export interface IKeyValueData {
    key: number,
    value: string
}
export interface IPendingOBDforVLPDCreation {
    WHDropdownData:IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    OBDRefNoDropdownData:IKeyValueData[],
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    OBDNumberRefNo: string
    OutboundID: number,
    obdnumber: string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
}
@observer
class PendingOBDforVLPDCreation extends React.Component<any, IPendingOBDforVLPDCreation> {
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundTrackingServiceobj: OutboundTrackingService;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    DelvDocNoEntityObject: any = [];
    Pending_OBD_for_VLPD_Creation_Columns: any = [];
    pendingOBDforVLPDCreationEntityObject: any = [];
    pendingOBDforVLPDCreationExportEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundTrackingServiceobj = new OutboundTrackingService();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData:[],
            TenantDropdownData:[],
            OBDRefNoDropdownData:[],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            OutboundID: 0,
            obdnumber: '',
            TenantName: '',
            OBDNumberRefNo: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
        }
        this.Pending_OBD_for_VLPD_Creation_Columns = [
            { title: 'ID', dataIndex: 'OutboundID', className: "display_none" },
            { title: `${this.props.t('OutboundTracking.Delv_Doc_No')}`, dataIndex: 'OBDNumberRefNo' },
            { title: `${this.props.t('OutboundTracking.Delv_Doc_Type')}`, dataIndex: 'DocumentType' },
            { title: `${this.props.t('OutboundTracking.Delv_Doc_Date')}`, dataIndex: 'OBDDate' },
            { title: `${this.props.t('OutboundTracking.Tenant_Code')}`, dataIndex: 'TenantName' },
            { title: `${this.props.t('OutboundTracking.Customer_Code')}`, dataIndex: 'CustomerName' },
            { title: `${this.props.t('OutboundTracking.Requested_By')}`, dataIndex: 'RequestedBy' },
            { title: "Warehouse", dataIndex: 'Warehouse' },
            // { title: "P.Note", dataIndex: '' },
            // { title: "Del. Pick Note", dataIndex: '' },
            // { title: 'Warehouse', dataIndex: 'WHCode' },
            // {
            //     title: 'Pick Note',
            //     dataIndex: '',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <Link target="_blank" to={`${`./DeliveryPickNote`}/${record.OutboundID}`}>
            //             <span >{`Pick Note [ ${record.LineCount} ]`} </span>
            //         </Link>,
            // },
            // {
            //     title: 'Delv. Note',
            //     dataIndex: '',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <Link target="_blank" to={`${`./DeliveryPickNoteData`}/${record.OutboundID}`}>
            //             <span >{`Del. Pick Note [ ${record.LineCount} ]`} </span>
            //         </Link>,
            // },
            // { title: 'P. Note', dataIndex: 'LineCount',render :( text: any, record: any, index: any) => ('Pick Note [ ' + text+ ' ]')},
            // { title: 'Del. Pick Note', dataIndex: 'LineCount',render :( text: any, record: any, index: any) => ('Del. Pick Note [ ' + text+ ' ]')},
            {
                title: `${this.props.t('OutboundTracking.Change')}`,
                dataIndex: '',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <Link target="_blank" to={`${`./OutboundDetails`}/${record.OutboundID}`}>
                        <span ><Tooltip placement="left" title={this.props.t('OutboundTracking.Change')}>
                            {/* POHeaderID */}
                            <SettingOutlined />
                        </Tooltip>
                        </span>
                    </Link>
            },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show:false, 
            WHDropdownData:[],
            TenantDropdownData:[],
            OBDRefNoDropdownData:[],
        })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ OutboundID: 0, OBDNumberRefNo: "", TenantID: 0, TenantName: "", WarehouseID: 0, WHCode: "" })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "USERID": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    TenantAutoComplete = async (prefix: string) => {
        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OBDPending_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ OutboundID: 0, OBDNumberRefNo: "", TenantID: 0, TenantName: "" })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ TenantDropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value  })
        this.ClearDropdownData();
    }
    DelvDocAutoComplete = async (prefix: string) => {
        if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OBDPending_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        if (prefix === "") {
            this.setState({ OutboundID: 0, OBDNumberRefNo: "" })
        }
        this.ClearDropdownData();
        this.DelvDocNoEntityObject = {
            // "OBDNumber": "",
            "WarehouseIDs": this.state.WarehouseID.toString(),
            "tenantid": this.state.TenantID,
            "accountid": (this.UserInfo.AccountID).toString(),
            "OBDNumber": "",
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetLoadVLPDDelvDocNoDropDownService(this.DelvDocNoEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].OutboundID, value: getData[i].OBDNumberRefNo })
            }
        }
        this.setState({ OBDRefNoDropdownData: tempData });
    }
    onSelectDelvDoc = (data: IKeyValueData[]) => {
        this.setState({ OutboundID: data[0].key, OBDNumberRefNo: data[0].value })
        this.ClearDropdownData();
    }
    export = async () => {
        this.pendingOBDforVLPDCreationExportEntityObject = {
            "OBDNumber": this.state.OBDNumberRefNo,
            "WarehouseID": this.state.WarehouseID.toString(),
            "Tenant": "",
            "TenantID": this.state.TenantID,
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "UserTypeID": this.UserInfo.UserTypeID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        };
        const res: any = await OutboundTrackingStoreCreation.getPendingOBDsVLPDCreationExportStore(this.pendingOBDforVLPDCreationExportEntityObject);

         
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 18 }, { width: 20 }, { width: 20 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //let buf = XLSX.write(workBook, { bookType: "xlsx", type: "buffer" })
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "PendingOBDforVLPDCreationExcel.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OBDPending_StickyMsg.No_Data_Export')}`)
            this.componentDidMount();
        }
    }
    async GetList() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.pendingOBDforVLPDCreationEntityObject = {
            "OBDNumber": this.state.OBDNumberRefNo,
            "WarehouseID": this.state.WarehouseID.toString(),
            "Tenant": "",
            "TenantID": this.state.TenantID,
            "AccountID": this.UserInfo.AccountID,
            "UserID": this.UserInfo.UserID,
            "UserTypeID": this.UserInfo.UserTypeID,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const GetData: any = await OutboundTrackingStoreCreation.getPendingOBDsVLPDCreationStore(this.pendingOBDforVLPDCreationEntityObject);
        if (GetData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('OBDPending_StickyMsg.No_Data')}`)
        }
    }
    componentDidMount() {
        // this.pendingOBDforVLPDCreationEntityObject = {
        //     "OBDNumber": "",
        //     "WarehouseIDs": this.state.WarehouseID === 0 ? this.UserInfo.Warehouses : this.state.WarehouseID,
        //     "Tenant": "",
        //     "TenantID": this.state.TenantID,
        //     "AccountID": this.UserInfo.AccountID,
        //     "UserID": this.UserInfo.UserID
        // }
        // OutboundTrackingStoreCreation.getPendingOBDsVLPDCreationStore(this.pendingOBDforVLPDCreationEntityObject);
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
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    public render() {
        const { PendingOBDsVLPDCreationData } = OutboundTrackingStoreCreation;
        const { t } = this.props;
        return (
            <div>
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
                <Content>
                    <div >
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
                                        label={t('OutboundTracking.Warehouse')}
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
                                        label={t('OutboundTracking.Tenant_Name')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.OBDRefNoDropdownData}
                                        defaultValue={this.state.OBDNumberRefNo}
                                        onValueSelect={this.onSelectDelvDoc}
                                        AutocompleteOnChange={this.DelvDocAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.OBDNumberRefNo}
                                        label={t('OutboundTracking.Search_Delv_Doc')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <div className="btn__align">
                                    <Button onClick={() => this.GetList()}>{t('OutboundTracking.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{t('OutboundTracking.Export_Excel')}<FileExcelOutlined /></Button>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={24} className='Table_Scroll'>
                                <Table
                                    rowKey="DelvDocNo"
                                    columns={this.Pending_OBD_for_VLPD_Creation_Columns}
                                    className="table-striped-rows"
                                    dataSource={PendingOBDsVLPDCreationData}
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: PendingOBDsVLPDCreationData !== undefined ? PendingOBDsVLPDCreationData.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(PendingOBDforVLPDCreation)