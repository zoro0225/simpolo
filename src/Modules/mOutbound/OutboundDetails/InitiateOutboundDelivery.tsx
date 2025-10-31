import React from 'react';
import { Layout, Row, Col, Button, Select } from 'antd';
import { SearchOutlined, SaveOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react';
import { Service } from '../../../common/axiosSetup';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import StickyText from '../../../common/StickyText/StickyText';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { OutboundDetailsStoreCreation } from './OutboundDetailsStore.store';
import moment from 'moment';
import { OutboundDetailsService } from './OutboundDetailsService.service';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Content } = Layout;
const { Option } = Select;
// function onChange(pagination: any, filters: any, sorter: any, extra: any) {
//     //console.log('params', pagination, filters, sorter, extra);
// }
export interface IKeyValueData {
    key: number,
    value: string
}
export interface IInitiateOutboundDelivery {
    dropdownData: IKeyValueData[],
    DocumentTypeID: number,
    DocumentType: string,
    TenantID: number,
    TenantName: string,
    CustomerID: number,
    CustomerCode: string,
    UserID: number,
    FirstName: string,
    WarehouseID: number,
    WHCode: string,
    LevelID: number,
    sticky_show: boolean,
    sticky_type: string,
    sticky_title: string,
    sticky_message: string,
    OBDNumber: string,
    OBDDate: string,
    Customer: string,
    PriorityDateTime: string,
    RemByIni_OnCreation: string,
    PriorityLevel: number,
    PriorityLevelValue: string,
    Instructions: string,
    bitecode: string,
    file: any,
    base64URL: string
    baseURL: string
    StatebaseURL: string
    FileName: string,
    filename: string,
    filepath: string,
    ResourceName: string,
    ResourcePath: string
}

