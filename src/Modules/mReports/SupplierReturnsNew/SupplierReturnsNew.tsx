import { Row, Col, Layout, Button, Table, Pagination, Card } from 'antd'
import {
    SearchOutlined, FileExcelOutlined, CalendarOutlined
} from '@ant-design/icons';
import React from 'react';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { IKeyValueData } from '../../mInventory/CustomerReturns/CustomerReturnsUtils';
import StickyText from '../../../common/StickyText/StickyText';
import { SupplierReturnsStoreCreation } from '../../mReports/SupplierReturnsNew/SupplierReturnsNewStore.store';
import { observer } from 'mobx-react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import XLSX from 'xlsx-color';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { ISupplierReturnsReports } from './SupplierReturnsNewUtils';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;


@observer
class SupplierReturnsNew extends React.Component<any, ISupplierReturnsReports> {

    columns: any = [];
    data: any = [];
     CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    Service: Service;
    //
    WarehouseEntityObject: any = []
    TenantEntityObject: any = []
    SupplierReturnsServiceEntityObj: any = []
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.Service = new Service();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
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
            sticky_message: '',
            PageSize: 25,
            PageIndex: 1,
            TotalCount: 0
        }
        this.columns = [
            {
                title: `${this.props.t('SupplierReturnsReports.S_No')}`,
                render: (text: any, record: any, index: any) => `${index + 1}`,
            },
            {
                title: `${this.props.t('SupplierReturnsReports.Supplier')}`,
                dataIndex: 'SupplierName'
            },
            {
                title: `${this.props.t('SupplierReturnsReports.Tenant')}`,
                dataIndex: 'TenantName',
            },
            {
                title: `${this.props.t('SupplierReturnsReports.SKU')}`,
                dataIndex: 'MCode',
            },
            {
                title: `${this.props.t('SupplierReturnsReports.Invoice_NO')}`,
                dataIndex: 'InvoiceNumber',
            },
            {
                title: `${this.props.t('SupplierReturnsReports.Return_Date')}`,
                dataIndex: 'ReturnDate',
            },
            {
                title: `${this.props.t('SupplierReturnsReports.Return_To_QTY')}`,
                dataIndex: 'ReturnQuantity', align: 'right'
            },
            {
                title: `${this.props.t('SupplierReturnsReports.UoM_QTY')}`,
                dataIndex: 'UoM/Qty', align: 'center'
            },
        ];

    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            WarehouseDropdownData: [],
            TenantDropdownData: [],
        })
    }
    export = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.SupplierReturnsServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "NofRecordsPerPage": 25,
            "Rownumber": 1,
            "userID": this.UserInfo.UserID
        }
        const res: any = await SupplierReturnsStoreCreation.SupplierDataExcel(this.SupplierReturnsServiceEntityObj);


        if (res.length) {
            const workSheet = XLSX.utils.json_to_sheet(res);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(res[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 45 }, { width: 15 }, { width: 13 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 15 }
            ];
            XLSX.utils.book_append_sheet(workBook, workSheet, "columns")
            //Buffer
            //    let buf=XLSX.write(workBook,{bookType:"xlsx",type:"buffer"})
            //Binary string
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            //Download
            XLSX.writeFile(workBook, "SupplierReturnsNew.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.No_data_to_export'))
            this.componentDidMount();
        }
    }
    SupplierWarehouseTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                WarehouseID: 0, WHCode: '', TenantID: 0, TenantCode: ''
            })
        }
        this.ClearDropdownData();
        this.WarehouseEntityObject = {
            "UserId": this.UserInfo.UserID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetWHDropdown_UserDropdownService(this.WarehouseEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ WarehouseDropdownData: tempData })
    }
    onSelectSupplierWareHouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value })
        this.ClearDropdownData();
    }
    SupplierTenantTrasactionAutoComplete = async (prefix: string) => {
        if (prefix === '') {
            this.setState({
                TenantID: 0, TenantCode: ''
            })
        }
        this.ClearDropdownData();
        if (this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetTenantsDropdown_WarehouseService(this.TenantEntityObject);
        const getData = JSON.parse(res.data.result);
        const tempData = []
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantCode })
            }
        }
        this.setState({ TenantDropdownData: tempData })
    }
    onSelectSupplierTenant = (data: IKeyValueData[]) => {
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
    onChangePagination = async (page: any, PageSize: any) => {
        if (page === 0) {
            page = 1
        }
        this.SupplierReturnsServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID_New": this.UserInfo.AccountID,
            "TenantID_New": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "NofRecordsPerPage": PageSize,
            "Rownumber": page,
            "IsForExcel": 0
        }
        const SupplierReturns: any = await SupplierReturnsStoreCreation.GetSupplierDataStore(this.SupplierReturnsServiceEntityObj);
         
        if (SupplierReturns === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.No_data_found'));
            return false;
        }
    };
    ViewReports = async () => {
        if (this.state.WarehouseID === undefined || this.state.WarehouseID === null || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.Please_Select_Warehouse'));
            return false;
        }
        this.SupplierReturnsServiceEntityObj = {
            "FromDate": this.state.FromDate,
            "ToDate": this.state.ToDate,
            "AccountID": this.UserInfo.AccountID,
            "TenantID": this.state.TenantID,
            "WarehouseID": this.state.WarehouseID,
            "NofRecordsPerPage": 25,
            "Rownumber": 1,
            "userID": this.UserInfo.UserID
        }
        const SupplierReturns: any = await SupplierReturnsStoreCreation.GetSupplierDataStore(this.SupplierReturnsServiceEntityObj);
         
        if (SupplierReturns === 0) {
            this.stickyText(true, 'warning', 'Warning', this.props.t('SupplierReturnsReports_StickyMsg.No_data_found'));
            return false;
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
    }
    componentDidMount() {
        document.title = "FalconWMS - Supplier Returns";
        SupplierReturnsStoreCreation.ClearStore()
    }
    render() {
         
        const { SupplierReturns } = SupplierReturnsStoreCreation;
        const { TotalCount } = this.state;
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
                                            onValueSelect={this.onSelectSupplierWareHouse}
                                            AutocompleteOnChange={this.SupplierWarehouseTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.WHCode}
                                            key={this.state.WHCode}
                                            label={this.props.t('SupplierReturnsReports.Warehouse')}
                                        /><SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row" span={6} >
                                    <div className="divFlex" >
                                        <Autocomplete
                                            options={this.state.TenantDropdownData}
                                            onValueSelect={this.onSelectSupplierTenant}
                                            AutocompleteOnChange={this.SupplierTenantTrasactionAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            defaultValue={this.state.TenantCode}
                                            key={this.state.TenantCode}
                                            label={this.props.t('SupplierReturnsReports.Tenant')}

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
                                        <label>{this.props.t('SupplierReturnsReports.From_Date')}</label>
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
                                        <label>{this.props.t('SupplierReturnsReports.To_Date')}</label>
                                        <CalendarOutlined className="Icon_Align" />
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={24}>
                                <Col className="gutter-row button-alignment" span={24}>
                                    <Button onClick={() => this.ViewReports()}>{this.props.t('SupplierReturnsReports.Search')}<SearchOutlined /></Button>
                                    <Button onClick={() => this.export()}>{this.props.t('SupplierReturnsReports.Export')}<FileExcelOutlined /></Button>
                                </Col>
                            </Row>
                            {SupplierReturns.length <= 0 ? <></> :
                                <>
                                    <Row>
                                        <Col span={24}>
                                            <Table
                                                rowKey="UniqueID"
                                                columns={this.columns}
                                                dataSource={SupplierReturns}
                                                className="Table_Scroll table-striped-rows"
                                                pagination={false}
                                            />
                                        </Col>
                                    </Row>
                                    {
                                        TotalCount < 5 ? "" :
                                            <Pagination
                                                total={TotalCount}
                                                defaultPageSize={this.state.PageSize}
                                                defaultCurrent={this.state.PageIndex}
                                                onChange={this.onChangePagination}
                                                pageSizeOptions={pageSizeOptions}
                                                showSizeChanger
                                            />
                                    }
                                </>
                            }
                        </Card>
                    </div>
                </Content>
            </div>
        )
    }
}

export default withTranslation()(SupplierReturnsNew);