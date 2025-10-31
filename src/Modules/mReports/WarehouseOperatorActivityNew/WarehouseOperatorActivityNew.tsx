import { Layout, Row, Col, Button, Table, Card } from 'antd';
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import { IKeyValueData } from '../../TPL/NewWarehouse/NewWarehouseUtils';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { WarehouseOperatorStoreCreation } from '../../mReports/WarehouseOperatorActivityNew/WarehouseOperatorActivityNewStore.store'
import StickyText from '../../../common/StickyText/StickyText';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from "xlsx-color";
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

interface IWareHouseOperatorReports {
    WHDropdownData: IKeyValueData[],
    TenantDropdownData: IKeyValueData[],
    OperatorDropdownData: IKeyValueData[],
    WarehouseID: number
    WHCode: string
    TenantID: number
    TenantCode: string
    MaterialMasterID: number
    MCode: string
    sticky_show: boolean
    sticky_type: string
    sticky_title: string
    sticky_message: string
    FromDate: string
    ToDate: string
    UserID: number
    FirstName: string
}
@observer
class WarehouseOperatorActivityNew extends React.Component<any, IWareHouseOperatorReports> {
    columns: any = [];
    data: any = [];
    DropdownServiceobj: CommonAutoCompleteServices;
    Service: Service;
    //
    WarehouseEntityObject: any = []
    TenantEntityObject: any = []
    OperatorListEntityObject: any = []
    WarehouseOperatorServiceEntityObj: any = []
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WHDropdownData: [],
            TenantDropdownData: [],
            OperatorDropdownData: [],
            WarehouseID: 0,
            WHCode: '',
            TenantID: 0,
            TenantCode: '',
            MaterialMasterID: 0,
            MCode: '',
            FromDate: '',
            ToDate: '',
            //
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            //
            UserID: 0,
            FirstName: ''

        }
        this.columns = [
            { title: `${this.props.t('WarehouseOperatorActivity.Operator')}`, dataIndex: 'FirstName', className: 'operator-header',onCell: () => ({ className: 'operator-cell' }) },
            {
                title: "Inbound Productivity",
                className: 'inbound-header',
                children: [
                    { title: `${this.props.t('WarehouseOperatorActivity.Role_Assigned')}`, dataIndex: 'UserRole', className: 'inbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Plant')}`, dataIndex: 'Plant', className: 'inbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Receiving_Pallet_Count')}`, dataIndex: 'ReceivedPallets', align: 'right', className: 'inbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Box_Qty')}`, dataIndex: 'BoxQty', align: 'right',className: 'inbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Pallet_Putaway')}`, dataIndex: 'PalletPutAway', align: 'right', className: 'inbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Box_Putaway')}`, dataIndex: 'BoxPutaway', align: 'right', className: 'inbound-cell' },
                ]
            },
            {
                title: "Outbound Productivity",
                className: 'outbound-header',
                children: [
                    { title: `${this.props.t('WarehouseOperatorActivity.Total_Pallet_Picked')}`, dataIndex: 'TotalPalletsPicked',align: 'right', className: 'outbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Total_Boxes_Picked')}`, dataIndex: 'TotalBoxesPicked', align: 'right', className: 'outbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Total_Box_Sorted_Qty')}`, dataIndex: 'TotalBoxSortedQty', align: 'right', className: 'outbound-cell' },
                    { title: `${this.props.t('WarehouseOperatorActivity.Total_Box_Loaded_Qty')}`, dataIndex: 'TotalBoxLoadedQty', align: 'right', className: 'outbound-cell' },
                ]
            }
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WHDropdownData: [],
            TenantDropdownData: [],
            OperatorDropdownData: []
        })
    }

    export = async () => {
        if (!this.state.WarehouseID) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('WarehouseOperatorActivity_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.WarehouseOperatorServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID_New": this.UserInfo.AccountID,
            "TenantID_New": this.state.TenantID,
            "Warehouseid": this.state.WarehouseID,
            "UserID_New": this.state.UserID
        }
        const getData: any = await WarehouseOperatorStoreCreation.WarehouseOperatorDataExport(this.WarehouseOperatorServiceEntityObj);
        if (!getData.length) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('WarehouseOperatorActivity_StickyMsg.No_data_to_export'));
            this.componentDidMount();
            return;
        }
        const header1 = [
            this.props.t('WarehouseOperatorActivity.Operator'),
            this.props.t('Inbound Productivity'), '', '', '', '', '',
            this.props.t('Outbound Productivity'), '', '', ''
        ];
        const header2 = [
            '',
            this.props.t('WarehouseOperatorActivity.Role_Assigned'),
            this.props.t('WarehouseOperatorActivity.Plant'),
            this.props.t('WarehouseOperatorActivity.Receiving_Pallet_Count'),
            this.props.t('WarehouseOperatorActivity.Box_Qty'),
            this.props.t('WarehouseOperatorActivity.Pallet_Putaway'),
            this.props.t('WarehouseOperatorActivity.Box_Putaway'),
            this.props.t('WarehouseOperatorActivity.Total_Pallet_Picked'),
            this.props.t('WarehouseOperatorActivity.Total_Boxes_Picked'),
            this.props.t('WarehouseOperatorActivity.Total_Box_Sorted_Qty'),
            this.props.t('WarehouseOperatorActivity.Total_Box_Loaded_Qty')
        ];
        const rows = getData.map((row: any) => [
            row.FirstName,
            row.UserRole,
            row.Plant,
            row.ReceivedPallets,
            row.BoxQty,
            row.PalletPutAway,
            row.BoxPutaway,
            row.TotalPalletsPicked,
            row.TotalBoxesPicked,
            row.TotalBoxSortedQty,
            row.TotalBoxLoadedQty
        ]);
        const aoa = [header1, header2, ...rows];
        const ws = XLSX.utils.aoa_to_sheet(aoa);
        ws['!merges'] = [
            { s: { r: 0, c: 0 }, e: { r: 1, c: 0 } },   // Operator
            { s: { r: 0, c: 1 }, e: { r: 0, c: 6 } },   // Inbound Productivity
            { s: { r: 0, c: 7 }, e: { r: 0, c: 10 } },  // Outbound Productivity
        ];
        ws['!cols'] = [
            { wch: 20 }, // Operator
            { wch: 20 }, // Role
            { wch: 18 }, // Plant
            { wch: 35 }, // Receiving Pallet Count (increased)
            { wch: 18 },
            { wch: 18 },
            { wch: 18 },
            { wch: 20 },
            { wch: 20 },
            { wch: 20 },
            { wch: 20 }
        ];
        ws['A1'].s = { alignment: { vertical: "center", horizontal: "center" }, font: { bold: true } };
        ws['B1'].s = { alignment: { vertical: "center", horizontal: "center" }, font: { bold: true } };
        ws['H1'].s = { alignment: { vertical: "center", horizontal: "center" }, font: { bold: true } };
        for (let col = 0; col <= 10; col++) {
            const cellAddress = XLSX.utils.encode_cell({ r: 1, c: col });
            if (ws[cellAddress]) {
                ws[cellAddress].s = {
                    font: { bold: true },
                    alignment: { horizontal: 'center', vertical: 'center' }
                };
            }
        }
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "WarehouseOperatorActivity");
        XLSX.writeFile(wb, "WarehouseOperatorActivityNew.xlsx");
    };
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: '', UserID: 0, FirstName: ''
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "prefix": prefix,
            "userid": this.UserInfo.UserID
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WHDropdownData: tempData })
    }
    onSelectWarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    WarehouseOperatorTenantAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: '', UserID: 0, FirstName: ''
            })
        }
        this.ClearDropdownData();
        this.TenantEntityObject = {
            "prefix": prefix,
            "whid": this.state.WarehouseID
        }
        const res: any = await this.DropdownServiceobj.GetTenantsDropdown_WarehouseService(this.TenantEntityObject);
        const getData = JSON.parse(res.data.result);
        if (getData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('WarehouseOperatorActivity_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectWarehouseOperatorTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
    }
    WarehouseOperatorAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                UserID: 0, FirstName: ''
            })
        }
        this.ClearDropdownData();
        this.OperatorListEntityObject = {
            "flag": 0,
            "WarehouseID": this.state.WarehouseID,
            "logAccountID": this.UserInfo.AccountID,
            "TenantID": this.state.TenantID,
            "prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetUsers_RPRTService(this.OperatorListEntityObject);
        const getData = JSON.parse(res.data.result);

        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ OperatorDropdownData: tempData })
    }
    onSelectWarehouseOperator = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FirstName: data[0].value })
        this.ClearDropdownData();
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_message: message,
            sticky_title: title,
        })
        return false;
    }
    getDatafromChild(val: boolean) {
        this.setState({
            sticky_show: val
        })
    }
    async ViewReports() {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('WarehouseOperatorActivity_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        if (this.state.FromDate === undefined || this.state.FromDate === null || this.state.FromDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_From_Date'));
            return false;
        }
        if (this.state.ToDate === undefined || this.state.ToDate === null || this.state.ToDate === '') {
            this.stickyText(true, 'warning', 'Warning', this.props.t('OutboundSummary_StickyMsg.Please_Select_To_Date'));
            return false;
        }
        this.WarehouseOperatorServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID_New": this.UserInfo.AccountID,
            "TenantID_New": this.state.TenantID,
            "Warehouseid": this.state.WarehouseID,
            "UserID_New": this.state.UserID
        }
        const res: any = await WarehouseOperatorStoreCreation.GetWarehouseOperatorDataStore(this.WarehouseOperatorServiceEntityObj);
        if (res.length === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('WarehouseOperatorActivity_StickyMsg.No_data_found'));
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    componentDidMount() {
        document.title = "FalconWMS - WareHouse Operator Activity";
        WarehouseOperatorStoreCreation.ClearStore();
    }
    public render() {
        const { WarehouseOperatorReturns } = WarehouseOperatorStoreCreation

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
                            <Row gutter={16}>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.WHDropdownData}
                                            onValueSelect={this.onSelectWarehouse}
                                            AutocompleteOnChange={this.WarehouseAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('WarehouseOperatorActivity.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectWarehouseOperatorTenant}
                                            AutocompleteOnChange={this.WarehouseOperatorTenantAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantCode}
                                            key={this.state.TenantCode}
                                            label={this.props.t('WarehouseOperatorActivity.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.OperatorDropdownData}
                                            onValueSelect={this.onSelectWarehouseOperator}
                                            AutocompleteOnChange={this.WarehouseOperatorAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.FirstName}
                                            key={this.state.FirstName}
                                            label={this.props.t('WarehouseOperatorActivity.Operator')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            max={this.state.ToDate === "" ? new Date().toISOString().split('T')[0] : this.state.ToDate}
                                            defaultValue={this.state.FromDate} onChange={this.handleChange} />
                                        <label>{this.props.t('WarehouseOperatorActivity.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            max={new Date().toISOString().split('T')[0]}
                                            defaultValue={this.state.ToDate} onChange={this.handleChange} />
                                        <label>{this.props.t('WarehouseOperatorActivity.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={12}>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('WarehouseOperatorActivity.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('WarehouseOperatorActivity.Export')}<FileExcelOutlined /></Button>
                                </Col>

                            </Row>
                            {WarehouseOperatorReturns.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24} >
                                            <Table
                                                rowKey="UniqueID"
                                                columns={this.columns}
                                                className="table-striped-rows Table_Scroll"
                                                dataSource={WarehouseOperatorReturns}
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: WarehouseOperatorReturns !== undefined ? WarehouseOperatorReturns.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        );
    }
}

export default withTranslation()(WarehouseOperatorActivityNew);