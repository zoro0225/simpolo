import React, { MouseEventHandler } from "react";
import { Collapse, Row, Col, Button, Modal, Table, Tooltip, Spin } from "antd";
import {
  RollbackOutlined,
  PlusOutlined,
  CloseOutlined,
  EditOutlined,
  SearchOutlined,
  DeleteOutlined, ClearOutlined, SaveOutlined
} from "@ant-design/icons";
import { Layout } from "antd";
import { NavLink } from "react-router-dom";
import { Service } from "../../../common/axiosSetup";
import { observer } from "mobx-react";
import { CustomerStoreCreation } from "./CustomerStore.store";
import { DropdownService } from "../../../common/Services/MasterDataAutoComplete/DropdownService.service";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { CustomerService } from "./CustomerService.service";
import StickyText from "../../../common/StickyText/StickyText";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from './../../General/Login/LoginUtils';
import {
  ICustomer,
  IDetailsProps,
  IKeyValueData,
  AccountDropdownOnlyPrefixEntityObject,
  AddressTypeDropdownEntityObject,
  CountriesDropdownEntityObject,
  StatesDropdownEntityObject,
  CitiesDropdownEntityObject,
  ZipCodeDropdownEntityObject,
  DeleteCustomerInputmodelEntityObject,
  SaveCustomerInputModelEntityObject
} from "./CustomerUtils";
import DeleteConfirmationComponent from "../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent";
import { pageSizeOptions } from "../../../Auth/Api/Env";
import { withTranslation } from 'react-i18next';
import { CustomerListStoreCreation } from './../CustomerList/CustomerListStore.store';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Panel } = Collapse;
const { Content } = Layout;

function onChange(pagination: any, filters: any, sorter: any, extra: any) {
  //console.log("params", pagination, filters, sorter, extra);
}

