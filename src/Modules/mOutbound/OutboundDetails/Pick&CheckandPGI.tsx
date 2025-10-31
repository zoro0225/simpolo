import React, { MouseEventHandler } from 'react';
import { Layout, Row, Col, Button, Modal, Table } from 'antd';
import { SearchOutlined, PlusOutlined, CloseOutlined, CalendarOutlined, FieldTimeOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import moment from 'moment';
import { NavLink } from 'react-router-dom';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

// function onChange(pagination: any, filters: any, sorter: any, extra: any) {
//     //console.log('params', pagination, filters, sorter, extra);
// }
export interface IKeyValueData {
    key: number,
    value: string
}
export type PickandChcekEntityObject = {
    AccountID: number,
    OutboundID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}

export type pickedandCheckedByEntityObject = {
    WarehouseID: number,
    TenantId: number,
    prefix: string,
    AccountID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,

}
export type PickStorEntityObject = {
    OutboundID: number,
    LoginUserId: number,
    LoginAccountId: number,
    LoginTanentId: number,
}
export interface IInitiateOutboundDelivery {
    dropdownData: IKeyValueData[],
    DocumentTypeID: number,
    DocumentType: string,
    TenantID: number,
    TenantName: string,
    WarehouseID: number,
    WHCode: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    C_UserID: number,
    C_FirstName: string,
    P_UserID: number,
    P_FirstName: string,
    RemByStoreIncharge: string,
    OBDReceivedOn: string,
    OBDReceivedOnTime: string,
    PGIDoneOn: string,
    SentForPGIOnTime: string,
    DeliveryStatusID: number,
    Checked: string,
    Picked: string,
    visible: boolean,
    bitecode: string,
    file: any,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    FileName: string,
    filename: string,
    filepath: string,
    ResourceName: string,
    ResourcePath: string,
    SOTYPEID: any
    InvoiceNo_SAP: number

}

@observer
class PickCheckandPGI extends React.Component<any, IInitiateOutboundDelivery>{
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundDetailsServiceobj: OutboundDetailsService;
    columns: any = [];
    data: any = [];
    UpdateSendtoPIGEntityObject: any = [];
    OutboundData: any;
    PendingGoodsOUTList_Columns: any = [];
    InitiateOutboundDeliveryEntityObject: any = [];
    UserInfo: UserInfoEntity;
    handleOkDock: () => void;
    handleCancel: MouseEventHandler<HTMLElement> | undefined;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        const { OutboundData } = OutboundDetailsStoreCreation;
        this.OutboundData = OutboundData;
        this.handleChange = this.handleChange.bind(this);
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            dropdownData: [],
            DocumentTypeID: 0,
            DocumentType: '',
            TenantID: 0,
            TenantName: '',
            WarehouseID: 0,
            WHCode: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            C_UserID: 0,
            C_FirstName: "",
            P_UserID: 0,
            P_FirstName: "",
            RemByStoreIncharge: '',
            OBDReceivedOn: new Date().toISOString().split('T')[0],
            OBDReceivedOnTime: new Date().toLocaleTimeString('en-GB').slice(0, -3),
            PGIDoneOn: new Date().toISOString().split('T')[0],
            SentForPGIOnTime: new Date().toLocaleTimeString('en-GB').slice(0, -3),
            DeliveryStatusID: 0,
            Checked: "",
            Picked: "",
            visible: false,
            bitecode: '',
            file: [],
            base64URL: "",
            baseURL: "",
            StatebaseURL: "",
            FileName: '',
            filename: '',
            filepath: "",
            ResourceName: "",
            ResourcePath: "",
            SOTYPEID: [],
            InvoiceNo_SAP: 0
        }
        this.PendingGoodsOUTList_Columns = [
            { title: `${this.props.t('OutboundDetails.SO_Line')}`, dataIndex: 'LineNumber', align: 'right' },
            { title: `${this.props.t('OutboundDetails.SKU')}`, dataIndex: 'MCode', width: 100 },
            { title: `${this.props.t('OutboundDetails.SO_No')}`, dataIndex: 'SONumber' },
            { title: `${this.props.t('OutboundDetails.SO_Qty')}`, dataIndex: 'SOQuantity', align: 'right' },
            { title: `${this.props.t('OutboundDetails.Picked_Qty')}`, dataIndex: 'PickedQty', align: 'right' }
        ];
        this.handleOkDock = () => {
            this.setState({
                visible: false,
                sticky_show: false,
            });
        };
        this.handleCancel = () => {
            this.setState({
                visible: false,
            });
        };
    }
    PickStoreAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", dropdownData: [], sticky_show: false })
        }
        let PickStorEntityObject: any = {
            "userid": this.UserInfo.UserID,
            "prifix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(PickStorEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectPickStore = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, dropdownData: [], sticky_show: false })
    }
    // PickedandCheckedByAutoComplete = async (prefix: string) => {

    //     if (prefix === "") {
    //         this.setState({ dropdownData: [], sticky_show: false })
    //     }
    //     let pickedandCheckedByEntityObject: pickedandCheckedByEntityObject = {
    //         WarehouseID: this.OutboundData[0].ReferedStores,
    //         TenantId: this.OutboundData[0].TenantID,
    //         prefix: prefix,
    //         AccountID: this.OutboundData[0].AccountID,
    //         LoginAccountId: this.UserInfo.AccountID,
    //         LoginUserId: this.UserInfo.UserID,
    //         LoginTanentId: this.UserInfo.TenantID

    //     }
    //     const res: any = await this.OutboundDetailsServiceobj.LoadPickedandCheckedBy(pickedandCheckedByEntityObject);

    //     var getData = JSON.parse(res.data.entityObject.result);
    //     var tempData = [];
    //     if (res.status === 200) {
    //         for (var i = 0; i < getData.length; i++) {
    //             tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
    //         }
    //         if (getData.length === 0) {
    //             this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.NO_Data')}`);
    //             return false;
    //         }
    //     }
    //     this.setState({ dropdownData: tempData });
    // }
    // onSelectPickedBy = (data: IKeyValueData[]) => {
    //     this.setState({ P_UserID: data[0].key, P_FirstName: data[0].value, dropdownData: [], sticky_show: false })
    // }
    // onSelectCheckedBy = (data: IKeyValueData[]) => {
    //     this.setState({ C_UserID: data[0].key, C_FirstName: data[0].value, dropdownData: [], sticky_show: false })
    // }
    UpdateDetails = async () => {

        if (this.state.WarehouseID === null || this.state.WarehouseID === undefined || this.state.WarehouseID === 0) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickCheckandPGI_StickyMsg.Please_Select_Pick_Store')}`);
            return false;
        }

        // if (this.state.Picked === null || this.state.Picked === undefined || this.state.Picked === "") {
        //     this.stickyText(true, "error", "Error", `${this.props.t('PickCheckandPGI_StickyMsg.Please_Enter_PickedBy')}`);
        //     return false;
        // }
        if (this.state.OBDReceivedOnTime === null || this.state.OBDReceivedOnTime === undefined || this.state.OBDReceivedOnTime === "") {
            this.stickyText(true, 'warning', 'Warning',"Please enter PGI done time");
            return false;
        }
        if (this.state.PGIDoneOn === null || this.state.PGIDoneOn === undefined || this.state.PGIDoneOn === "") {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickCheckandPGI_StickyMsg.Please_Enter_PGI_Done_Date')}`);
            return false;
        }

        this.UpdateSendtoPIGEntityObject = {
            "OutboundID": this.props.ObId,
            "WarehouseID":this.state.WarehouseID,
            "UserID":this.UserInfo.UserID,
            "m_PGIDoneBy":this.UserInfo.UserID,
            "AccountID":this.UserInfo.AccountID,
            "m_SentForPGI_DT":this.state.PGIDoneOn,
            "m_RemByStoreIncharge":this.state.RemByStoreIncharge,
            "m_OBDReceivedDT":this.state.OBDReceivedOn,
            "m_PGIDone_DT":this.state.OBDReceivedOnTime
        }
        const res: any = await this.OutboundDetailsServiceobj.UpdateSendtoPIGService(this.UpdateSendtoPIGEntityObject);
        var getData = res.data.result;
        var ID = Number(res.data.result)
        if (ID === 0) {
            setTimeout(() => {
                this.stickyText(true, 'warning', 'Warning', `${this.props.t('PickCheckandPGI_StickyMsg.Please_pick_the_Items')}`);
                this.componentDidMount();
            }, 3000)
            return false;
        }
        // else if (ID === -8) {
        //     setTimeout(() => {
        //         this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.Goods_Out_is_not_yet_performed')}`);
        //         this.componentDidMount();
        //     }, 3000)
        //     return false;
        // }
        else if (ID === 1) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('PickCheckandPGI_StickyMsg.PGI_Successfully_Updated')}`);
            setTimeout(() => {
                // Picking Successfully Updated
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -1) {
            this.stickyText(true, 'error', 'Error', 'Goods out is not yet performed');
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -2) {
            this.stickyText(true, 'error', 'Error', 'Please pick the items to process PGI');
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -3) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.There_is_an_issue_in_while_processing_stock_out')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -4) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.Unexpected_error_while_processing_stock_out')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -5) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.There_is_no_pending_quantity_for_stock_out')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -6) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.Add_at_least_one_Work_Order')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -7) {
            this.stickyText(true, 'error', 'Error', "Add atleast 1 work order.");
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -8) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.Pick_N_Check_is_already_done_for_the_selected_store')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -9) {
            this.stickyText(true, 'error', 'Error', "Error while updating.");
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === 3) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('PickCheckandPGI_StickyMsg.Successfully_Updated')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === 4) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('PickCheckandPGI_StickyMsg.Successfully_Updated')}`);
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -10) {
            this.stickyText(true, 'error', 'error', 'PGI already updated');
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (ID === -11) {
            this.stickyText(true, 'error', 'error', 'Error while updated');
            setTimeout(() => {
                this.componentDidMount();
            }, 3000)
            return false;
        }
        else if (getData === "(Error:No data found, True)") {
            this.stickyText(true, 'error', 'Error', "No data found");
        }
        else if (getData === "(Error:Connectiion Error, True)") {
            this.stickyText(true, 'error', 'Error', "Error while updating.");
        }
        else if(getData.includes("Error")){
            this.stickyText(true, 'error', 'Error', getData);
        }
        else {
            this.stickyText(true, 'success', 'Succcss', getData);
        }
        setTimeout(() => {
            this.componentDidMount();
            window.location.reload();
        }, 3000)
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
    showModal = async () => {
        this.setState({ visible: true })
        let PickStorEntityObject: any = {
            OutboundID: this.props.ObId
        }
        OutboundDetailsStoreCreation.GetPendingGoodsOutList(PickStorEntityObject)
    }
    getBase64 = (file: any) => {

        return new Promise(resolve => {
            //let fileInfo;
            // Make new FileReader
            let reader = new FileReader();


            // Convert the file to base64 text
            reader.readAsDataURL(file);

            // on reader load somthing...
            reader.onload = () => {
                // Make a fileInfo Object
                // //console.log("Called", reader);
                // //console.log(reader.result);
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                ////console.log(img_bin[1])
                this.setState({ bitecode: img_bin[1], sticky_show: false })

                ////console.log(this.state.bitecode)


                ////console.log(this.state.baseURL);
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var datetime = date + '_' + time1
                ////console.log(time)
                var docName = file.name.split(".")
                ////console.log(docName[1])
                var name = this.state.OBDReceivedOn + "PGI" + datetime + "." + docName[docName.length - 1]
                // docName[1];
                ////console.log(name)
                this.setState({ FileName: name, sticky_show: false })
                ////console.log(this.state.FileName)
                return this.state.FileName
            };
            ////console.log(fileInfo);
            return this.state.bitecode;
        });

    };
    handleFileInputChange = (e: any) => {

        const myArray = e.target.files[0].name.split(".");
        var ErrorMessage = myArray[myArray.length - 1];
        if (ErrorMessage !== "pdf" && ErrorMessage !== "docx" && ErrorMessage !== "doc") {
            this.setState({ bitecode: "", FileName: "", })
            this.stickyText(true, 'error', 'Error', `${this.props.t('PickCheckandPGI_StickyMsg.Please_Upload_Valid_Format_File')}`);
            return false;
        }
        ////console.log(e.target.files[0].name);
        this.setState({ filepath: e.target.files[0].name })
        this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
        let { file } = this.state;
        ////console.log(file.name)
        file = e.target.files[0];


        this.getBase64(file)
            .then(result => {
                file["base64"] = result;
                ////console.log("File Is", file["base64"]);

            })
            .catch(err => {
                //console.log(err);
            });

        this.setState({
            file: e.target.files[0]

        });
    };
    async componentDidMount() {
        document.title = "FalconWMS - Outbound Details";
        this.InitiateOutboundDeliveryEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "OutboundID": Number(this.props.ObId)
        }
        var Getdata = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        let tempTime: any = ''
        if (Getdata[0]?.PGIDoneOn) {
            const temp = Getdata[0]?.PGIDoneOn?.split(" ")
            const date: any = temp[1] + " " + temp[2]
            const [time, modifier] = date?.split(' ');
            let [hours, minutes] = time?.split(':');
            if (hours === '12') {
                hours = '00';
            }
            if (modifier === 'PM') {
                hours = parseInt(hours, 10) + 12;
            }
            tempTime = hours + ':' + minutes
            this.setState({ OBDReceivedOnTime: tempTime })
        }
        this.setState({ ...Getdata[0], OBDReceivedOn: Getdata[0].ReceivedforPGIOn });
    }
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    public render() {
        const { visible } = this.state
        const { GetPendingGoodsOutListData } = OutboundDetailsStoreCreation;
        const { t } = this.props;

        return (
            <div>
                <Content>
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
                        <Row>
                            <Col className="gutter-row" span={18}></Col>
                            <Col className="gutter-row button-alignment" span={6}>
                                <NavLink className="nav-link" exact to={`${`/Outbound/DeliveryPickNote`}/${this.props.ObId}`}>
                                    {t('OutboundDetails.Pick_Note')} {this.state.WHCode}
                                </NavLink>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <br />
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.WHCode}
                                        onValueSelect={this.onSelectPickStore}
                                        AutocompleteOnChange={this.PickStoreAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.WHCode}
                                        label={t('OutboundDetails.Warehouse')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <br />
                                <div className="divFlex">
                                    <input type="date"
                                        name="OBDReceivedOn"
                                        value={this.state.OBDReceivedOn !== 'Invalid date' || this.state.OBDReceivedOn !== null ? moment(this.state.OBDReceivedOn).format("YYYY-MM-DD") : ''}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.Delivery_Doc_Received_on')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <span onClick={() => this.showModal()} style={{ color: 'Blue', cursor: 'pointer', }}>{this.props.t('OutboundDetails.View_Pending_Goods_Out_List')}</span>
                                <div className="divFlex">
                                    <input type="time"
                                        name="OBDReceivedOnTime"
                                        value={this.state.OBDReceivedOnTime}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.PGI_Done_Time')}</label>
                                    <FieldTimeOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                            <br />
                                <div className="divFlex">
                                    <input type="text" required
                                        name="RemByStoreIncharge"
                                        autoComplete='off'
                                        value={this.state.RemByStoreIncharge}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.Remarks')}</label>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>

                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="PGIDoneOn"
                                        value={this.state.PGIDoneOn !== 'Invalid date' || this.state.PGIDoneOn !== null ? moment(this.state.PGIDoneOn).format("YYYY-MM-DD") : ''}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.PGI_Done_Date')}</label>
                                    <CalendarOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            {/* <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="time"
                                        name="SentForPGIOnTime"
                                        value={this.state.SentForPGIOnTime}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.PGI_Done_Time')}</label>
                                    <FieldTimeOutlined className="Icon_Align" /> */}
                            {/* <span className="required-label"></span> */}
                            {/* </div>
                            </Col> */}
                            <Col className="gutter-row" span={6}>
                                {/* className="file docpdfview" */}
                                <input type="file"
                                    name="file"
                                    defaultValue={this.state.FileName}
                                    onChange={this.handleFileInputChange}
                                    accept="application/pdf,.docx,.doc" />
                                {
                                    this.state.FileName === "" ?
                                        <span className="inbound_file_path">{this.state.ResourceName} </span>
                                        :
                                        <></>
                                }
                                <br />
                            </Col>
                        </Row>
                        <Row gutter={16}>
                                                <Col className="gutter-row button-alignment" span={24}>
                                                    {
                                                        <Button onClick={() => this.UpdateDetails()}>Update & Send to PGI<PlusOutlined /></Button>
                                                    }
                                                </Col>
                                            </Row>
                        <Modal
                            visible={visible}
                            title={t('OutboundDetails.Pending_GoodsOUT_List')}
                            onOk={this.handleOkDock}
                            onCancel={this.handleCancel}
                            footer={[
                                <Button key="back" onClick={this.handleCancel}>
                                    {t('OutboundDetails.Close')} <CloseOutlined />
                                </Button>
                            ]}
                        >
                            <Row gutter={16} key="1"  >
                                <Col span={24}>
                                    <Table
                                        rowKey="UniqueID"
                                        columns={this.PendingGoodsOUTList_Columns}
                                        dataSource={GetPendingGoodsOutListData}
                                        className="SOHeader_Table"
                                        pagination={{
                                            pageSizeOptions: pageSizeOptions,
                                            showSizeChanger: true,
                                            defaultPageSize: 25,
                                            hideOnSinglePage: GetPendingGoodsOutListData !== undefined ? GetPendingGoodsOutListData.length <= 25 ? true : false : true
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Modal>
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(PickCheckandPGI)