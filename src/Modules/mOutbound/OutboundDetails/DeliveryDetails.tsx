import React from 'react';
import { Layout, Row, Col, Button } from 'antd';
import { SearchOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;

export interface IKeyValueData {
    key: number,
    value: string
}
export interface IInitiateOutboundDelivery {
    RcvdFromDropdownData: IKeyValueData[],
    IModeDropdownData: IKeyValueData[],
    DeliveryByDropdownData: IKeyValueData[],
    ReceivedByDropdownData: IKeyValueData[]
    DocumentTypeID: number,
    DocumentType: string,
    TenantID: number,
    TenantName: string,
    WarehouseID: number,
    Receivedfrom: string,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    InstructionModeID: number,
    InstructionMode: string
    UserID: number,
    Requester: string,
    DocumentNumber: string
    DocumentReceivedDate: string,
    DeliveryDate: string,
    DeliveredBy: string,
    DriverName: string,
    RemByDeliveryIncharge: string,
    IsPODReceived: number,
    DeliveryStatusID: number,
    UpdatedBy: number,
    ReceivedBy: string,
    ReceivedBy1: string,
    ReferedStores: number,
    Time: string,
    CheckedBy: string,
    bitecode: string,
    file: any,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    FileName: string,
    filename: string,
    filepath: string,
    Storereferencefile: string,
    ResourcePath: string,
    Path: string,
    ResourceName: string,
    VehicleNo: string
}

@observer
class DeliveryDetails extends React.Component<any, IInitiateOutboundDelivery> {
    Service: Service;
    OutboundDetailsServiceobj: OutboundDetailsService;
    CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    OBDTypesEntityObject: any = [];
    SOEntityObject: any = [];
    CreateOutboundEntityObject: any = [];
    LoadInstructionModEntityObject: any = [];
    LoaddeliverdBYEntityObject: any = [];
    GetPickStoreEntityObject: any = [];
    DeliveryDetailsEntityobject: any = [];
    InitiateOutboundDeliveryEntityObject: any = [];
    updatedeliverdBYModEntityObject: any = [];
    OutboundData: any;
    UserInfo: UserInfoEntity;
    constructor(props: any) {
        super(props);
        this.Service = new Service();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
        const { OutboundData } = OutboundDetailsStoreCreation
        this.OutboundData = OutboundData;
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            DocumentTypeID: 0,
            DocumentType: '',
            TenantID: 0,
            TenantName: '',
            WarehouseID: 0,
            Receivedfrom: '',
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            InstructionModeID: 0,
            InstructionMode: "",
            UserID: 0,
            Requester: '',
            DocumentNumber: '',
            DocumentReceivedDate: "",
            DeliveryDate: "",
            DeliveredBy: "",
            DriverName: "",
            RemByDeliveryIncharge: "",
            IsPODReceived: 0,
            DeliveryStatusID: 0,
            UpdatedBy: 0,
            ReceivedBy: '',
            ReceivedBy1: "",
            ReferedStores: 0,
            Time: '',
            CheckedBy: '',
            RcvdFromDropdownData: [],
            IModeDropdownData: [],
            DeliveryByDropdownData: [],
            ReceivedByDropdownData: [],
            bitecode: '',
            file: [],
            base64URL: "",
            baseURL: "",
            StatebaseURL: "",
            FileName: '',
            filename: '',
            filepath: "",
            Storereferencefile: "",
            ResourcePath: "",
            Path: '',
            ResourceName: '',
            VehicleNo: ''
        }
    }
    ClearDropdownData = () => {
        this.setState({
            sticky_show: false,
            RcvdFromDropdownData: [],
            IModeDropdownData: [],
            DeliveryByDropdownData: [],
            ReceivedByDropdownData: []
        })
    }
    ReceivedfromAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, Receivedfrom: "" })
        }
        this.ClearDropdownData();
        this.GetPickStoreEntityObject = {
            "OutboundID": this.props.ObId,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.CommonAutoCompleteServicesObj.GetPickStoreService(this.GetPickStoreEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ RcvdFromDropdownData: tempData });
    }
    onSelectReceivedFrom = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, Receivedfrom: data[0].value, TenantID: 0, TenantName: "" })
        this.ClearDropdownData();
    }

    InstructionModeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ InstructionModeID: 0, InstructionMode: "" })
        }
        this.ClearDropdownData();
        this.LoadInstructionModEntityObject = {
            "prefix": prefix,
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const res: any = await this.OutboundDetailsServiceobj.LoadInstructionModservice(this.LoadInstructionModEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].InstructionModeID, value: getData[i].InstructionMode })
            }
        }
        this.setState({ IModeDropdownData: tempData });
    }
    onSelectInstructionMode = (data: IKeyValueData[]) => {
        this.setState({ InstructionModeID: data[0].key, InstructionMode: data[0].value })
        this.ClearDropdownData();
    }
    DeliverByAutoComplete = async (prefix: string) => {

        if (prefix === "") {
            this.setState({ UserID: 0, DeliveredBy: '' })
        }
        this.ClearDropdownData();
        // if(this.state.WarehouseID === null ||this.state.WarehouseID === undefined ||this.state.WarehouseID === 0) {
        //     this.stickyText(true, "error", "Error", "Please Select Received From");
        //     return false;
        // }
        this.LoaddeliverdBYEntityObject = {
            "accountID": this.UserInfo.AccountID,
            "warehouseID": this.state.WarehouseID,
            "tenantID": this.UserInfo.TenantID,
            "prefix": prefix
        }
        const res: any = await this.CommonAutoCompleteServicesObj.LoaddeliverdBYModservice(this.LoaddeliverdBYEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ DeliveryByDropdownData: tempData });
    }
    onSelectDeliveryBy = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, DeliveredBy: data[0].value })
        this.ClearDropdownData();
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

    UpdateDetails = async () => {
        var DeliveryDateTime = "";
        if (
            this.state.WarehouseID === null ||
            this.state.WarehouseID === undefined ||
            this.state.WarehouseID === 0
        ) {
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDetails_StickyMsg.Please_Select_Received_From')}`);
            return false;
        }
        this.updatedeliverdBYModEntityObject = {
            "outboundID": this.props.ObId,
            "userID": this.UserInfo.UserID,
            "transferedToWarehouseID": this.state.WarehouseID,
            "instructionModeID": this.state.InstructionModeID,
            "requester": this.state.Requester.trim(),
            "documentNumber": this.state.DocumentNumber.trim(),
            "documentReceivedDate": this.state.DocumentReceivedDate,
            "deliveryDate": DeliveryDateTime,
            "deliveredBy": this.state.UserID,
            "receivedBy": this.state.ReceivedBy1.trim(),
            "driverName": this.state.DriverName === null ? "" : this.state.DriverName.trim(),
            "remByDeliveryIncharge": this.state.RemByDeliveryIncharge.trim(),
            "isPODReceived": this.state.IsPODReceived
        }
        const res: any = await this.OutboundDetailsServiceobj.updatedeliverdBYModservice(this.updatedeliverdBYModEntityObject);
        if (res.status === 200) {
            var Getdata = JSON.parse(res.data.result);
            var ID = Number(Getdata);
            if (ID === 1) {
                this.stickyText(true, "success", "Success", `${this.props.t('DeliveryDetails_StickyMsg.Delivery_Details_Saved_Successfully')}`);
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
            else if (ID === -1) {
                this.stickyText(true, "error", "Error", "Changes cannot be made after the delivery has been completed");
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
            else if (ID === -3) {
                this.stickyText(true, "error", "Error", "Error while updating delivery details");
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
            else if (ID === -4) {
                this.stickyText(true, "error", "Error", "The selected store already delivered.Please check for another store from the 'Receiving Store' dropdown");
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
            else {
                this.stickyText(true, "error", "Error", "Error while updating");
                setTimeout(() => {
                    window.location.reload();
                }, 2000)
            }
        }
    }
    getBase64 = (file: any) => {
        return new Promise(resolve => {
            let reader = new FileReader();
            // Convert the file to base64 text
            reader.readAsDataURL(file);
            // on reader load somthing...
            reader.onload = () => {
                var imgCode: any = "";
                imgCode = reader.result;
                var img_bin = imgCode.split(",")
                this.setState({ bitecode: img_bin[1], sticky_show: false })
                resolve(this.state.StatebaseURL);
                var time = new Date();
                var date = time.getDate();
                var time1 = time.getHours();
                var datetime = date + '_' + time1
                var docName = file.name.split(".")
                var name = this.state.DocumentNumber + "DD" + datetime + "." + docName[docName.length - 1]
                this.setState({ FileName: name, sticky_show: false })
                return this.state.FileName
            };
            return this.state.bitecode;
        });
    };
    handleFileInputChange = (e: any) => {
        const myArray = e.target.files[0].name.split(".");
        var ErrorMessage = myArray[myArray.length - 1];
        if (ErrorMessage !== "pdf" && ErrorMessage !== "docx" && ErrorMessage !== "doc") {
            this.setState({ bitecode: "", FileName: "", })
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryDetails_StickyMsg.Please_Upload_Valid_Format_File')}`);
            return false;
        }
        this.setState({ filepath: e.target.files[0].name })
        this.setState({ ...this.state, [e.target.files[0]]: e.target.value, sticky_show: false })
        let { file } = this.state;
        file = e.target.files[0];


        this.getBase64(file)
            .then(result => {
                file["base64"] = result;
            })
            .catch(err => {
            });

        this.setState({
            file: e.target.files[0]

        });
    };
    async componentDidMount() {
        document.title = "FalconWMS - OutboundDetails";
        this.DeliveryDetailsEntityobject = {
            "OutboundID": Number(this.props.ObId),
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        // var Getdata = await OutboundDetailsStoreCreation.GetDeliveryDetailsStore(this.DeliveryDetailsEntityobject)

        // this.setState({ ...Getdata })
        // this.setState({ ...Getdata , ReceivedBy1 : Getdata.ReceivedBy});
        //  var GetData = await OutboundDetailsStoreCreation.getInitiateOutboundDeliveryStore()
        //  if(GetData !== 0) {
        //     this.setState({ ...GetData[0] });
        //  }   

        // this.InitiateOutboundDeliveryEntityObject = {
        //     "AccountID": this.UserInfo.AccountID,
        //     "OutboundID": Number(this.props.ObId)
        // }
        // var GetData: any = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        // this.setState({ ...GetData[0] });
        //  this.setState({ ...GetData[0] });
        this.InitiateOutboundDeliveryEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "OutboundID": Number(this.props.ObId),
            "LoginAccountId": this.UserInfo.AccountID,
            "LoginUserId": this.UserInfo.UserID,
            "LoginTanentId": this.UserInfo.TenantID
        }
        const GetData = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject);
        this.setState({ ...GetData[0] });
    }

    onChangeCheckBox = (e: any) => {
        var check = e.target.checked === true ? 1 : 0;
        this.setState({
            ...this.state,
            [e.target.name]: check,
            sticky_show: false,
        });
    };
    Clear_popup = () => {
        this.setState({
            WarehouseID: 0,
            Receivedfrom: '',
            InstructionModeID: 0,
            InstructionMode: '',
            Requester: '',
            DocumentNumber: '',
            DocumentReceivedDate: '',
            UserID: 0,
            DeliveredBy: '',
            DeliveryDate: '',
            Time: '',
            DriverName: '',
            ReceivedBy1: '',
            RemByDeliveryIncharge: '',
            IsPODReceived: 0,
            VehicleNo: '',
            FileName: "",
            bitecode: "",
            filepath: "",
            file: [],
            sticky_show: false,
        });
    };
    public handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
    public render() {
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
                        <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.RcvdFromDropdownData}
                                        onValueSelect={this.onSelectReceivedFrom}
                                        defaultValue={this.state.Receivedfrom === null || this.state.Receivedfrom === undefined ? "" : this.state.Receivedfrom}
                                        AutocompleteOnChange={this.ReceivedfromAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.Receivedfrom}
                                        // disabled={true}
                                        label={t('OutboundDetails.Received_from')}
                                    /><SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.DeliveryByDropdownData}
                                        onValueSelect={this.onSelectDeliveryBy}
                                        defaultValue={this.state.DeliveredBy === null || this.state.DeliveredBy === undefined ? "" : this.state.DeliveredBy}
                                        AutocompleteOnChange={this.DeliverByAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.DeliveredBy}
                                        label={t('OutboundDetails.Delivery_by')}
                                    /><SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                        </Row>
                        {this.state.DeliveryStatusID === 4 ? null :
                            <Row>
                                <Col className="gutter-row  button-alignment" span={18}></Col>
                                <Col className="gutter-row  button-alignment" span={6}>
                                    <Button onClick={this.Clear_popup} >{t('OutboundDetails.Clear')} <CloseOutlined /></Button>
                                    <Button onClick={() => this.UpdateDetails()}>{t('OutboundDetails.Update')} <SaveOutlined /></Button>
                                </Col>
                            </Row>
                        }
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(DeliveryDetails)