@observer
class Customer extends React.Component<any, IDetailsProps, ICustomer> {
  DropdownServiceobj: DropdownService;
  Service: Service;
  CustomerServiceObj: CustomerService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  Customer_Address_Columns: any[];
  handleOk: () => void;
  handleCancel: MouseEventHandler<HTMLElement> | undefined;
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.DropdownServiceobj = new DropdownService();
    this.CustomerServiceObj = new CustomerService();
    this.handleChange = this.handleChange.bind(this);
    this.onChange = this.onChange.bind(this);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      loading: false,
      visible: false,
      AccountDropdownData: [],
      TenantDropdownData: [],
      AddressTypeDropdownData: [],
      CountryDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      spin_loading: false,
      selectedKey: 0,
      sticky_show: false,
      sticky_message: "",
      sticky_type: "",
      sticky_title: "",
      address: [],
      AddressID: 0,
      AddressTypeID: 0,
      AddressType: "",
      AddressLine1: "",
      AddressLine2: "",
      CityMasterID: 0,
      CityCode: "",
      CityName: "",
      City: "",
      CityID: 0,
      CustomerID: 0,
      CustomerName: "",
      CustomerCode: "",
      CountryMasterID: 0,
      CountryName: "",
      CountryCode: "",
      DeliveryPoint: "",
      GEN_MST_AddressType_ID: 0,
      GEN_MST_Address_ID: 0,
      GEN_MST_ZipCode_ID: 0,
      Latitude: 0,
      Longitude: 0,
      StateCode: "",
      State: "",
      StateName: "",
      StateMasterID: 0,
      TenantID: 0,
      TenantName: "",
      TenantCode: "",
      EmailAddress: "",
      BankAddress: "",
      BankName: "",
      Mobile: "",
      Account: '',
      AccountID: 0,
      ZipCode: "",
      ZipCodeID: 0,
      IsActive: 1,
      CreatedBy: this.UserInfo.UserID,
      LanguageType: "",
      DeleteConfirmationShow: false,
      DeleteMessage: "",
      DeleteMessageTitle: '',
      District: "",
      Region: "",
      CustomerTypeCode: "",
      CustomerGroupCode: "",
      //values: "",
    };

    this.Customer_Address_Columns = [
      {
        key: "1",
        title: `${this.props.t('EditCustomer.S_No')}`,
        dataIndex: "SNO",
        render: (text: any, record: any, index: any) => index + 1,
      },
      { key: "2", title: `${this.props.t('EditCustomer.Address_Type')}`, dataIndex: "AddressType" },
      { key: "3", title: `${this.props.t('EditCustomer.Address_Line_1')}`, dataIndex: "AddressLine1" },
      { key: "4", title: `${this.props.t('EditCustomer.City_Name')}`, dataIndex: "CityName" },
      { key: "5", title: `${this.props.t('EditCustomer.State_Name')}`, dataIndex: "StateName" },
      { key: "6", title: `${this.props.t('EditCustomer.Country_Name')}`, dataIndex: "CountryName" },
      { key: "7", title: `${this.props.t('EditCustomer.Zip_Code')}`, dataIndex: "ZipCode", align: 'right' },
      { key: "8", title: `${this.props.t('EditCustomer.Delivery_Site_Code')}`, dataIndex: "DeliveryPoint" },
      {
        title: `${this.props.t('EditCustomer.Edit')}`,
        dataIndex: "",
        key: "x",
        render: (text: any, record: any, index: any) => (
          <span onClick={(event) => this.showModal(record)}>
            <Tooltip placement="left" title={this.props.t('EditCustomer.Edit')}>
              <EditOutlined />
            </Tooltip>
          </span>
        ),
      },
      {
        title: `${this.props.t('EditCustomer.Delete')}`,
        dataIndex: "",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          <span onClick={() => this.DeleteCustomerInputmodelShow(record)}>
            <Tooltip placement="left" title={this.props.t('EditCustomer.Delete')}>
              <DeleteOutlined />
            </Tooltip>
          </span>
        ),
      },
    ];

    this.handleOk = () => {
      setTimeout(() => {
        this.setState({
          AddressType: "",
          AddressLine1: "",
          AddressLine2: "",
          CityName: "",
          StateName: "",
          CountryName: "",
          CountryMasterID: 0,
          StateMasterID: 0,
          CityMasterID: 0,
          ZipCodeID: 0,
          GEN_MST_AddressType_ID: 0,
          ZipCode: "",
          DeliveryPoint: "",
          visible: false,
          sticky_show: false,

        });
      }, 3000);
    };
    this.handleCancel = () => {
      // 
      this.setState({
        AddressType: "",
        AddressLine1: "",
        AddressLine2: "",
        CityName: "",
        StateName: "",
        CountryName: "",
        CountryMasterID: 0,
        StateMasterID: 0,
        CityMasterID: 0,
        ZipCodeID: 0,
        GEN_MST_AddressType_ID: 0,
        ZipCode: "",
        DeliveryPoint: "",
        visible: false,
        sticky_show: false
      });
    };
  }
  ClearDropdownData = () => {
    this.setState({
      AccountDropdownData: [],
      TenantDropdownData: [],
      AddressTypeDropdownData: [],
      CountryDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      sticky_show: false
    })
  }
  showModal = (record: any) => {
    // 
    if (record.CustomerID) {
      this.setState({
        ...record,
        visible: true,
        sticky_show: false,
      });
    } else {
      this.setState({
        AddressType: "",
        AddressLine1: "",
        AddressLine2: "",
        CityName: "",
        StateName: "",
        CountryName: "",
        CountryMasterID: 0,
        StateMasterID: 0,
        CityMasterID: 0,
        ZipCodeID: 0,
        AddressTypeID: 0,
        GEN_MST_AddressType_ID: 0,
        ZipCode: "",
        DeliveryPoint: "",
        visible: true,
        sticky_show: false
      });
    }
  };
  getDataFromSticky(show: boolean) {
    this.setState({ sticky_show: show });
  }
  stickyText(show: boolean, type: string, title: string, message: string) {
    this.setState({
      sticky_show: show,
      sticky_type: type,
      sticky_title: title,
      sticky_message: message,
    });
    return false;
  }

  /////////////
  AccountAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ AccountID: 0, Account: '', TenantID: 0, TenantName: '', sticky_show: false });
    }
    this.ClearDropdownData();
    let AccountDropdownEntityObject: any = {
      AccountID: this.UserInfo.AccountID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].AccountID, value: getData[i].Account })
      }
    }
    this.setState({ AccountDropdownData: tempData });
  }
  onSelectAccount = (data: IKeyValueData[]) => {
    this.setState({ AccountID: data[0].key, Account: data[0].value })
    this.ClearDropdownData();
  }
  TenantAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ TenantID: 0, TenantName: "" })
    }
    this.ClearDropdownData();
    let CustomerListEntityObject: any = {
      accountID_New: this.UserInfo.AccountID,
      userTypeID_New: this.UserInfo.UserTypeID,
      tenantID_New: this.UserInfo.TenantID,
      userID_New: this.UserInfo.UserID,
      SearchText: '',
      nofRecordsPerPage: 1000000,
      pageIndex: 1,
      CustomerID: 0
    };
    const res1: any = await this.CustomerServiceObj.getTenantService(CustomerListEntityObject);

    if (res1.status === 200) {
      var getData = JSON.parse(res1.data.result);
      var CustomerData = getData.Table3;
      if (CustomerData.length) {
        var tempData: any = [];
        for (var i = 0; i < CustomerData.length; i++) {
          tempData.push({ key: CustomerData[i].TenantID, value: CustomerData[i].TenantName });
        }
        this.setState({ TenantDropdownData: tempData });
      }
    }
  };
  onSelectTenant = (data: IKeyValueData[]) => {
    this.setState({ TenantID: data[0].key, TenantName: data[0].value });
    this.ClearDropdownData();
  };
  AddressTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ GEN_MST_AddressType_ID: 0, AddressType: "" });
    }
    this.ClearDropdownData();
    let AddressTypeDropdownEntityObject: AddressTypeDropdownEntityObject = {
      CustomerID: this.state.CustomerID
    };
    const res: any = await this.CommonAutoCompleteServicesObj.getAddressTypeService(AddressTypeDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].GEN_MST_AddressType_ID,
          value: getData[i].AddressType,
        });
      }
    }
    this.setState({ AddressTypeDropdownData: tempData });
  };
  onSelectAddresType = (data: IKeyValueData[]) => {
    this.setState({ GEN_MST_AddressType_ID: data[0].key, AddressType: data[0].value });
    this.ClearDropdownData();
  };
  CountriesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CountryMasterID: 0,
        CountryName: "",
        StateName: "",
        CityName: "",
        ZipCode: ""
      });
    }
    this.ClearDropdownData();
    let CountriesDropdownEntityObject: CountriesDropdownEntityObject = {
      Prefix: prefix,
      CountryID: 0,
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetCountriesService(CountriesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].CountryMasterID,
          value: getData[i].CountryName,
        });
      }
    }
    this.setState({ CountryDropdownData: tempData });
  };
  onSelectCountry = (data: IKeyValueData[]) => {
    this.setState({ CountryMasterID: data[0].key, CountryName: data[0].value });
    this.ClearDropdownData();
  };
  StatesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        StateMasterID: 0,
        StateName: "",
        CityName: "",
        ZipCode: ""
      });
    }
    this.ClearDropdownData();
    let StatesDropdownEntityObject: StatesDropdownEntityObject = {
      CountryID: this.state.CountryMasterID,
      Prefix: prefix,
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetStatesService(StatesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].StateMasterID,
          value: getData[i].StateName,
        });
      }
    }
    this.setState({ StateDropdownData: tempData });
  };
  onSelectStates = (data: IKeyValueData[]) => {
    this.setState({ StateMasterID: data[0].key, StateName: data[0].value });
    this.ClearDropdownData();
  };
  CitiesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CityMasterID: 0,
        CityName: "",
        ZipCode: ""
      });
    }
    this.ClearDropdownData();
    let CitiesDropdownEntityObject: CitiesDropdownEntityObject = {
      StateID: this.state.StateMasterID,
      Prefix: prefix,
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetCitiesService(CitiesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].CityMasterID,
          value: getData[i].CityName,
        });
      }
    }
    this.setState({ CityDropdownData: tempData });
  };
  onSelectCities = (data: IKeyValueData[]) => {
    this.setState({ CityMasterID: data[0].key, CityName: data[0].value });
    this.ClearDropdownData();
  };
  ZipAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        ZipCodeID: 0,
        ZipCode: ""
      });
    }
    this.ClearDropdownData();
    let ZipCodeDropdownEntityObject: ZipCodeDropdownEntityObject = {
      CityID: this.state.CityMasterID,
      Prefix: prefix,
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetZonesService(ZipCodeDropdownEntityObject);
    // 
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].ZipCodeID, value: getData[i].ZipCode });
      }
    }
    this.setState({ ZipDropdownData: tempData });
  };
  onSelectZip = (data: IKeyValueData[]) => {
    this.setState({ ZipCodeID: data[0].key, ZipCode: data[0].value });
    this.ClearDropdownData();
  };

  async SaveUpdateCustomerInfo() {
    if (this.state.AccountID === null || this.state.AccountID === undefined || this.state.AccountID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_Account')}`);
      return false;
    }
    if (this.state.TenantID === null || this.state.TenantID === undefined || this.state.TenantID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_Tenant')}`);
      return false;
    }
    if (this.state.CustomerName === null || this.state.CustomerName === undefined || this.state.CustomerName === "") {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_Customer_Name')}`);
      return false;
    }
    if (this.state.CustomerCode === null || this.state.CustomerCode === undefined || this.state.CustomerCode === "") {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_Customer_code')}`);
      return false;
    }
    else {
      if (this.state.CustomerCode.length <= 2) {
        this.stickyText(true, 'error', 'Error', `${this.props.t('EditCustomer_StickyMsg.Please_Enter_Customer_char')}`);
        return false;
      }
    }
    if (this.state.EmailAddress !== "") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(this.state.EmailAddress)) {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_valid_Email')}`);
        return false;
      }
    }
    if (this.state.Mobile?.length) {
      if (this.state.Mobile.length > 0 && this.state.Mobile.length < 5) {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_valid_Mobile_Number')}`);
        return false;
      }
    }
    let SaveUpdateCustomerInfoEntityObject: any =
    {
      "inxml": {
        "accountID": this.state.AccountID,
        "tenantID": this.state.TenantID,
        "customerName": this.state.CustomerName,
        "customerCode": this.state.CustomerCode,
        "emailAddress": this.state.EmailAddress,
        "mobile": this.state.Mobile,
        "customerID": this.state.CustomerID,
        "createdBy": this.UserInfo.UserID,
      },
      "cusId": this.state.CustomerID,
      "userID": this.UserInfo.UserID,
    }

    this.setState({ spin_loading: true });
    const res: any = await this.CustomerServiceObj.SaveUpdateCustomerService(SaveUpdateCustomerInfoEntityObject);

    this.setState({ spin_loading: false });
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      var ID = Number(getData[0].N);
      if (ID === 1) {
        this.stickyText(true, "success", "Success", `${this.props.t('EditCustomer_StickyMsg.Customer_Saved_Successfully')}`);
        setTimeout(() => {
          this.props.history.push(
            `${`/MasterData/EditCustomer/${getData[0]?.CustomerID}`}`
          );
        }, 3000);
        return false;
      }
      else if (ID === -111) {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Customer_Name_Already_Exists')}`);
        return false;
      }
      else if (ID === -222) {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Customer_Code_Already_Exists')}`);
        return false;
      }
      else {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Error')}`);
        return false;
      }
      //return false;
    }
    //this.componentDidMount();
  }
  async SaveCustomerInputModel() {
    // 
    if (this.state.GEN_MST_AddressType_ID === null || this.state.GEN_MST_AddressType_ID === undefined || this.state.GEN_MST_AddressType_ID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_Address_Type')}`);
      return false;
    }
    if (this.state.AddressLine1 === null || this.state.AddressLine1 === undefined || this.state.AddressLine1 === "") {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_AddressLine1')}`);
      return false;
    }
    if (this.state.CountryMasterID === null || this.state.CountryMasterID === undefined || this.state.CountryMasterID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_Country')}`);
      return false;
    }
    if (this.state.StateMasterID === null || this.state.StateMasterID === undefined || this.state.StateMasterID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_State')}`);
      return false;
    }
    if (this.state.CityMasterID === null || this.state.CityMasterID === undefined || this.state.CityMasterID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_City')}`);
      return false;
    }
    if (this.state.ZipCodeID === null || this.state.ZipCodeID === undefined || this.state.ZipCodeID === 0) {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Select_ZipCode')}`);
      return false;
    }
    if (this.state.DeliveryPoint === null || this.state.DeliveryPoint === undefined || this.state.DeliveryPoint === "") {
      this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Please_Enter_Delivery_Point')}`);
      return false;
    }
    let SaveCustomerInputModelEntityObject: any = {
      Items: [{
        AddressTypeID: this.state.GEN_MST_Address_ID,
        CreatedBy: this.state.GEN_MST_AddressType_ID,
        AddressLine1: this.state?.AddressLine1.trim(),
        AddressLine2: this.state?.AddressLine2.trim(),
        CityID: this.state.CityMasterID,
        StateID: this.state.StateMasterID,
        CountryID: this.state.CountryMasterID,
        IsActive: this.state.IsActive,
        IsDeleted: 0,
        EntityID: this.state?.CustomerID.toString(),
        ZipCodeID: this.state.ZipCodeID,
      }],
      LanguageType: this.state.LanguageType,
      AddressID: this.state.AddressID,
      Latitude: this.state?.Latitude.toString(),
      Longitude: this.state?.Longitude.toString(),
      DeliveryPoint: this.state?.DeliveryPoint.trim(),
      CreatedBy: this.state.CreatedBy,
    };
    const res: any = await this.CustomerServiceObj.SaveCustomerInputmodelService(SaveCustomerInputModelEntityObject);
    this.setState({ visible: false });
    if (res.status === 200) {
      var getData = [];
      getData = JSON.parse(res.data.entityObject.result);
      var ID = Number(getData[0].N);
      if (ID === 1) {
        this.stickyText(true, "success", "Success", `${this.props.t('EditCustomer_StickyMsg.Customer_Address_Details_Updated_Succesfully')}`);
        this.componentDidMount();
        return false;
      } else if (ID === 2) {
        this.stickyText(true, "success", "Success", `${this.props.t('EditCustomer_StickyMsg.Customer_Address_Details_Saved_Succesfully')}`);
        this.componentDidMount();
        return false;
      } else {
        this.stickyText(true, "error", "Error", `${this.props.t('EditCustomer_StickyMsg.Internal_server_error')}`);
      }
      this.componentDidMount();
    }
  }
  async DeleteCustomerInputmodelShow(record: any) {

    this.setState({
      AddressID: record.GEN_MST_Address_ID,
      DeleteConfirmationShow: true,
      DeleteMessage: `${this.props.t('EditCustomer_StickyMsg.Are_you_sure_you_want_to_delete_customer_Address_Details')}`,
      sticky_show: false
    })
  }
  DeleteCustomerInputmodel = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow: false })
    if (deleteconfirmation) {
      let DeleteCustomerInputmodelEntityObject: DeleteCustomerInputmodelEntityObject = {
        AddressID: this.state.AddressID,
        CreatedBy: this.state.CreatedBy,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID
      };
      const res: any =
        await this.CustomerServiceObj.DeleteCustomerInputmodelService(DeleteCustomerInputmodelEntityObject);
      // 
      if (res.status === 200) {
        var getData = JSON.parse(res.data.entityObject.result);
        var ID = Number(getData[0].N);
        if (ID === 1) {
          this.stickyText(true, 'success', 'Success', `${this.props.t('EditCustomer_StickyMsg.Customer_Address_Deleted_Successfully')}`);

        }
        this.componentDidMount();
      }
    }
  }

  public handleChange = (e: any) => {

    var input = e.target.value.replace(/ +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    if (e.target.name === "Mobile") {
      if (input === "" || input === "0") {
        this.setState({ ...this.state, [e.target.name]: "", sticky_show: false });
      }
      else {
        const re = /^[+0-9]*$/;
        if (re.test(input)) {
          this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
      }
    }
    else if (e.target.name === "CustomerCode") {
      const re = /^[A-Za-z0-9]+$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "CustomerName") {
      const re = /^[A-Za-z0-9][ A-Za-z0-9]*$/;
      if (input === "" || (re.test(input))) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    // else if (e.target.name === "CustomerName") {
    //   const re = /^[^-\s][a-zA-Z0-9_\s-]+$/
    //   if (e.target.value === "" || re.test(e.target.value)) {
    //     this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
    //   }
    // }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
  };
  async componentDidMount() {
    document.title = "FalconWMS - Customer Registration";
    const inputs = document.querySelectorAll("input[type='text']");
    inputs.forEach((input) => (input as HTMLInputElement).disabled = true);
    var CustomerID = 0
    if (this.props.match.params.CID !== undefined) {
      CustomerID = Number(this.props.match.params.CID);
      let CustomerListEntityObject: any = {
        accountID_New: this.UserInfo.AccountID,
        userTypeID_New: this.UserInfo.UserTypeID,
        tenantID_New: this.UserInfo.TenantID,
        userID_New: this.UserInfo.UserID,
        SearchText: '',
        nofRecordsPerPage: 1000000,
        pageIndex: 1,
        CustomerID: CustomerID
      };
      const res1: any = await CustomerListStoreCreation.getCustomerListStore(CustomerListEntityObject);
      await CustomerStoreCreation.getCustomerStore(CustomerListEntityObject);
      if (CustomerID) {
        var CustomerData = res1.Table;
        if (CustomerData.length) {
          this.setState({ ...this.state, ...CustomerData[0] });
        }
      }
    }
    // else {
    //   LoginStoreCreation.ErrorURL(true)
    // }
  }
  Clear = () => {
    this.setState({
      TenantName: "",
      TenantID: 0,
      CustomerName: "",
      CustomerCode: "",
      EmailAddress: "",
      Mobile: "",
    });
  };
  Clear_pop = () => {
    this.setState({
      AddressType: "",
      AddressLine1: "",
      AddressLine2: "",
      CityName: "",
      StateName: "",
      CountryName: "",
      CountryMasterID: 0,
      StateMasterID: 0,
      CityMasterID: 0,
      ZipCodeID: 0,
      AddressTypeID: 0,
      ZipCode: "",
      DeliveryPoint: "",
      visible: true,
      sticky_show: false
    });
  };
  onChange = (e: any) => {

  };
  public render() {
    const { t } = this.props;
    const CustomerData = this.state;
    const { CustomerAddress } = CustomerStoreCreation;
    const { visible } = this.state;
    return (
      // 
      <div>
        <Content style={{ margin: "12px 12px" }}>
          <div className="site-layout-background layout_height" >
            <>
              {
                this.state.DeleteConfirmationShow ?
                  <DeleteConfirmationComponent
                    display={this.state.DeleteConfirmationShow}
                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                    DeleteMessage={this.state.DeleteMessage}
                    sendData={this.DeleteCustomerInputmodel}
                  />
                  :
                  <></>
              }
              {this.state.sticky_show ? (
                <StickyText
                  display={this.state.sticky_show}
                  sticky_type={this.state.sticky_type}
                  sticky_title={this.state.sticky_title}
                  sticky_message={this.state.sticky_message}
                  sendData={this.getDataFromSticky}
                  key={this.state.sticky_title}
                />
              ) : (
                <></>
              )}
            </>
            <Row>
              <Col span={21}></Col>
              <Col className="gutter-row button-alignment" span={3}>
                <NavLink
                  className="nav-link"
                  exact
                  to="/MasterData/CustomerList"
                >
                  <Button>
                    <RollbackOutlined /> {t('EditCustomer.Back_To_List')}
                  </Button>
                </NavLink>
              </Col>
            </Row>
            <Collapse defaultActiveKey={["1", "2"]}>
              <Panel header={t('EditCustomer.Customer_Details')} key="1">
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.AccountDropdownData}
                        onValueSelect={this.onSelectAccount}
                        defaultValue={CustomerData.Account}
                        AutocompleteOnChange={this.AccountAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Account}
                        label={t('EditCustomer.Account')}
                        disabled
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.TenantDropdownData}
                        onValueSelect={this.onSelectTenant}
                        defaultValue={CustomerData.TenantName}
                        AutocompleteOnChange={this.TenantAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.TenantName}
                        label={t('EditCustomer.Tenant')}
                        disabled
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="CustomerName"
                        maxLength={150}
                        onChange={this.handleChange}
                        value={CustomerData.CustomerName}
                      />
                      <label>{t('EditCustomer.Customer_Name')}</label>
                      <span className="required-label"></span>
                    </div>
                  </Col>

                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="CustomerCode"
                        maxLength={16}
                        onChange={this.handleChange}
                        value={CustomerData.CustomerCode}
                      />
                      <label>{t('EditCustomer.Customer_Code')}</label>
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete='off'
                        name="CustomerTypeCode"
                        maxLength={150}
                        value={CustomerData.CustomerTypeCode}
                        onChange={this.handleChange}
                      />
                      <label>Customer Type Code</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete='off'
                        name="CustomerGroupCode"
                        maxLength={150}
                        value={CustomerData.CustomerGroupCode}
                        onChange={this.handleChange}
                      />
                      <label>Customer Group Code</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex ">
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="EmailAddress"
                        maxLength={40}
                        onChange={this.handleChange}
                        value={CustomerData.EmailAddress}
                      />
                      <label>{t('EditCustomer.Email')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        name="Mobile"
                        autoComplete="off"
                        required
                        value={this.state.Mobile}
                        onChange={this.handleChange}
                        maxLength={16}
                      />
                      <label>{t('EditCustomer.Mobile')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete='off'
                        name="Region"
                        maxLength={150}
                        value={CustomerData.Region}
                        onChange={this.handleChange}
                      />
                      <label>Region</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete='off'
                        name="District"
                        maxLength={150}
                        value={CustomerData.District}
                        onChange={this.handleChange}
                      />
                      <label>District</label>
                    </div>
                  </Col>
                  <Col className="" span={6}></Col>
                  <Col className="gutter-row button-alignment IsButtonRequired" span={6}>
                    {this.props.match.params.CID !== undefined ? (
                      <Button onClick={() => this.SaveUpdateCustomerInfo()}>
                        {t('EditCustomer.Update')} <SaveOutlined />
                      </Button>
                    ) : (
                      <>
                        <Button onClick={() => this.Clear()}>
                          {t('EditCustomer.Clear')} <CloseOutlined />
                        </Button>
                        <Button onClick={() => this.SaveUpdateCustomerInfo()}>
                          {t('EditCustomer.Create')} <SaveOutlined />
                        </Button>

                      </>
                    )}
                  </Col>
                </Row>
              </Panel>
              {this.props.match.params.CID !== undefined ? (
                <Panel header={t('EditCustomer.Customer_Address_Details')} key="2">
                  <Row>
                    <Col span={21}></Col>
                    <Col className="gutter-row button-alignment IsButtonRequired" span={3}>
                      <Button onClick={this.showModal}>
                        {t('EditCustomer.Add')} <PlusOutlined />
                      </Button>
                    </Col>
                  </Row>
                  <Row>
                    <Col className="gutter-row button-alignment" span={24}>
                      <Table
                        rowKey="AddressType"
                        columns={this.Customer_Address_Columns}
                        dataSource={CustomerAddress}
                        onChange={onChange}
                        pagination={{
                          pageSizeOptions: pageSizeOptions,
                          showSizeChanger: true,
                          defaultPageSize: 25,
                          hideOnSinglePage: CustomerAddress !== undefined ? CustomerAddress.length <= 25 ? true : false : true
                        }}
                      />
                    </Col>
                  </Row>
                </Panel>
              ) : null}
            </Collapse>
          </div>
        </Content>
        <Modal
          visible={visible}
          title={t('EditCustomer.Add_Customer_Address')}
          onOk={this.handleOk}
          onCancel={this.handleCancel}
          footer={[
            <Button key="back" onClick={this.handleCancel}>
              {t('EditCustomer.Close')}<CloseOutlined />
            </Button>,
            <Button key="Clear" onClick={this.Clear_pop}>
              {t('EditCustomer.Clear')} <ClearOutlined />
            </Button>,
            <Button key="Save" onClick={() => this.SaveCustomerInputModel()}>
              {t('EditCustomer.Save')} <SaveOutlined />
            </Button>,
          ]}
        >
          <Row gutter={16}>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.AddressTypeDropdownData}
                  onValueSelect={this.onSelectAddresType}
                  defaultValue={this.state.AddressType}
                  AutocompleteOnChange={this.AddressTypeAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.AddressType}
                  label={t('EditCustomer.Address_Type')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  autoComplete="off"
                  name="AddressLine1"
                  maxLength={300}
                  value={this.state.AddressLine1}
                  onChange={this.handleChange}
                />
                <label>{t('EditCustomer.Address_Line_1')}</label>
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  autoComplete="off"
                  name="AddressLine2"
                  maxLength={300}
                  value={this.state.AddressLine2}
                  onChange={this.handleChange}
                />
                <label>{t('EditCustomer.Address_Line_2')}</label>
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.CountryDropdownData}
                  onValueSelect={this.onSelectCountry}
                  defaultValue={this.state.CountryName}
                  AutocompleteOnChange={this.CountriesAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.CountryName}
                  label={t('EditCustomer.Country_Name')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.StateDropdownData}
                  onValueSelect={this.onSelectStates}
                  defaultValue={this.state.StateName}
                  AutocompleteOnChange={this.StatesAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.StateName}
                  label={t('EditCustomer.State_Name')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.CityDropdownData}
                  onValueSelect={this.onSelectCities}
                  defaultValue={this.state.CityName}
                  AutocompleteOnChange={this.CitiesAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.CityName}
                  label={t('EditCustomer.City_Name')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <Autocomplete
                  options={this.state.ZipDropdownData}
                  onValueSelect={this.onSelectZip}
                  defaultValue={CustomerData.ZipCode}
                  AutocompleteOnChange={this.ZipAutoComplete}
                  aPICallRequired={true}
                  PrefixMinLenght={0}
                  key={this.state.ZipCode}
                  label={t('EditCustomer.Zip_Code')}
                />
                <SearchOutlined className="Icon_Align" />
                <span className="required-label"></span>
              </div>
            </Col>

            <Col className="gutter-row" span={8}>
              <div className="divFlex">
                <input
                  type="text"
                  required
                  autoComplete="off"
                  name="DeliveryPoint"
                  maxLength={50}
                  value={this.state.DeliveryPoint}
                  onChange={this.handleChange}
                />
                <label>{t('EditCustomer.Delivery_Site_Code')}</label>
                <span className="required-label"></span>
              </div>
            </Col>
          </Row>
        </Modal>
      </div>

    );
  }
}
export default withTranslation()(Customer);