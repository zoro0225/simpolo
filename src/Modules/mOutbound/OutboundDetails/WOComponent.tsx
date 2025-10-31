import { Layout, Collapse, Table, Button, Row, Col, Card, Tooltip } from 'antd';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { observer } from 'mobx-react';
import React from 'react';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { withTranslation } from 'react-i18next';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import StickyText from '../../../common/StickyText/StickyText';
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';

const { Content } = Layout;

export interface IWOComponent {
    WOComponentData: any
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    DeleteConfirmationShow: boolean,
    DeleteMessage: string,
    DeleteMessageTitle: string,
    MCode: any
    Quantity: any
    CurrDate: any
    ProjectRefNo: any
    BatchNo: any
    ExpDate: any
    WoNbr: any
    WoLot: any
    RID: any
    MaterialMasterID: any
    SOHeaderID: any
    SODetailsID: any
    OutboundID: any
    PickID: any
    MfgDate: any
    WORevertdata:any
}
@observer
class WOComponent extends React.Component<any, IWOComponent>{
    OutboundDetailsServiceobj: OutboundDetailsService;
    UserInfo: UserInfoEntity;
    WHComponentColumns: any[];
    constructor(props: any) {
        super(props);
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            WOComponentData: [],
            WORevertdata:[],
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            DeleteConfirmationShow: false,
            DeleteMessage: "",
            DeleteMessageTitle: "",
            MCode: "",
            Quantity: 0,
            CurrDate: "",
            ProjectRefNo: "",
            BatchNo: "",
            ExpDate: "",
            WoNbr: 0,
            WoLot: "",
            RID: 0,
            MaterialMasterID: 0,
            SOHeaderID: 0,
            SODetailsID: 0,
            OutboundID: 0,
            PickID: 0,
            MfgDate: ""
        }
        this.WHComponentColumns = [
            {
                title: `${this.props.t('OutboundDetails.SKU')}`, dataIndex: 'MCode',
                render: (text: any) => <span className='Nowrap'>{text}</span>
            },
            { title: 'Batch_No', dataIndex: 'BatchNo' },
            { title: 'Proj_Ref_No', dataIndex: 'ProjectRefNo' },
            { title: 'Label Date', dataIndex: 'MfgDate', render: (text: any) => <span className='Nowrap'>{text?.split('T')[0]}</span> },
            { title: 'Exp Date', dataIndex: 'ExpDate', render: (text: any) => <span className='Nowrap'>{text?.split('T')[0]}</span> },
            { title: 'QAD Location', dataIndex: 'QADLocation' },
            { title: 'WoLot', dataIndex: 'WoLot', align: 'right' },
            { title: `${this.props.t('OutboundDetails.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
            { title: 'QAD Transaction', dataIndex: 'QADTransaction' },
            {
                title: `${this.props.t('OutboundDetails.Remarks')}`, dataIndex: 'Remarks',
                key: 'x',
                className: "ExclamationCircleFilled",
                render: (text: any, record: any, index: any) => <>{
                    text === "" || text === null || text === undefined ? "" :
                        <span className="ExclamationCircleFilled">
                            <Tooltip title={text}>
                                <ExclamationCircleFilled />
                            </Tooltip>
                        </span>
                }</>
            },
            {
                title: 'Action',
                dataIndex: 'StatusCode',
                render: (text: any, record: any) => (
                    <>
                        {text === "Waiting for response" ? <span style={{ fontWeight: 'bold', color: 'orange' }}>{ text}</span> : text === "Success" ? <span style={{ fontWeight: 'bold', color: 'green' }}>{text}</span> :
                            <Button onClick={() => this.ConfirmIntiate(record)} disabled={text === '' ? true : false}>
                                {text === "" || text === null || text === undefined ? "" : text}
                            </Button>
                        }
                    </>
                )
            }
        ];
    }
    ConfirmIntiate = (record: any) => {
        this.setState({
            DeleteConfirmationShow: true,
            DeleteMessage:'Are You Sure You Want To AdjustStock..!',
            MCode: record.MCode,
            Quantity: record.Quantity,
            CurrDate: record.CurrDate,
            ProjectRefNo: record.ProjectRefNo,
            BatchNo: record.BatchNo,
            ExpDate: record.ExpDate,
            WoNbr: record.WoNbr,
            WoLot: record.WoLot,
            RID: record.RID,
            MaterialMasterID: record.MaterialMasterID,
            SOHeaderID: record.SOHeaderID,
            SODetailsID: record.SODetailsID,
            OutboundID: record.OutboundID,
            PickID: record.PickID,
            MfgDate: record.MfgDate,
            sticky_show: false
        })
    }

    Intiate = async (deleteconfirmation: any) => {
        this.setState({ DeleteConfirmationShow: false })
        if (deleteconfirmation) {
            let InitiateEntityObject = {
                "mCode": this.state.MCode,
                "qty": this.state.Quantity,
                "currentDate": this.state.CurrDate,
                "projectRefNo": this.state.ProjectRefNo,
                "batchNo": this.state.BatchNo,
                "expDate": this.state.ExpDate,
                "fromLoc": "",//record,
                "toLoc": "",//record,
                "soNumber": this.state.WoNbr,
                "woLot": this.state.WoLot,
                "rid": this.state.RID,
                "totalQty": 0,//record,
                "toqadStatus": "",//record,
                "fromQADStatus": "",//record,
                "mmid": this.state.MaterialMasterID,
                "soHeaderID": this.state.SOHeaderID,
                "soDetailsID": this.state.SODetailsID,
                "outboundID": this.state.OutboundID,
                "userID": this.UserInfo.UserID,
                "pickID": this.state.PickID,
                "mfgDate": this.state.MfgDate
            }
            const res: any = await this.OutboundDetailsServiceobj.InitiateWOComponentService(InitiateEntityObject)
            const getData: any = JSON.parse(res.data.result)
            if (getData === 1) {
                this.stickyText(true, 'success', 'Succcss', "Partial PGI process..!");
                this.componentDidMount()
                }
            else if (getData === 3) {
                this.stickyText(true, 'succcss', 'Succcss', "PGI updated successfully..!");
                this.componentDidMount()
                return false
            }
            else if (getData === -1) {
                this.stickyText(true, 'error', 'Error', "Unexpected error from QAD..!An error occurred while sending the request.");
                this.componentDidMount()
                return false
            }
            else if (getData === -2) {
                this.stickyText(true, 'error', 'Error', "Unexpected error from QAD..!An error occurred while sending the request.");
                this.componentDidMount()
                return false
            }
            else if (getData === -3) {
                this.stickyText(true, 'error', 'Error', "Error while adjusting stock");
                this.componentDidMount()
                return false
            }
            else if (getData === -4) {
                this.stickyText(true, 'error', 'Error', "No response from WMS");
                this.componentDidMount()
                return false
            }
            else if (getData === -5) {
                this.stickyText(true, 'error', 'Error', "Stock not available");
                this.componentDidMount()
                return false
            }
        }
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
    getDataFromSticky(val: boolean) {
        this.setState({ sticky_show: val })
    }

    async componentDidMount() {

        document.title = "FalconWMS - Outbound Details";
        let WOComponentEntityObject = {
            "outboundID": Number(this.props.match.params.ObId)
        }
        var res: any = await this.OutboundDetailsServiceobj.WOComponentService(WOComponentEntityObject)
        var Getdata: any = JSON.parse(res.data.result).Table;
        var Revertdata: any = JSON.parse(res.data.result).Table1;
        if (Getdata.length) {
            this.setState({ WOComponentData: Getdata, WORevertdata: Revertdata });
        }
    }

    public render() {
        const { t } = this.props;
        return (
            <div>
                <Content>
                    <div className="site-layout-background layout_height" >
                        <>
                            {
                                this.state.DeleteConfirmationShow ?
                                    <DeleteConfirmationComponent
                                        display={this.state.DeleteConfirmationShow}
                                        DeleteMessageTitle={this.state.DeleteMessageTitle}
                                        DeleteMessage={this.state.DeleteMessage}
                                        sendData={this.Intiate}
                                    />
                                    :
                                    <></>
                            }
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
                            <Col span={24}>
                                <h4>Work Order No. : {this.state.WOComponentData[0]?.WoNbr}</h4>
                            </Col>
                        </Row>
                            {this.state.WOComponentData.length === 0 ? <></> :
                                <>
                                    <Row gutter={16}>
                                        <Col span={24}>
                                            <h3>Initiate :</h3>
                                        </Col>
                                    </Row>
                                    <Row gutter={16} key="1"  >
                                        <Col span={24}>
                                            <Table
                                                columns={this.WHComponentColumns}
                                                dataSource={this.state.WOComponentData}
                                                className='Table_Scroll'
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: this.state.WOComponentData !== undefined ? this.state.WOComponentData.length <= 25 ? true : false : true
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </>
                            }
                            {this.state.WORevertdata.length === 0 ? <></> :
                                <>
                                    <Row gutter={16}>  
                                        <Col span={24}>
                                            <h3>Revert :</h3>
                                        </Col>
                                    </Row>
                                    <Row gutter={16} key="1"  >
                                        <Col span={24}>
                                            <Table
                                                columns={this.WHComponentColumns}
                                                dataSource={this.state.WORevertdata}
                                                className='Table_Scroll'
                                                pagination={{
                                                    pageSizeOptions: pageSizeOptions,
                                                    showSizeChanger: true,
                                                    defaultPageSize: 25,
                                                    hideOnSinglePage: this.state.WORevertdata !== undefined ? this.state.WORevertdata.length <= 25 ? true : false : true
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
export default withTranslation()(WOComponent)