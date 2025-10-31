import { Row, Col, Layout, Button, Table, Card } from 'antd';
import {
    SearchOutlined, PrinterFilled
} from '@ant-design/icons';
import React from 'react';
import { observer } from 'mobx-react';
import { Service } from '../../../common/axiosSetup';
//import { InboundAutoCompleteService } from '../../../common/Services/InboundAutoComplete/InboundAutoCompleteService.service';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import RollbackOutlined from '@ant-design/icons/lib/icons/RollbackOutlined';
import { NavLink } from 'react-router-dom';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { IKeyValueData } from '../OutboundCreation/OutboundCreationUtils';
import { DeliveryPickNoteStoreCreation } from '../DeliveryPickNote/DeliveryPickNoteStore.store';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
const { Content } = Layout;
//const { Option } = Select


interface IDeliveryPickNoteData {
    dropdownData: any,
    visible: boolean,
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
    POQtyArray: any,
    PrinterID: any,
    SONumber: string,
    IndentNo:string,
    OutboundNumber: string,
    EquipmentName: string,
    CustomerName: string,
    DeliveryDate: string,
    InvoiceNo: string,
    MCode: string,
    Phone1: string,
    Address1: string,
    Address2: string,
    Fax: string,
    PCP: string,
    Table: any
    Table1: any,
    date: string,
    TotalQuantity:number,
    VehicleNo:string
}

