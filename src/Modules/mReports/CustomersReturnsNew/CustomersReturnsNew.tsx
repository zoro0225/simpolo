import { Row, Col, Layout, Button, Table, Card } from 'antd'
import XLSX from "xlsx-color";
import { SearchOutlined, FileExcelOutlined, CalendarOutlined } from '@ant-design/icons';
import React from 'react';
import { Service } from '../../../common/axiosSetup';
import StickyText from '../../../common/StickyText/StickyText';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData } from '../../mInventory/FastMovingLocsTransfer/FastMovingLocsTransferUtils';
import { customerReturnsStoreCreation } from './CustomerReturnsNewStore.store'
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { ICustomerReturnsReports, WarehouseEntityObject, TenantEntityObject, CustomerReturnsServiceEntityObj } from './CustomersReturnsNewUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;

@observer
class CustomersReturnsNew extends React.Component<any, ICustomerReturnsReports> {

    columns: any = [];
    Service: Service;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WarehouseDropdownData: [],
            TenantDropdownData: [],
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
            sticky_message: ''
        }
        this.columns = [
            { title: `${this.props.t('CustomerReturnsReports.S_No')}`, dataIndex: '', render: (text: any, record: any, index: any) => `${index + 1}` },
            { title: `${this.props.t('CustomerReturnsReports.Customer')}`, dataIndex: 'CustomerName' },
            { title: `${this.props.t('CustomerReturnsReports.SKU')}`, dataIndex: 'MCode' },
            { title: `${this.props.t('CustomerReturnsReports.So_Number')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('CustomerReturnsReports.Return_Date')}`, dataIndex: 'ReturnDate' },
            { title: `${this.props.t('CustomerReturnsReports.Return_To_QTY')}`, dataIndex: 'ReturnQuantity', align: 'right' },
            { title: `${this.props.t('CustomerReturnsReports.UoM_QTY')}`, dataIndex: 'UoM/Qty', align: 'center' },
        ];
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WarehouseDropdownData: [],
            TenantDropdownData: []
        })
    }

    export = async () => {
         
        let CustomerReturnsServiceEntityObj: CustomerReturnsServiceEntityObj = {
            FromDate: this.state.FromDate,
            ToDate: this.state.ToDate,
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            IsForExcel: 1
        }
        const res: any = await customerReturnsStoreCreation.CustomerDataExcel(CustomerReturnsServiceEntityObj);


        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 25 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "CustomersReturnsNew.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturnsReports_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    CustomerWarehouseTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ WarehouseID: 0, WHCode: '' })
        }
        this.ClearDropdownData();
        let WarehouseEntityObject: WarehouseEntityObject = {
            UserId: this.UserInfo.UserID,
            prefix: prefix,
        }
        // const res: any = await this.DropdownServiceobj.getWarehouseService(WarehouseEntityObject);
        // const getData = JSON.parse(res.data.entityObject.result);
        // const tempData = []
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
        //     }
        // }
        // this.setState({ WarehouseDropdownData: tempData })
    }
    onSelectCustomerWareHouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    CustomerTenantTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({ TenantID: 0, TenantCode: '' })
        }
        this.ClearDropdownData();
        let TenantEntityObject: TenantEntityObject = {
            WarehouseID: this.state.WarehouseID,
            prefix: prefix
        }
        // const res: any = await this.DropdownServiceobj.getTenantService(TenantEntityObject);
        // const getData = JSON.parse(res.data.entityObject.result);
        // if (getData.length === 0) {
        //     this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturnsReports_StickyMsg.TenantData_is_NULL'));
        //     return false;
        // }
        // const tempData = []
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
        //     }
        // }
        // this.setState({ TenantDropdownData: tempData })
    }
    onSelectCustomerTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantCode: data[0].value })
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
    ViewReports = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturnsReports_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        let CustomerReturnsServiceEntityObj: CustomerReturnsServiceEntityObj = {
            FromDate: this.state.FromDate,
            ToDate: this.state.ToDate,
            AccountID_New: this.UserInfo.AccountID,
            TenantID_New: this.state.TenantID,
            WarehouseID: this.state.WarehouseID,
            IsForExcel: 0
        }
        const CustomerReturns: any = await customerReturnsStoreCreation.GetCustomerDataStore(CustomerReturnsServiceEntityObj);
         
        if (CustomerReturns === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('CustomerReturnsReports_StickyMsg.No_data_found'));
            return false;
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }
    componentDidMount() {
        document.title = "FalconWMS - Customer Returns New";
        customerReturnsStoreCreation.ClearStore()
    }
    render() {
        const { CustomerReturns } = customerReturnsStoreCreation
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
                                            options={this.state.WarehouseDropdownData}
                                            onValueSelect={this.onSelectCustomerWareHouse}
                                            AutocompleteOnChange={this.CustomerWarehouseTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('CustomerReturnsReports.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectCustomerTenant}
                                            AutocompleteOnChange={this.CustomerTenantTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantCode}
                                            key={this.state.TenantCode}
                                            label={this.props.t('CustomerReturnsReports.Tenant')}
                                        /><SearchOutlined className="Icon_Align" />

                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="FromDate"
                                            defaultValue={this.state.FromDate}
                                            max={this.state.ToDate}
                                            onChange={this.handleChange} />
                                        <label>{this.props.t('CustomerReturnsReports.From_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <input type="date"
                                            name="ToDate"
                                            min={this.state.FromDate}
                                            defaultValue={this.state.ToDate}
                                            onChange={this.handleChange} />
                                        <label>{this.props.t('CustomerReturnsReports.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}>
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('CustomerReturnsReports.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('CustomerReturnsReports.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {CustomerReturns.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                columns={this.columns}
                                                dataSource={CustomerReturns}
                                                className="Table_Scroll table-striped-rows"
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: CustomerReturns !== undefined ? CustomerReturns.length <= 25 ? true : false : true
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
        )
    }
}

export default withTranslation()(CustomersReturnsNew);