@observer
class InitiateOutboundDelivery extends React.Component<any, IInitiateOutboundDelivery>{
    Service: Service;
    DropdownServiceobj: CommonAutoCompleteServices;
    OutboundDetailsServiceobj: OutboundDetailsService;
    columns: any = [];
    data: any = [];
    WarehouseEntityObject: any = [];
    TenantEntityObject: any = [];
    DocumentTypesEntityObject: any = [];
    RequestedByEntityObject:any=[];
    LoadCustomersEntityObject: any = [];
    InitiateOutboundDeliveryEntityObject: any = [];
    UpdateOutboundDeliveryEntity: any = [];
    UserInfo: UserInfoEntity;
    fileInputRef: any;
    constructor(props: any) {
        super(props);
        this.fileInputRef = React.createRef();
        this.Service = new Service();
        this.DropdownServiceobj = new CommonAutoCompleteServices();
        this.OutboundDetailsServiceobj = new OutboundDetailsService();
        const { jwtToken } = LoginStoreCreation;
        this.UserInfo = JSON.parse(jwtToken);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            dropdownData: [],
            DocumentTypeID: 0,
            DocumentType: '',
            TenantID: 0,
            TenantName: '',
            CustomerID: 0,
            CustomerCode: '',
            UserID: 0,
            FirstName: '',
            WarehouseID: 0,
            WHCode: '',
            LevelID: 0,
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
            OBDNumber: '',
            OBDDate: '',
            Customer: '',
            Instructions: '',
            PriorityDateTime: '',
            RemByIni_OnCreation: '',
            PriorityLevel: 0,
            PriorityLevelValue: "",
            bitecode: '',
            file: [],
            base64URL: "",
            baseURL: "",
            StatebaseURL: "",
            FileName: '',
            filename: '',
            filepath: "",
            ResourceName: "",
            ResourcePath: ""
        }
    }

    DeliveryDocumentTypeAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ DocumentTypeID: 0, DocumentType: "", dropdownData: [], sticky_show: false })
        }

        this.DocumentTypesEntityObject = {

        }
        const res: any = await this.DropdownServiceobj.GetDocumentTypeService(this.DocumentTypesEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
         
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].DocumentTypeID, value: getData[i].DocumentType })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectDeliveryDocumentType = (data: IKeyValueData[]) => {
        this.setState({ DocumentTypeID: data[0].key, DocumentType: data[0].value, dropdownData: [], sticky_show: false })
    }
    TenantAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ TenantID: 0, TenantName: "", dropdownData: [], sticky_show: false })
        }
        this.TenantEntityObject = {
            "whid": this.state.WarehouseID === null ? "" : this.state.WarehouseID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetTenantDropdown_WarehouseDropDownService(this.TenantEntityObject);
        var getData = JSON.parse(res.data.result).Table;
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].TenantID, value: getData[i].TenantName })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectTenant = (data: IKeyValueData[]) => {
        this.setState({ TenantID: data[0].key, TenantName: data[0].value, dropdownData: [], sticky_show: false })
    }
    LoadCustomersAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ CustomerID: 0, CustomerCode: "", dropdownData: [], sticky_show: false })
        }
        this.LoadCustomersEntityObject = {
            "prefix": prefix,
            "tenantID": 0,
            "logTenantID": 0
        }
        const res: any = await this.DropdownServiceobj.GetCustomersDropdownService(this.LoadCustomersEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].CustomerID, value: getData[i].CustomerCode })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectLoadCustomers = (data: IKeyValueData[]) => {
        this.setState({ CustomerID: data[0].key, CustomerCode: data[0].value, dropdownData: [], sticky_show: false })
    }
    RequestedByAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ UserID: 0, FirstName: "", dropdownData: [], sticky_show: false })
        }
        this.RequestedByEntityObject = {
            AccountID: this.UserInfo.AccountID,
            WarehouseID: this.state.WarehouseID
    }
    const res: any = await this.DropdownServiceobj.GetCustomersDropdownService(this.RequestedByEntityObject);
        var getData = JSON.parse(res.data.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].UserID, value: getData[i].FirstName })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectRequestedBy = (data: IKeyValueData[]) => {
        this.setState({ UserID: data[0].key, FirstName: data[0].value, dropdownData: [], sticky_show: false })
    }
    WarehouseAutoComplete = async (prefix: string) => {
        if (prefix === "") {
            this.setState({ WarehouseID: 0, WHCode: "", dropdownData: [], sticky_show: false })
        }
        this.WarehouseEntityObject = {
            "USERID": this.UserInfo.UserID,
            "Prefix": prefix
        }
        const res: any = await this.DropdownServiceobj.GetCustomersDropdownService(this.WarehouseEntityObject);
        var getData = JSON.parse(res.data.entityObject.result);
        var tempData = [];
        if (res.status === 200) {
            for (var i = 0; i < getData.length; i++) {
                tempData.push({ key: getData[i].WarehouseID, value: getData[i].WHCode })
            }
        }
        this.setState({ dropdownData: tempData });
    }
    onSelectwarehouse = (data: IKeyValueData[]) => {
        this.setState({ WarehouseID: data[0].key, WHCode: data[0].value, dropdownData: [], sticky_show: false })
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
    SelectLevel(e: any) {
         
        var val = Number(e);
        var PriorityLevelValue = "";
        // this.setState({ PriorityLevelValue: val })
        if (val === 2) {
            PriorityLevelValue = `${this.props.t('OutboundDetails.High_Priority')}`
        }
        else if (val === 1) {
            PriorityLevelValue = `${this.props.t('OutboundDetails.Normal')}`
        }
        else if (val === 4) {
            PriorityLevelValue = `${this.props.t('OutboundDetails.Select_Priority_Level')}`
        }
        else {
            PriorityLevelValue = "";
        }
        this.setState({ PriorityLevelValue: PriorityLevelValue, PriorityLevel: val });
    }

    async UpdateOutBoundDelivery() {
         
        this.UpdateOutboundDeliveryEntity = {
            "OutboundID": this.props.ObId,
            "OBDNumber": this.state.OBDNumber,
            "DocumentTypeID": this.state.DocumentTypeID,
            "OBDDate": this.state.OBDDate,
            "CustomerID": this.state.CustomerID,
            "RequestedBy": this.UserInfo.UserID,
            "DepartmentID": 0,
            "DivisionID": 0,
            "RemByIni_OnCreation": this.state.RemByIni_OnCreation,
            "InitiatedBy": this.UserInfo.UserID,
            "DeliveryStatusID": 0,
            "IsReservationDelivery": 0,
            "PriorityLevel": this.state.PriorityLevel === null ? "0" : this.state.PriorityLevel,
            "PriorityDateTime": this.state.PriorityDateTime === null ? "" : this.state.PriorityDateTime + ',' + this.state.Instructions,
            "LastModifiedBy": this.UserInfo.UserID,
            "IsDNPublished": 0,
            "TenantID": this.state.TenantID,
            "WarehouseIDs": this.UserInfo.Warehouses,
            "accountId": this.UserInfo.AccountID,
            "UserID":this.UserInfo.UserID
        }
         
        const res: any = await this.OutboundDetailsServiceobj.UpdateOutBoundDeliveryService(this.UpdateOutboundDeliveryEntity)
        var getData = Number(JSON.parse(res.data.result));
        if (getData === 1) {
            this.stickyText(true, 'success', 'Success', `${this.props.t('InitiateOutboundDelivery_StickyMsg.Successfully_Created')}`);
            this.componentDidMount()
            this.fileInputRef.current.value = '';
        }
        else if (getData === 2) {
            this.stickyText(true, 'warning', 'Warning', 'OBD number already exists.Please change the OBD number and try again');
            this.fileInputRef.current.value = '';
        }
        else if (getData === 3) {
            // this.stickyText(true, 'warning', 'Warning', '');
            setTimeout(() => {
                this.props.history.push(`${`/Outbound/OutboundSearchNew`}`)
                this.fileInputRef.current.value = '';
            }, 3000)
        }
        else if (getData === -1) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('InitiateOutboundDelivery_StickyMsg.Outbound_is_already_delivered')}`);
            this.fileInputRef.current.value = '';
            this.componentDidMount();
        }
        else if (getData === -2) {
            this.stickyText(true, 'error', 'Error', `${this.props.t('InitiateOutboundDelivery_StickyMsg.Once_the_sales_order_line_items_are_mapped_cannot_modify_the_header_information')}`);
            this.componentDidMount();
            this.fileInputRef.current.value = '';
        }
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
                var name = this.state.OBDNumber + "IOD" + datetime + "." + docName[docName.length - 1]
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
            this.stickyText(true, 'warning', 'Warning', `${this.props.t('InitiateOutboundDelivery_StickyMsg.Please_Upload_Valid_Format_File')}`);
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
        document.title = "FalconWMS - OutboundDetails";
         
        var GetData = await OutboundDetailsStoreCreation.getInitiateOutboundDeliveryStore()
        this.setState({ ...GetData[0] });
        document.title = "FalconWMS - Outbound Details";
        this.InitiateOutboundDeliveryEntityObject = {
            "AccountID": this.UserInfo.AccountID,
            "OutboundID": Number(this.props.ObId)
        }
        var Getdata = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
        var PriorityLevelValue = "";
        if (Getdata.length) {
            var DocumentType : any = await this.DropdownServiceobj.GetDocumentTypeService('')
            var temp = JSON.parse(DocumentType.data.result)
            for (let i = 0; i < temp.length; i++) {
                if (temp[i].DocumentTypeID === Getdata[0].DocumentTypeID) {
                    this.setState({ DocumentType: temp[i].DocumentType })
                }
            }
            if (Getdata[0].PriorityLevel === 2) {
                PriorityLevelValue = `${this.props.t('OutboundDetails.High_Priority')}`
            }
            else if (Getdata[0].PriorityLevel === 1) {
                PriorityLevelValue = `${this.props.t('OutboundDetails.Normal')}`
            }
            else if (Getdata[0].PriorityLevel === 4) {
                PriorityLevelValue =  `${this.props.t('OutboundDetails.Select_Priority_Level')}`
            }
            else {
                PriorityLevelValue = "";
            }
            this.setState({ ...Getdata[0], PriorityLevelValue: PriorityLevelValue });
        }
    }

    public handleChange = (e: any) => {
        this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false })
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
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        onValueSelect={this.onSelectDeliveryDocumentType}
                                        defaultValue={this.state.DocumentType}
                                        AutocompleteOnChange={this.DeliveryDocumentTypeAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.DocumentType}
                                        label={t('OutboundDetails.Delivery_Doc_Type')}
                                    /><SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="text" required
                                        name="OBDNumber"
                                        disabled={this.state.OBDNumber.length ? true : false}
                                        value={this.state.OBDNumber}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.Delivery_Doc_Number')}</label>

                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="OBDDate"
                                        value={this.state.OBDDate !== 'Invalid date' || this.state.OBDDate !== null ? moment(this.state.OBDDate).format("YYYY-MM-DD") : ''}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.Delivery_Doc_Date')}</label>
                                </div>
                            </Col>

                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex" >
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.TenantName}
                                        onValueSelect={this.onSelectTenant}
                                        AutocompleteOnChange={this.TenantAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.TenantName}
                                        label={t('OutboundDetails.Tenant_Name')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.Customer}
                                        onValueSelect={this.onSelectLoadCustomers}
                                        AutocompleteOnChange={this.LoadCustomersAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.Customer}
                                        label={t('OutboundDetails.Customer')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        onValueSelect={this.onSelectRequestedBy}
                                        defaultValue={this.state.FirstName}
                                        AutocompleteOnChange={this.RequestedByAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.FirstName}
                                        label={t('OutboundDetails.Requested_By')}
                                    /><SearchOutlined className="Icon_Align" />
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <Autocomplete
                                        options={this.state.dropdownData}
                                        defaultValue={this.state.WHCode}
                                        onValueSelect={this.onSelectwarehouse}
                                        AutocompleteOnChange={this.WarehouseAutoComplete}
                                        aPICallRequired={true}
                                        PrefixMinLenght={0}
                                        key={this.state.WHCode}
                                        label={t('OutboundDetails.Warehouse_Associated')}
                                    />
                                    <SearchOutlined className="Icon_Align" />
                                </div>
                            </Col>
                            <Col className="gutter-row" span={8}>
                                <div className="divFlex">
                                    <input type="text" required
                                        name="RemByIni_OnCreation"
                                        value={this.state.RemByIni_OnCreation}
                                        maxLength={200}
                                        onChange={this.handleChange} />
                                    <label>{t('OutboundDetails.Remarks')}</label>
                                </div>
                            </Col>
                            {/* <Col className="gutter-row" span={8}> */}
                                {/* className="file docpdfview" */}
                                {/* <input type="file"
                                    name="file"
                                    defaultValue={this.state.FileName}
                                    onChange={this.handleFileInputChange}
                                    ref={this.fileInputRef}
                                    accept="application/pdf,.docx,.doc" />
                                {
                                    this.state.FileName === "" ?
                                        <span className="inbound_file_path">{this.state.ResourceName} </span>
                                        :
                                        <></>
                                }
                                <br /> */}
                                {/* {this.state.ResourcePath === "" || this.state.ResourcePath === undefined || this.state.ResourcePath === null ?
                                    "" :
                                    <a href={Path} target="blank">{t('OutboundDetails.View_File')}</a>
                                } */}
                            {/* </Col> */}
                        </Row><br />
                        {/* <Row gutter={16}>
                            <h4>{t('OutboundDetails.Priority')}</h4>
                        </Row> */}
                        {/* <Row gutter={16}>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <Select
                                        showSearch
                                        style={{ fontSize: 11 }}
                                        placeholder={t('OutboundDetails.Select_Level')}
                                        optionFilterProp="children"
                                        value={this.state.PriorityLevelValue === null || this.state.PriorityLevelValue === undefined ? "" : this.state.PriorityLevelValue}
                                        onSelect={(event:any) => this.SelectLevel(event)}
                                    >
                                        <Option value="4">{t('OutboundDetails.Select_Priority_Level')}</Option>
                                        <Option value="1">{t('OutboundDetails.Normal')}</Option>
                                        <Option value="2">{t('OutboundDetails.High_Priority')}</Option>
                                    </Select>
                                    <span className="required-label-dropdown-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="date"
                                        name="PriorityDateTime"
                                        value={this.state.PriorityDateTime !== 'Invalid date' || this.state.PriorityDateTime !== null ? moment(this.state.PriorityDateTime).format("YYYY-MM-DD") : ''}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('OutboundDetails.Date')}</label>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="time" required
                                        autoComplete="off"
                                        name="Instructions"
                                        value={this.state.Instructions}
                                        onChange={this.handleChange}
                                    />
                                    <label>{t('OutboundDetails.Time')}</label>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col className="gutter-row  button-alignment" span={24}>
                                <Button onClick={() => this.UpdateOutBoundDelivery()}>{t('OutboundDetails.Update_Delivery')}<SaveOutlined /></Button>
                            </Col>
                        </Row> */}
                    </div>
                </Content>
            </div>
        )
    }
}
export default withTranslation()(InitiateOutboundDelivery)