@observer
class DeliveryPickNoteData extends React.Component<any, IDeliveryPickNoteData> {
    columns: any = [];
    data: any = [];
    Service: Service;
    DeliveryandPickNoteDataEntityObject: any = [];
    DeliveryNoteCustomerDetailsEntityObject: any = [];
    DeliveryPickNoteHeaderEntityObject: any = [];
    SearchPartNoEntityObject: any = [];
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            visible: false,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
            POQtyArray: [],
            PrinterID: 0,
            OutboundNumber: '',
            CustomerName: '',
            EquipmentName: '',
            DeliveryDate: '',
            IndentNo:'',
            SONumber: '',
            InvoiceNo: '',
            MCode: '',
            Phone1: '',
            Address1: '',
            Address2: '',
            Fax: '',
            PCP: '',
            Table: [],
            Table1: [],
            date: new Date().toLocaleString("en-AU"),
            TotalQuantity:0,
            VehicleNo:''
        }
        this.columns = [
            { title: `${this.props.t('DeliveryPickNoteData.Line')}`, dataIndex: 'LineNumber' },
            {
                title: <div>{this.props.t('DeliveryPickNote.SKU')}<div className="SKUDesc">{this.props.t('DeliveryPickNote.Description')}</div></div>,
                 dataIndex: '',
                 width:280, 
                 fixed: 'left', 
                 render: (text: any, record: any, index: any) => {
                    return (
                      <div className="barcode_size" style={{overflowWrap:'normal',width:'100%'}}>
                        <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                        <p className="SKUDesc">({record.MDescription})</p>
                      </div>
                    );
                  },
            // {
            //     title: `${this.props.t('DeliveryPickNoteData.SKU')}`, dataIndex: '',
            //     render: (text: any, record: any, index: any) => {
            //         return (
            //             <span>  {`${record.MCode} / ${record.MDescription} `}</span>
            //         )
            //     }
            },
            { title: `${this.props.t('DeliveryPickNoteData.UoM')}`, dataIndex: 'SUoM' },
            { title: `${this.props.t('DeliveryPickNoteData.Cond')}`, dataIndex: 'SLOC' },
            { title: `${this.props.t('DeliveryPickNoteData.Batch')}`, dataIndex: 'BatchNo' },
            { title: `${this.props.t('DeliveryPickNoteData.Serial')}`, dataIndex: 'serialno' },
            { title: `${this.props.t('DeliveryPickNoteData.Mfg_Date')}`, dataIndex: 'MfgDate' },
            { title: `${this.props.t('DeliveryPickNoteData.Exp_Date')}`, dataIndex: 'ExpDate' },
            { title: `${this.props.t('DeliveryPickNoteData.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
            { title: `${this.props.t('DeliveryPickNoteData.MRP')}`, dataIndex: 'MRP' , align: 'right'},
            { title: `${this.props.t('DeliveryPickNoteData.Total_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
            { title: `${this.props.t('DeliveryPickNoteData.Total_Vol_m')}`, dataIndex: 'mVolume' , align: 'right'},
        ];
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

    SelectPrinter(e: any) {
        // 
        var val = Number(e);
        this.setState({ PrinterID: val })
    }
    print = async () => {
         
        let data: any = {
            "OutboundID": this.props.match.params.ObdId,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        // var GetData: any = await DeliveryPickNoteStoreCreation.GetDeliveryandPickNoteHeaderDetailsStore(data)
         
        // if (GetData.length) {
        //     this.setState({ ...GetData[GetData.length - 1] });
        //     let data1: any = {
        //         "OutboundID": this.props.match.params.ObdId,
        //         "MCode": "",
        //         "LoginAccountId": this.UserInfo.AccountID,
        //         "LoginUserId": this.UserInfo.UserID,
        //         "LoginTanentId": this.UserInfo.TenantID
        //     }
        //     var res: any = await DeliveryPickNoteDataStoreCreation.getDeliveryandPickNotePrintDataStore(data1);
        //     if (!res.length) {
        //     }
        //     else {
                 
        //         var TotalQty = res.map((item: any) => item.SOQuantity).reduce((acc: any, bill: any) => bill + acc);
        //         this.setState({
        //             TotalQuantity: TotalQty
        //         })
        //     }
        //     var table: any = res;
        //     this.setState({ Table1: table })
        //     var htmlToPrint = '' +
        //         '<style type="text/css">' +
        //         '</style>';

        //     var divContents = document.getElementById("packingslip")?.innerHTML;
             
        //     var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
        //     var URL = "/Outbound/OutboundDetails/" + this.props.ObId;
        //     var a: any = window.open(URL, "_blank", strWindowFeatures);
        //     a.document.write('<html>');
        //     a.document.write('<body > <h1>');
        //     a.document.write(divContents);
        //     a.document.write(htmlToPrint);
        //     a.document.write('</body></html>');
        //     // a.document.close();
        //     a.print();
        //     a.onmousemove = function () {
        //         a.close();
        //     }
        // }
        // else {
        //     LoginStoreCreation.ErrorURL(true)
        // }
         

    };
    SearchPartNoAutoComplete = async (prefix: string) => {
        if(prefix === '') {
            this.setState({ MCode: '', dropdownData: [] });
        }
        this.SearchPartNoEntityObject = {
            "OutboundID": this.props.match.params.ObdId,
            "MCode": ""
        }
        // const res: any = await this.DeliveryPickNoteDataServiceobj.getSearchPartNoService(this.SearchPartNoEntityObject);
        // var getData = JSON.parse(res.data.entityObject.result);
        // var tempData = [];
        // if (res.status === 200) {
        //     for (var i = 0; i < getData.length; i++) {
        //         tempData.push({ value: getData[i].MCode })
        //     }
        // }
        // this.setState({ dropdownData: tempData });
    }
    onSelectSearchPartNo = (data: IKeyValueData[]) => {
        this.setState({ MCode: data[0].value, dropdownData: [], sticky_show: false })
    }
    async componentDidMount() {
        document.title = "FalconWMS - DeliveryPickNoteData";
        // this.DeliveryNoteCustomerDetailsEntityObject = {
        //     "OutboundID": this.props.match.params.ObdId,
        //     "WarehouseIDs":this.UserInfo.Warehouses,
        //     "MCode":""
        // }
        // var GetData: any = await DeliveryPickNoteDataStoreCreation.GetDeliveryNoteCustomerDetailsStore(this.DeliveryNoteCustomerDetailsEntityObject)
        //  
        // this.setState({ ...GetData[GetData.length - 1] });

        this.DeliveryPickNoteHeaderEntityObject = {
            "OutboundID": this.props.match.params.ObdId,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        var GetData: any = await DeliveryPickNoteStoreCreation.GetDeliveryandPickNoteHeaderDetailsStore(this.DeliveryPickNoteHeaderEntityObject)
         
        if (GetData.length) {
            this.setState({ ...GetData[GetData.length - 1] });
            this.DeliveryandPickNoteDataEntityObject = {
                "OutboundID": this.props.match.params.ObdId,
                "WarehouseIDs":"",
                "MCode": "",
                "LoginAccountId": this.UserInfo.AccountID,
                "LoginUserId": this.UserInfo.UserID,
                "LoginTanentId": this.UserInfo.TenantID
            }
            // DeliveryPickNoteDataStoreCreation.getDeliveryandPickNoteDataStore(this.DeliveryandPickNoteDataEntityObject)
        }
        else {
            LoginStoreCreation.ErrorURL(true)
        }


    }
    GetSearch = async() => {
        this.DeliveryandPickNoteDataEntityObject = {
            "OutboundID": this.props.match.params.ObdId,
            "WarehouseIDs":"",
            "MCode": this.state.MCode,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        // DeliveryPickNoteDataStoreCreation.getDeliveryandPickNoteDataStore(this.DeliveryandPickNoteDataEntityObject)
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value })
    }

    render() {
        // const { DeliveryPickData } = DeliveryPickNoteDataStoreCreation
        const { t } = this.props;
         
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <Card>
                            <Row gutter={16}>
                                <Col span={6}>
                                </Col>
                                <Col span={12}>
                                    <h1 style={{ textAlign: 'center' }}>{t('DeliveryPickNoteData.DELIVERY_NOTE')}</h1>
                                </Col>
                                <Col className="gutter-row button-alignment" span={6}>
                                    <NavLink className="nav-link" exact to='/Outbound/OutboundTracking'>
                                        <Button ><RollbackOutlined />{t('DeliveryPickNoteData.Back_To_List')} </Button>
                                    </NavLink>
                                    <Button onClick={this.print}>{t('DeliveryPickNoteData.Print')} <PrinterFilled /></Button>
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col span={24}>
                                    <Card>
                                        <Row gutter={16}>
                                            <Col span={8}>
                                                <p><b>{t('DeliveryPickNoteData.Ship_TO')}</b>:&nbsp;
                                                    {this.state.CustomerName}-
                                                    {this.state.Address1} {this.state.Address2}
                                                    {this.state.Phone1}
                                                    {this.state.Fax}
                                                    {this.state.PCP}
                                                    {/* Address1:/Address2:address2 
                                                Fax:Fax
                                                ContactPerson:PCP */}
                                                </p>
                                            </Col>
                                            <Col span={8}> </Col>
                                            <Col span={8}>
                                                <Row gutter={16}>
                                                    <Col span={12}>
                                                        <p><b>{t('DeliveryPickNoteData.ShipmentID')}</b></p>
                                                        <p><b>{t('DeliveryPickNoteData.SO')}</b></p>
                                                        <p><b>{t('DeliveryPickNoteData.Customer_IndentNo')}</b></p>
                                                        <p><b>{t('DeliveryPickNoteData.Vehicle_No')}</b></p>
                                                        <p><b>{t('DeliveryPickNoteData.Delivery_Date')}</b></p>
                                                    </Col>
                                                    <Col span={12}>
                                                        <p>:{this.state.OutboundNumber}</p>
                                                        <p>:{this.state.SONumber}</p>
                                                        <p>:{this.state.IndentNo}</p>
                                                        <p>:{this.state.VehicleNo}</p>
                                                        <p>: {this.state.DeliveryDate === null || this.state.DeliveryDate === undefined || this.state.DeliveryDate === "" ? "" : this.state.DeliveryDate.slice(0, 10)}</p>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        </Row>
                                    </Card> 
                                </Col>
                            </Row>
                            <Row gutter={16}>
                                <Col className="gutter-row" span={15}>
                               {/* <b> {t('DeliveryPickNoteData.Line_Count')}</b>[{DeliveryPickData ? DeliveryPickData.length : ""}] */}
                                </Col>
                                <Col className="gutter-row" span={6}>
                                    <div className="divFlex">
                                        <Autocomplete
                                            options={this.state.dropdownData}
                                            defaultValue={this.state.MCode}
                                            onValueSelect={this.onSelectSearchPartNo}
                                            AutocompleteOnChange={this.SearchPartNoAutoComplete}
                                            aPICallRequired={true}
                                            PrefixMinLenght={0}
                                            key={this.state.MCode}
                                            label={t('DeliveryPickNoteData.Search_SKU')} 
                                        />
                                        <SearchOutlined className="Icon_Align" />
                                        <span className="required-label"></span>
                                    </div>
                                </Col>
                                <Col className="gutter-row button-alignment" span={3}>
                                    <Button onClick={() => this.GetSearch()}>{t('DeliveryPickNoteData.Search')} <SearchOutlined /></Button>
                                </Col>
                            </Row>
                        </Card>
                    </div>
                </Content>
                <div id="packingslip" className="packingslipnonne">
                    <div>
                        <h6 style={{ textAlign: "center", borderBottom: "2px solid black" }}>{t('DeliveryPickNoteData.DELIVERY_NOTE')}</h6>
                    </div>
                    <div>
                        <div style={{ float: "left", marginLeft: '2px', fontSize: '12px' }}>
                            <b >{t('DeliveryPickNoteData.Ship_TO')}&nbsp;&nbsp; :&nbsp;&nbsp; </b> <b style={{ fontWeight: "normal" }}>{this.state.CustomerName}-
                                <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{this.state.Address1} {this.state.Address2}
                                <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{this.state.Phone1}
                                <br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {this.state.Fax}
                                <br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {this.state.PCP}</b>
                        </div>
                        <div style={{ float: "right", marginRight: "50px", fontSize: '12px' }}>
                            <table>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNoteData.ShipmentID')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}>{this.state.OutboundNumber}</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNoteData.SO')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.SONumber} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNoteData.Invoice')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.InvoiceNo} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNoteData.Vehicle_No')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.VehicleNo} </b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        {t('DeliveryPickNoteData.Driver_Name')}
                                    </td>
                                    <td>
                                        : <b style={{ fontWeight: "normal" }}> {this.state.DeliveryDate} </b>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse", maxWidth: '1440px', minWidth: '1000px' }}>


                        <tr style={{ height: "15px", fontSize: '12px' }}>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Line')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.SKU')} </b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.UoM')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Cond')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Batch')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Serial')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Mfg_Date')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Exp_Date')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Proj_Ref_No')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.MRP')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Total_Qty')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Recv_Good_Qty')}</b>
                            </th>
                            <th style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                <b>{t('DeliveryPickNoteData.Recv_Damaged_Qty')}</b>
                            </th>
                        </tr>
                        <br /><br />

                        <>
                            {this.state.Table1.map((res: any) => (
                                <>
                                    <tr style={{ height: "20px", fontSize: '12px' }}>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                            {res.LineNumber}
                                        </td>
                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 " }}>
                                            {res.MDescription}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.SUOM}
                                        </td>
                                        <td style={{ textAlign: "left", border: "1px solid #d3d3d3 " }}>
                                            {res.SLOC}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.BatchNo}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.serialno}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.MfgDate}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.ExpDate}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            {res.ProjectRefNo}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                            {res.MRP}
                                        </td>
                                        <td style={{ textAlign: "right", border: "1px solid #d3d3d3 " }}>
                                            {res.SOQuantity}
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            <input style={{ border: "1px solid black ", width: "80px", height: "15px" }}></input>
                                        </td>
                                        <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                                            <input style={{ border: "1px solid black ", width: "80px", height: "15px" }}></input>
                                        </td>
                                    </tr>
                                </>
                            ))}

                        </>
                        <br/>
                        <br/>
                        <tr>
                        <td colSpan={10} style={{ border: 'solid #d3d3d3 ', borderWidth: "1px 1px 1px 1px", height: '17px' }}> </td>
                            <td  style={{ border: 'solid #d3d3d3 ', textAlign:"right", borderWidth: "1px 1px 1px 1px", height: '17px' }}><b>{this.state.TotalQuantity}</b> </td>
                            <td colSpan={2} style={{ border: 'solid #d3d3d3 ', borderWidth: "1px 1px 1px 1px", height: '17px' }}> </td>
                        </tr>
                        <tr>
                            <td colSpan={13} style={{ border: 'none', fontSize: '12px', fontWeight: "bold" }}>Remarks </td>
                        </tr>
                        <tr>
                            <td colSpan={13} style={{ border: 'solid #d3d3d3 ', borderWidth: "1px 1px 1px 1px", height: '30px' }}> </td>
                        </tr>
                    </table>
                    
                    <div>
                        <div style={{ float: "left", marginLeft: '2px', fontSize: '12px' }}>
                            <b >{t('DeliveryPickNoteData.Dispatched_By')} </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Name')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.MobileNo')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Sign')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :</b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Date')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :</b>
                        </div>
                        <div style={{ float: "left", marginLeft: "420px", fontSize: '12px' }}>
                            <b>{t('DeliveryPickNoteData.Received_By')} </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Name')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.MobileNo')}&nbsp;&nbsp;&nbsp;&nbsp; : </b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Sign')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :</b>
                            <br />
                            <b style={{ fontWeight: "normal" }}>{t('DeliveryPickNoteData.Date')}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; :</b>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
export default withTranslation()(DeliveryPickNoteData)
