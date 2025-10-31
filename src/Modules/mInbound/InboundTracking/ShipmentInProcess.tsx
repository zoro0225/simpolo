import { Button, Col, Row, Table, Tooltip } from 'antd';
import { SearchOutlined, FileExcelOutlined, SettingOutlined } from '@ant-design/icons';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import React from 'react';
import { InboundTrackingStoreCreation } from './InboundTrackingStore.store';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';
import XLSX from 'xlsx-color';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { InboundTrackingService } from './InboundTrackingService.service';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';

interface IKeyValueData {
    key: number,
    value: string
}
interface IDetailsProps {
    WHDropdownData:IKeyValueData[],
    TenantDropdownData:IKeyValueData[],
    StoreRefDropdownData: IKeyValueData[],
    AccountID: number,
    Account: string,
    WarehouseID: number,
    WHCode: string,
    TenantID: number,
    TenantName: string,
    InboundID: number,
    StoreRefNo: string,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
}

@observer
class ShipmentInProcess extends React.Component<any, IDetailsProps> {
    Service: Service;
    InboundTrackingServiceobj: InboundTrackingService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    Shipments_Process_columns: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    StoreRefNumbersEntityObject: any = [];
    InProcessListEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.InboundTrackingServiceobj = new InboundTrackingService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData:[],
            TenantDropdownData:[],
            StoreRefDropdownData: [],
            AccountID: 0,
            Account: '',
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantName: '',
            InboundID: 0,
            StoreRefNo: '',
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
        }
        this.Shipments_Process_columns = [
            {
                title: `${this.props.t('InboundTracking.Store_Ref_No')}`, dataIndex: 'StoreRefNo',
                render: (text: any, record: any, index: any) => (<div style={{ display: 'flex' }}>{
                    record.ResourcePath.length ? <a href={record.ResourcePath} target="blank">{text}</a> : text}<span className={record.IsShipmentDelayed === 1 ? "Notify" : ''}></span></div>
                ),
            },
            { title: `${this.props.t('InboundTracking.Shipment_Type')}`, dataIndex: 'ShipmentType' },
            { title: `${this.props.t('InboundTracking.Doc_Rcvd_Date')}`, dataIndex: 'DocReceivedDate' },
            { title: `${this.props.t('InboundTracking.Shipment_Exp_Dt')}`, dataIndex: 'ShipmentExpectedDate' },
            { title: `${this.props.t('InboundTracking.Shipment_Rcvd_Dt')}`, dataIndex: 'ShipmentReceivedOn' },
            { title: `${this.props.t('InboundTracking.Supplier')}`, dataIndex: 'SupplierName' },
            { title: `${this.props.t('InboundTracking.WH_Code')}`, dataIndex: 'WHCode' },
            { title: `${this.props.t('InboundTracking.Status')}`, dataIndex: 'InboundStatus' },
            {
                title: `${this.props.t('InboundTracking.RTR')}`, dataIndex: 'RTR',
                textAlign: 'center',
                width:100,
                render: (text: any, record: any, index: any) =>
                    <Link target="_blank" to={`${`./RTReport`}/${record.InboundID}`} className="cursor_pointer">
                        <span >{`${this.props.t('InboundTracking.RTR')} [ ${record.LineCount} ]`} </span>
                    </Link>,

            },
            // {
            //     title: `${this.props.t('InboundTracking.RCR')}`, dataIndex: 'RCR',
            //     textAlign: 'center',
            //     render: (text: any, record: any, index: any) =>
            //         <Link target="_blank"  to={`${`/Inbound/ReceiptConfirmationReport`}/${record.InboundID}`} className="cursor_pointer">
            //             <span>{this.props.t('InboundTracking.RCR')}</span>
            //         </Link>,
            // },  Suggested By Haritha.M
            {
                title: `${this.props.t('InboundTracking.Change')}`,
                dataIndex: '',
                align:'center',
                key: 'x',
                render: (text: any, record: any, index: any) =>
                    <Link target="_blank" to={`${`/Inbound/InboundDetails`}/${record.InboundID}`} className="cursor_pointer">
                        <span ><Tooltip placement="left" title={this.props.t('InboundTracking.Change')}>
                            <SettingOutlined />
                        </Tooltip>
                        </span>
                    </Link>
            },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            StoreRefDropdownData: [],
        })
    }
    export = async () => {
        this.InProcessListEntityObject =
        {
            "warehouseId": this.state.WarehouseID.toString(),
            "storeRefNo": this.state.StoreRefNo,
            "tenant": this.state.TenantName.split('-')[0],
            "tenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID
        };
        const res: any = await InboundTrackingStoreCreation.InProcessListExcelStore(this.InProcessListEntityObject);
        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 17 }, { width: 18 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "ShipmentInProcessExcel.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.No_Data_to_Export')}`)
        }
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '', TenantID: 0, TenantName: '', InboundID: 0, StoreRefNo: '' });
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "prefix": prefix,
            "userid": this.UserInfo.UserID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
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
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantName: '', InboundID: 0, StoreRefNo: '' });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        this.TenantEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantDropdown_WarehouseService(this.TenantEntityObject);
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
        this.setState({ TenantID: data[0].key, TenantName: data[0].value })
        this.ClearDropdownData();
    }
    StoreRefNumbersAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ InboundID: 0, StoreRefNo: '' });
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.StoreRefNumbersEntityObject = {
            "warehouseIDs": this.state.WarehouseID,
            "storeRefNo": "",
            "accountID_New": this.UserInfo.AccountID,
            "tenantID": this.state.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetSIPStoreRefNumbersService(this.StoreRefNumbersEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InboundID, value: getData[i].StoreRefNo })
            }
        }
        this.setState({ StoreRefDropdownData: tempData });
    }
    onSelectStoreRefNumbers = (data: IKeyValueData[]) => {
        this.setState({ InboundID: data[0].key, StoreRefNo: data[0].value })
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
    GetInProcessListBySearch() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Warehouse')}`);
            return false;
        }
        if (this.state.TenantID === undefined || this.state.TenantID === null || this.state.TenantID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InboundTracking_StickyMsg.Please_Select_Tenant')}`);
            return false;
        }
        this.InProcessListEntityObject =
        {
            "warehouseId": this.state.WarehouseID.toString(),
            "storeRefNo": this.state.StoreRefNo,
            "tenant": this.state.TenantName.split('-')[0],
            "tenantID": this.state.TenantID,
            "accountID": this.UserInfo.AccountID
        };
        InboundTrackingStoreCreation.getInProcessListStore(this.InProcessListEntityObject);
    }
    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }

    public render() {
        const { InProcessList } = InboundTrackingStoreCreation;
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
                <Row gutter={16}>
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
                                label={t('InboundTracking.Warehouse')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.TenantDropdownData}
                                onValueSelect={this.onSelectTenant}
                                defaultValue={this.state.TenantName}
                                AutocompleteOnChange={this.TenantAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.TenantName}
                                label={t('InboundTracking.Tenant')}
                            /><SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.StoreRefDropdownData}
                                onValueSelect={this.onSelectStoreRefNumbers}
                                defaultValue={this.state.StoreRefNo}
                                AutocompleteOnChange={this.StoreRefNumbersAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.StoreRefNo}
                                label={t('InboundTracking.Store_Ref_No')}
                            /><SearchOutlined className="Icon_Align" />
                        </div>
                    </Col>
                    <Col className="gutter-row  button-alignment" span={6}>
                        <Button  onClick={() => this.GetInProcessListBySearch()}>{t('InboundTracking.Search')} <SearchOutlined /></Button>
                        <Button onClick={() => this.export()}>{t('InboundTracking.Export')} <FileExcelOutlined /></Button>
                    </Col>
                </Row>
                <Row>
                    <Col span={24} className='Table_Scroll'>
                        <Table
                            rowKey="StoreRefNo"
                            className="table-striped-rows"
                            columns={this.Shipments_Process_columns}
                            dataSource={InProcessList}
                            pagination={{
                                pageSizeOptions: pageSizeOptions,
                                showSizeChanger: true,
                                defaultPageSize: 25,
                                hideOnSinglePage: InProcessList !== undefined ? InProcessList.length <= 25 ? true : false : true
                            }}
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}
export default withTranslation()(ShipmentInProcess)