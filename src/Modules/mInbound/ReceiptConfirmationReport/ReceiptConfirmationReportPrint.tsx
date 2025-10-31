import { Row, Col, Layout, Table, Card } from 'antd'
import './../../../Css/RTRReports.css'
import React from 'react';
import { ReceiptConfirmationReportService } from './ReceiptConfirmationReportService.service';
import { Service } from '../../../common/axiosSetup';
import { ReceivingConfirmationReportStoreCreation } from './ReceiptConfirmationReportStore.store';
import { observer } from 'mobx-react';
import StickyText from '../../../common/StickyText/StickyText';
import {  pageSizeOptions } from '../../../Auth/Api/Env';
import './../../../Css/RTRReports.css'
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
const { Content } = Layout;

interface IReceiptConfirmationReport {
    StoreRefNo: string,
    Address1: string,
    ShipmentReceivedOn: string,
    TenantName: string,
    ShipmentType: string,
    VehicleRegistrationNo: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    date:string
}
@observer
class ReceiptConfirmationReportPrint extends React.Component<any, IReceiptConfirmationReport> {
    Service: Service;
    columns: any = [];
    data: any = [];
    ReceiptConfirmationReportServiceObj = ReceiptConfirmationReportService;
    ReceivingConfirmationReportEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            StoreRefNo: '',
            Address1: '',
            ShipmentReceivedOn: '',
            TenantName: '',
            ShipmentType: '',
            VehicleRegistrationNo: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            date: new Date().toLocaleString("hi-IN")
        }
        this.columns = [
            { title: 'Item Code', dataIndex: 'MCode' },
            { title: 'Description.', dataIndex: 'MDescription' },
            { title: 'UoM', dataIndex: 'InvUoM' },
            { title: 'Expected Qty.', dataIndex: 'InvoiceQuantity', align: 'right' },
            { title: 'Received Qty.', dataIndex: 'ReceivedQty', align: 'right' },
            { title: 'Good Qty.', dataIndex: 'GoodQty', align: 'right' },
            { title: 'Damaged Qty.', dataIndex: 'DamagedQty' , align: 'right'},
            { title: 'Excess Qty.', dataIndex: 'ExcessQty', align: 'right' },
            { title: 'Short Qty.', dataIndex: 'ExcessOrShortQty' , align: 'right'},
            { title: 'Volume (CBM)', dataIndex: 'MVolume' , align: 'right'}
        ];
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
    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }

    async componentDidMount() {
        document.title = "FalconWMS - Receipt Conformation Report"
        this.ReceivingConfirmationReportEntityObject = {
            "InboundID": this.props.match.params.inbid,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        ReceivingConfirmationReportStoreCreation.ReceivingConfirmationReportStore(this.ReceivingConfirmationReportEntityObject);
        var GetData = await ReceivingConfirmationReportStoreCreation.ReceivingConfirmationReportStore(this.ReceivingConfirmationReportEntityObject);
        this.setState({ ...GetData[0] });
        if (GetData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', 'No data found');
        }
        window.print();
        window.onmousemove = function () {
            window.close();
        }
    }

    render() {
        const { ReceivingConfirmationReport } = ReceivingConfirmationReportStoreCreation;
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
                        <Row gutter={24} className="Row">
                            <Col span={6}>
                            </Col>
                            <Col span={10}>
                                <h1 style={{ textAlign: 'center' }}>Receipt Confirmation Report</h1>
                            </Col>
                            <Col className="gutter-row button-alignment" span={8}>
                               
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={24}>
                                <Card >
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <p><b>Receipt ID</b>: {this.state.StoreRefNo}</p>
                                            <p><b>Document Date</b> : {this.state.ShipmentReceivedOn}</p>
                                        </Col>
                                        <Col span={12}>
                                            <p><b>Company Name </b> : {this.state.TenantName}</p>
                                            <p><b>Address      </b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:{this.state.Address1}</p>
                                            <p><b>Shipment Type</b> : {this.state.ShipmentType}</p>
                                            <p><b>Truck No./TrallerID</b>&nbsp;&nbsp;:{this.state.VehicleRegistrationNo} </p>
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                            <Col className="gutter-row button-alignment" span={18}>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={24}>
                                <Table
                                    rowKey="UniqueID"
                                    columns={this.columns}
                                    dataSource={ReceivingConfirmationReport}
                                    className="PrintTable"
                                    pagination={{
                                        pageSizeOptions: pageSizeOptions,
                                        showSizeChanger: true,
                                        defaultPageSize: 25,
                                        hideOnSinglePage: ReceivingConfirmationReport !== undefined ? ReceivingConfirmationReport.length <= 25 ? true : false : true
                                    }}
                                />
                            </Col>
                        </Row>
                        <Row gutter={24} >
                                    <Col span={8} >
                                        <b>Delivery Doc. No. : {this.state.StoreRefNo}</b>
                                    </Col>
                                    <Col span={8}>
                                        <b>Printed On : {this.state.date}</b>
                                    </Col>
                                    <Col span={8}>
                                        <b>www.FalconWMS.com</b>
                                    </Col>
                                </Row>
                    </div>
                </Content>
            </div>
        )
    }
}
export default ReceiptConfirmationReportPrint
