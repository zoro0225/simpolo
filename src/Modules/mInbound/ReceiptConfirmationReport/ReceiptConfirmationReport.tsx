import { Row, Col, Layout, Button, Table, Card, Checkbox } from 'antd'
import { FileExcelOutlined, PrinterFilled } from '@ant-design/icons';
import React from 'react';
import { ReceiptConfirmationReportService } from './ReceiptConfirmationReportService.service';
import { Service } from '../../../common/axiosSetup';
import { ReceivingConfirmationReportStoreCreation } from './ReceiptConfirmationReportStore.store';
import { observer } from 'mobx-react';
import { NavLink } from 'react-router-dom';
import RollbackOutlined from '@ant-design/icons/lib/icons/RollbackOutlined';
import StickyText from '../../../common/StickyText/StickyText';
import { Excel, pageSizeOptions } from '../../../Auth/Api/Env';
import autoTable from 'jspdf-autotable';
import './../../../Css/RTRReports.css'
import XLSX from 'xlsx-color';
import jsPDF from 'jspdf';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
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
    Table: any
    Table1: any,
    date: string
}
@observer
class ReceiptConfirmationReport extends React.Component<any, IReceiptConfirmationReport> {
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
            Table: [],
            Table1: [],
            date: new Date().toLocaleString("en-AU"),
        }
        this.columns = [
            { title: `${this.props.t('ReceiptConfirmationReport.S_No')}`, dataIndex: 'LineNumber' },
            {
                title: <div>{this.props.t('ReceiptConfirmationReport.SKU')}<div className="SKUDesc">{this.props.t('DeliveryPickNote.Description')}</div></div>,
                dataIndex: "",
                fixed: 'left',
                width: 280,
                render: (text: any, record: any, index: any) => {
                  return (
                    <div className="barcode_size" style={{overflowWrap:'normal',width:'100%'}}>
                      <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                      <p className="SKUDesc">({record.MDescription})</p>
                    </div>
                  );
                },
              },
            { title: `${this.props.t('ReceiptConfirmationReport.UoM')}`, dataIndex: 'InvUoM' },
            {
                title: `${this.props.t('ReceiptConfirmationReport.Expected_Qty')}`, dataIndex: 'InvoiceQuantity', align: 'right',
            },
            { title: `${this.props.t('ReceiptConfirmationReport.Received_Qty')}`, dataIndex: 'ReceivedQty' , align: 'right'},
            { title: `${this.props.t('ReceiptConfirmationReport.Good_Qty')}`, dataIndex: 'GoodQty', align: 'right' },
            { title: `${this.props.t('ReceiptConfirmationReport.Damaged_Qty')}`, dataIndex: 'DamagedQty', align: 'right' },
            { title: `${this.props.t('ReceiptConfirmationReport.Excess_Qty')}`, dataIndex: 'ExcessQty', align: 'right' },
            { title: `${this.props.t('ReceiptConfirmationReport.Short_Qty')}`, dataIndex: 'ExcessOrShortQty' , align: 'right'},
            { title: `${this.props.t('ReceiptConfirmationReport.Volume_CBM')}`, dataIndex: 'MVolume', align: 'right' },
            {
                title: `${this.props.t('ReceiptConfirmationReport.PrintLabel')}`, dataIndex: '',
                render: (text: any, record: any, index: any) =>
                    <span >
                        <Checkbox></Checkbox>
                        {/* onChange={(event) => this.CustomerReturnOnCheck(event, record)} */}
                    </span>
            },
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
    print = async (record: any) => {
        let data: any = {
            "InboundID": this.props.match.params.inbid,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var res = await ReceivingConfirmationReportStoreCreation.ReceivingConfirmationReportStore(data);
        var table: any = res.Table1;
        var table1: any = res.Table;
        this.setState({ Table: table[0], Table1: table1 })
        var htmlToPrint = '' +
            '<style type="text/css">' +
            '</style>';
        var divContents = document.getElementById("packingslip")?.innerHTML;
        var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        var URL = "/Outbound/OutboundDetails/" + this.props.ObId;
        var a: any = window.open(URL, "_blank", strWindowFeatures);
        a.document.write('<html>');
        a.document.write('<body > <h1>');
        a.document.write(divContents);
        a.document.write(htmlToPrint);
        a.document.write('</body></html>');
        a.print();
        a.onmousemove = function () {
            a.close();
        }
    };
    pdf = async () => {
        const unit = "pt";
        const size = "A4"; // Use A1, A2, A3 or A4
        const orientation = "landscape"; // portrait or landscape
        const doc = new jsPDF(orientation, unit, size);
        doc.setFontSize(15);
        const headers = [["SKU", "Description", "UoM", "Expected Qty.", "Received Qty.", "Good Qty.", "Damaged Qty.", "Excess Qty.", "Short Qty.", "Volume(CBM)"]];         
        const res: any = await ReceivingConfirmationReportStoreCreation.GetDataForExcel();
        const data = res.map((elt: any) => [elt.MCode, elt.MDescription, elt.InvUoM, elt.InvoiceQuantity, elt.ReceivedQty, elt.GoodQty, elt.DamagedQty, elt.ExcessQty, elt.ExcessOrShortQty, elt.MVolume]);
        autoTable(doc, {
            head: headers,
            body: data
        });
        doc.save("ReceiptConfirmationReport.pdf")
    }
    export = async () => {
         
        var tempdata: any = []
        const res: any = await ReceivingConfirmationReportStoreCreation.GetDataForExcel();
        for (var j = 0; j < res.length; j++) {
            tempdata.push({
                "SKU": res[j].MCode === undefined ? "" : res[j].MCode,
                "Description": res[j].MDescription === undefined ? "" : res[j].MDescription,
                "UoM": res[j].InvUoM === undefined ? "" : res[j].InvUoM,
                "Expected Qty.": res[j].InvoiceQuantity === undefined ? "" : res[j].InvoiceQuantity,
                "Received Qty.": res[j].ReceivedQty === undefined ? "" : res[j].ReceivedQty,
                "Good Qty.": res[j].GoodQty === undefined ? "" : res[j].GoodQty,
                "Damaged Qty.": res[j].DamagedQty === undefined ? "" : res[j].DamagedQty,
                "Excess Qty.": res[j].ExcessQty === undefined ? "" : res[j].ExcessQty,
                "Short Qty.": res[j].ExcessOrShortQty === undefined ? "" : res[j].ExcessOrShortQty,
                "Volume(CMB)": res[j].MVolume === undefined ? "" : res[j].MVolume
            })
        }
        if (tempdata.length) {
            const workSheet = XLSX.utils.json_to_sheet(tempdata);
            const workBook = XLSX.utils.book_new()
            var len = Object.keys(tempdata[0]).length + 65;
            for (let i = 65; i < len; i++) {
                workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
            }
            workSheet['!cols'] = [{ width: 15 }, { width: 18 }, { width: 10 }, { width: 15 }, { width: 15 }, { width: 12 }, { width: 15 },//7
            { width: 15 }, { width: 12 }, { width: 15 }, { width: 15 }];
            XLSX.utils.book_append_sheet(workBook, workSheet, "RCR")
            XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
            XLSX.writeFile(workBook, "ReceiptConfirmationReport.xlsx")
        }
        else {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceiptConfirmationReport_StickyMsg.No_Data_to_Export')}`)
            this.componentDidMount();
        }
    }
    async componentDidMount() {
        document.title = "FalconWMS - Receipt Conformation Report"
        this.ReceivingConfirmationReportEntityObject = {
            "InboundID": this.props.match.params.inbid,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var GetData = await ReceivingConfirmationReportStoreCreation.ReceivingConfirmationReportStore(this.ReceivingConfirmationReportEntityObject);
        this.setState({ ...GetData.Table1[0] });
        if (GetData.length === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('ReceiptConfirmationReport_StickyMsg.No_Data_found')}`);
        }
    }

    render() {
        const { ReceivingConfirmationReport } = ReceivingConfirmationReportStoreCreation;
        const { t } = this.props;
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
                            <Row gutter={24} className="Row">
                                <Col span={6}>
                                </Col>
                                <Col span={10}>
                                    <h1 style={{ textAlign: 'center' }}>{t('ReceiptConfirmationReport.Receipt_Confirmation_Report')}</h1>
                                </Col>
                                <Col className="gutter-row button-alignment" span={8}>
                                    <div className='NavBar'>
                                        <NavLink className="nav-link" exact to='/Inbound/InboundTracking'>
                                            <Button ><RollbackOutlined />{t('ReceiptConfirmationReport.Back_To_List')} </Button>
                                        </NavLink>
                                        <Button onClick={this.print}>{t('ReceiptConfirmationReport.Print')} <PrinterFilled /></Button>
                                    </div>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Card>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <p><b>{t('ReceiptConfirmationReport.Receipt_ID')}</b>: {this.state.StoreRefNo}</p>
                                                <p><b>{t('ReceiptConfirmationReport.Document_Date')}</b> : {this.state.ShipmentReceivedOn}</p>
                                            </Col>
                                            <Col span={12}>
                                                <p><b>{t('ReceiptConfirmationReport.Company_Name')} </b> : {this.state.TenantName}</p>
                                                <p><b>{t('ReceiptConfirmationReport.Address')}      </b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {this.state.Address1}</p>
                                                <p><b>{t('ReceiptConfirmationReport.Shipment_Type')}</b> : {this.state.ShipmentType}</p>
                                                <p><b>{t('ReceiptConfirmationReport.Truck_No_TrallerID')}</b>&nbsp;&nbsp;:{this.state.VehicleRegistrationNo} </p>
                                            </Col>
                                        </Row>
                                    </Card>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row button-alignment" span={14}>
                                </Col>
                                <Col className="gutter-row button-alignment" span={10}>
                                    <Button onClick={() => this.export()}>{t('ReceiptConfirmationReport.Export_Excel')} <FileExcelOutlined /></Button>
                                    <Button className='' onClick={() => this.pdf()}>{t('ReceiptConfirmationReport.Export_Pdf')} <FileExcelOutlined /></Button> {/* RedButton */}
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24} className='Table_Scroll'>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.columns}
                                        className="SOHeader_Table"
                                        dataSource={ReceivingConfirmationReport}
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: ReceivingConfirmationReport !== undefined ? ReceivingConfirmationReport.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
                <div id="packingslip" className="packingslipnonne" style={{ width: "100%" }}>
                    <div className="logo1" >
                        <h5 style={{ width: "77%", textAlign: "center" }}>Receipt Confirmation Report</h5>
                        <br/>
                        <br/>
                    </div>
                    <div >
                        <div style={{ float: "left", marginLeft: '2px', fontSize: '13px' }}>
                            <b >{t('ReceiptConfirmationReport.Receipt_ID')} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :&nbsp; </b> <b style={{ fontWeight: "normal" }}>{this.state.Table.StoreRefNo}</b>
                            <br />
                            <b>{t('ReceiptConfirmationReport.Document_Date')} &nbsp;:&nbsp; </b><b style={{ fontWeight: "normal" }}> {this.state.Table.ShipmentReceivedOn}</b>
                        </div>
                        <div style={{ float: "right", fontSize: '13px', width: '350px',marginRight:'-125px',marginTop:'-31px' }}>
                            <b>{t('ReceiptConfirmationReport.Company_Name')} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;</b><b style={{ fontWeight: "normal" }}>{this.state.Table.TenantName}</b>
                            <br /> 
                            <b>{t('ReceiptConfirmationReport.Address')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;</b><b style={{ fontWeight: "normal" }}>{this.state.Table.Address1}</b>
                            <br />
                            <b>{t('ReceiptConfirmationReport.Shipment_Type')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :&nbsp; </b><b style={{ fontWeight: "normal" }}>{this.state.Table.ShipmentType}</b>
                            <br />
                            <b>{t('ReceiptConfirmationReport.Truck_No_TrallerID')} : &nbsp;</b><b style={{ fontWeight: "normal" }}>{this.state.Table.VehicleRegistrationNo} <br /><br /></b>
                        </div>
                    </div>
                    <br/>
                    <br/>
                    <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse" }}>
                        <tr style={{ height: "15px" }}>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Line')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}><div>{this.props.t('ReceiptConfirmationReport.SKU')}<div style={{color:"blue"}}>{this.props.t('ReceiptConfirmationReport.Description')}</div></div></b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.UoM')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " ,padding:"5px" }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>`{this.props.t('ReceiptConfirmationReport.Expected_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px" }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Received_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Good_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Damaged_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Excess_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Short_Qty')}</b>
                            </td>
                            <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ",padding:"5px"  }}>
                                <b style={{fontWeight:600,fontSize:'13px'}}>{this.props.t('ReceiptConfirmationReport.Volume_CBM')}</b>
                            </td>
                        </tr>
                        <>
                            {this.state.Table1.map((res: any) => (
                                <>
                                    <tr style={{ height: "15px",lineHeight:'normal' }}>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px' }}>
                                        {res.LineNumber}
                                        </td>
                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                        <div className="barcode_size" style={{overflowWrap:'normal',width:'100%'}}>
                                        <p className={res.MCode.length > 40 ? 'BreakTheWord' : ''}>{res.MCode === null ? "" : res.MCode}</p>
                                        <p style={{color:"blue"}}>({res.MDescription})</p>
                                         </div>
                                        </td>
                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.InvUoM}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.InvoiceQuantity}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.ReceivedQty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.GoodQty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.DamagedQty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.ExcessQty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.ExcessOrShortQty}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ",fontSize:'13px'  }}>
                                            {res.MVolume}
                                        </td>
                                    </tr>
                                </>
                            ))}
                        </>
                    </table>
                </div>
            </div>
        )
    }
}
export default withTranslation()(ReceiptConfirmationReport)
