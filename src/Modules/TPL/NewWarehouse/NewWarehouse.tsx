import React from "react";
import { observer } from "mobx-react";
import { NavLink } from "react-router-dom";
import DockComponent from "./DockComponent";
import ZoneComponent from "./ZoneComponent";
import { Layout, Collapse, Row, Col, Button, Checkbox, Card } from "antd";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { RollbackOutlined, SaveOutlined, SearchOutlined } from "@ant-design/icons";
import { DropdownService } from "../../../common/Services/MasterDataAutoComplete/DropdownService.service";
import { NewWarehouseService } from "./NewWarehouseService.service";
import StickyText from "../../../common/StickyText/StickyText";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from './../../General/Login/LoginUtils'
import { IDetailsProps, IKeyValueData, INewWarehouse, AccountDropdownEntityObjectWithPrefix } from "./NewWarehouseUtils";
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
import { NewAccountStoreCreation } from "../NewAccount/NewAccountStore.store";

const { Panel } = Collapse;
const { Content } = Layout;

@observer
class NewWarehouse extends React.Component<any, IDetailsProps, INewWarehouse> {
  DropdownServiceobj: DropdownService;
  WarehouseServiceObj: NewWarehouseService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  User_Details_Columns: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.DropdownServiceobj = new DropdownService();
    this.WarehouseServiceObj = new NewWarehouseService();
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.handleChange = this.handleChange.bind(this);
    this.state = {
      numbervalue: '',
      AccountDropdownData: [],
      RackTypeDropdownData: [],
      WHTypeDropdownData: [],
      CountryDropdownData: [],
      CurrencyDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      TimeZoneDropdownData: [],
      selectedKey: 0,
      account: this.UserInfo.Account,
      AccountID: 0,
      WarehouseID: Number(this.props.match.params.WID),
      WHName: "",
      WHCode: "",
      WarehouseGroupCode: "",
      WarehouseGroupID: 0,
      Location: "",
      InOutType: "",
      InOutID: 0,
      AddressLine1: "",
      CountryID: "",
      CountryName: "",
      IsActive: true,
      isdeleted: 0,
      CreatedOn: "",
      createdby: "",
      Account: '',
      updatedby: "",
      UpdatedOn: "",
      RackingType: "",
      RackingTypeID: 0,
      WarehouseTypeID: 0,
      WarehouseType: "",
      AddressLine11: "",
      AddressLine2: "",
      StateID: 0,
      StateName: "",
      CountryMasterID: 0,
      CityID: 0,
      CityName: "",
      CurrencyID: 0,
      Pincode: "",
      ZipCodeID: 0,
      ZipCode: "",
      Latitude: "",
      Longitude: "",
      country: "",
      state: "",
      city: "",
      Currency: "",
      PCP_Name: "",
      PCP_Address: "",
      PCP_Email: "",
      PCP_Mobile: "",
      SCP_Address: "",
      SCP_Email: "",
      SCP_Mobile: "",
      SCP_Name: "",
      Lenght: 0,
      Width: 0,
      Height: 0,
      FloorSpace: 0,
      UserID: this.UserInfo.UserID,
      GEN_MST_PreferenceOption_ID: 0,
      preference: "",
      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
      spin_loading: false,
    };
  }
  ClearDropdownsdata = () => {
    this.setState({
      AccountDropdownData: [],
      RackTypeDropdownData: [],
      WHTypeDropdownData: [],
      CountryDropdownData: [],
      CurrencyDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      TimeZoneDropdownData: [],
      sticky_show: false
    })
  }
  AccountAutoComplete = async (prefix: string) => {
    if (prefix === "") {
       this.setState({
      AccountID: 0,
      Account: "",
    });
  }
    this.ClearDropdownsdata();
    let AccountDropdownEntityObject: AccountDropdownEntityObjectWithPrefix = {
      AccountID: Number(this.props.match.params.AID),
      prefix: prefix,
    };
    const res: any = await this.CommonAutoCompleteServicesObj.getAccountDropdownService(AccountDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].AccountID, value: getData[i].Account });
      }
    }
    this.setState({ AccountDropdownData: tempData, sticky_show: false, });
  };
  onSelectAccount = (data: IKeyValueData[]) => {
    this.setState({ AccountID: data[0].key, Account: data[0].value });
    this.ClearDropdownsdata();
  };
  WHTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        WarehouseTypeID: 0,
        WarehouseType: "",
      });
    }
    this.ClearDropdownsdata();
    let WHTypeDropdownEntityObject: any = {
      flag: "2"
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetWarehouseTypesService(WHTypeDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].WarehouseTypeID,
          value: getData[i].WarehouseType,
        });
      }
    }
    this.setState({ WHTypeDropdownData: tempData, sticky_show: false, });
  };
  onSelectWHType = (data: IKeyValueData[]) => {
    this.setState({
      WarehouseTypeID: data[0].key,
      WarehouseType: data[0].value,
    });
    this.ClearDropdownsdata();
  };
  RackTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ RackingTypeID: 0, RackingType: "", });
    }
    this.ClearDropdownsdata();
    let RackTypeDropdownEntityObject: any = {};
    const res: any = await this.CommonAutoCompleteServicesObj.getRackTypesService(RackTypeDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].RackingTypeID,
          value: getData[i].RackingType,
        });
      }
    }
    this.setState({ RackTypeDropdownData: tempData, sticky_show: false, });
  };
  onSelectRackType = (data: IKeyValueData[]) => {
    this.setState({ RackingTypeID: data[0].key, RackingType: data[0].value });
    this.ClearDropdownsdata();
  };
  CountriesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CountryMasterID: 0,
        CurrencyID: 0,
        CityID: 0,
        StateID: 0,
        ZipCodeID: 0,
        GEN_MST_PreferenceOption_ID: 0,
        Currency: "",
        country: "",
        city: "",
        state: "",
        Pincode: "",
        preference: "",
      });
    }

    this.ClearDropdownsdata();
    let CountriesDropdownEntityObject: any = {};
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
    this.setState({ CountryDropdownData: tempData, sticky_show: false, });
  };
  onSelectCountry = (data: IKeyValueData[]) => {
    this.setState({ CountryMasterID: data[0].key, country: data[0].value });
    this.ClearDropdownsdata();
  };
  CurrencyAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CurrencyID: 0,
        Currency: "",
      });
    }
    this.ClearDropdownsdata();
    let CurrencyDropdownEntityObject: any = {
      CountryID: this.state.CountryMasterID.toString()
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetCurrencyService(CurrencyDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].CurrencyID,
          value: getData[i].Currency,
        });
      }
    }
    this.setState({ CurrencyDropdownData: tempData, sticky_show: false, });
  };
  onSelectCurrency = (data: IKeyValueData[]) => {
    this.setState({ CurrencyID: data[0].key, Currency: data[0].value });
    this.ClearDropdownsdata();
  };
  StatesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CityID: 0,
        StateID: 0,
        ZipCodeID: 0,
        city: "",
        state: "",
        Pincode: "",
      });
    }
    this.ClearDropdownsdata();
    let StatesDropdownEntityObject: any = {
      CountryID: this.state.CountryMasterID,
      flag: "1"
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetStatesService(StatesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].StateMasterID, value: getData[i].state });
      }
    }
    this.setState({ StateDropdownData: tempData, sticky_show: false, });
  };
  onSelectStates = (data: IKeyValueData[]) => {
    this.setState({ StateID: data[0].key, state: data[0].value });
    this.ClearDropdownsdata();
  };
  CitiesAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ CityID: 0, city: "" });
    }
    this.ClearDropdownsdata();
    let CitiesDropdownEntityObject: any = {
      StateID: this.state.StateID,
      flag: "1"
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetCitiesService(CitiesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].CityMasterID,
          value: getData[i].city,
        });
      }
    }
    this.setState({ CityDropdownData: tempData, sticky_show: false, });
  };
  onSelectCities = (data: IKeyValueData[]) => {
    this.setState({ CityID: data[0].key, city: data[0].value });
    this.ClearDropdownsdata();
  };
  ZipAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        ZipCodeID: 0,
        Pincode: "",
      });
    }
    this.ClearDropdownsdata();
    let ZipCodeDropdownEntityObject: any = {
      CityID: this.state.CityID
    };
    const res: any = await this.CommonAutoCompleteServicesObj.GetZonesService(ZipCodeDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].ZipCodeID, value: getData[i].ZipCode });
      }
    }
    this.setState({ ZipDropdownData: tempData, sticky_show: false, });
  };
  onSelectZip = (data: IKeyValueData[]) => {
    this.setState({ ZipCodeID: data[0].key, Pincode: data[0].value });
    this.ClearDropdownsdata();
  };
  TimeZoneAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        GEN_MST_PreferenceOption_ID: 0,
        preference: ""
      });
    }
    this.ClearDropdownsdata();
    let TimeZoneDropdownEntityObject = {};
    const res: any = await this.CommonAutoCompleteServicesObj.GetTimePreferencesService(TimeZoneDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].GEN_MST_PreferenceOption_ID,
          value: getData[i].preference,
        });
      }
    }
    this.setState({ TimeZoneDropdownData: tempData, sticky_show: false, });
  };
  onSelectTimeZone = (data: IKeyValueData[]) => {
    this.setState({
      GEN_MST_PreferenceOption_ID: data[0].key, preference: data[0].value
    });
    this.ClearDropdownsdata();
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
  async IsActiveCheck(e: any) {
    if (e.target.checked) {
      this.setState({ IsActive: true, sticky_show: false });
    } else {
      this.setState({ IsActive: false, sticky_show: false });
    }
  }
  async SaveUpdateWarehouseInfo() {
    if (this.state.WHName === undefined || this.state.WHName === null || this.state.WHName === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Enter_Warehouse_Name')}`);
      return false;
    }
    if (this.state.WHCode === undefined || this.state.WHCode === null || this.state.WHCode === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Enter_Warehouse_Code')}`);
      return false;
    }
    else {
      if (this.state.WHCode.length <= 2) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Warehouse_Code_should_be_min_3_characters')}`);
        return false;
      }
    }
    if (this.state.RackingTypeID === undefined || this.state.RackingTypeID === null || this.state.RackingTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Racking_Type')}`);
      return false;
    }
    if (this.state.WarehouseTypeID === undefined || this.state.WarehouseTypeID === null || this.state.WarehouseTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Warehouse_Type')}`);
      return false;
    }
    if (this.state.CountryMasterID === undefined || this.state.CountryMasterID === null || this.state.CountryMasterID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Country')}`);
      return false;
    }
    if (this.state.StateID === undefined || this.state.StateID === null || this.state.StateID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_State')}`);
      return false;
    }
    if (this.state.CityID === undefined || this.state.CityID === null || this.state.CityID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_City')}`);
      return false;
    }
    if (this.state.ZipCodeID === undefined || this.state.ZipCodeID === null || this.state.ZipCodeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Pin_Code')}`);
      return false;
    }
    if (this.state.CurrencyID === undefined || this.state.CurrencyID === null || this.state.CurrencyID === 0) {
      this.stickyText( true,  'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Currency')}` );
      return false;
    }
    if (this.state.PCP_Mobile.length && this.state.PCP_Mobile.length < 5) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_enter_valid_primary_contact_person_mobile_number')}`);
      return false;
    }
    if (this.state.SCP_Mobile.length && this.state.SCP_Mobile.length < 5) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_enter_valid_secondary_contact_person_mobile_number')}`);
      return false;
    }
    if (this.state.GEN_MST_PreferenceOption_ID === undefined || this.state.GEN_MST_PreferenceOption_ID === null || this.state.GEN_MST_PreferenceOption_ID === 0 ) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_Select_Time_Zone')}`);
      return false;
    }
    if (this.state.PCP_Email !== "") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(this.state.PCP_Email)) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_enter_valid_email_in_primary_contact_person')}`);
        return false;
      }
    }
    if (this.state.SCP_Email !== "") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(this.state.SCP_Email)) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('Warehouse_StickyMsg.Please_enter_valid_email_in_secondary_contact_person')}`);
        return false;
      }
    }
    let SaveUpdateWarehouseInfoEntityObject: any = {
      warehouseid: this.state.WarehouseID,
      whName: this.state.WHName.trim(),
      whCode: this.state.WHCode.trim(),
      whGroupcode: 0,
      location: this.state.Location.trim(),
      rackingRType: this.state.RackingTypeID,
      wHtype: this.state.WarehouseTypeID,
      whAddress: this.state.AddressLine1.trim(),
      floorSpace: this.state.FloorSpace.toString(),
      measurements: "",
      pin: this.state.ZipCodeID,
      geoLocation: "",
      countryId: this.state.CountryMasterID,
      currencyId: this.state.CurrencyID,
      inoutId: "3",
      pName: this.state.PCP_Name.trim(),
      pmobile: this.state.PCP_Mobile,
      pEmail: this.state.PCP_Email.trim(),
      pAddress: this.state.PCP_Address.trim(),
      sname: this.state.SCP_Name.trim(),
      sMobile: this.state.SCP_Mobile,
      sEmail: this.state.SCP_Email.trim(),
      sAddress: this.state.SCP_Address.trim(),
      userID: this.UserInfo.UserID,
      accountId: this.state.AccountID,
      length: this.state.Lenght,
      width: this.state.Width,
      height: this.state.Height,
      latitude: this.state.Latitude,
      langitude: this.state.Longitude,
      stateid: this.state.StateID,
      cityid: this.state.CityID,
      timeZoneId: this.state.GEN_MST_PreferenceOption_ID,
      isDeleted: 0,
      isActive: this.state.IsActive === true ? 1 : 0
    };
    this.setState({ spin_loading: true });
    const res: any = await this.WarehouseServiceObj.SaveUpdateWarehouseService(SaveUpdateWarehouseInfoEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      if (getData > 0) {
        this.stickyText(true, "success", "Success", `${this.props.t('Warehouse_StickyMsg.Warehouse_Successfully_Saved')}`);
        setTimeout(() => {
          this.props.history.push(`${`/MasterData/NewWarehouse`}/${this.state.AccountID}/${getData}`)
        }, 2000)

      }
      else if (getData === -1) {
        this.stickyText(true, "error", "Error", `${this.props.t('Warehouse_StickyMsg.Warehouse_Code_Already_Exists')}`);
      }
      else {
        this.stickyText(true, "error", "Error", `${this.props.t('Warehouse_StickyMsg.Error')}`);
        setTimeout(() => {
          this.componentDidMount();
        }, 2000)
      }
    }
  }
  public handleChange = (e: any) => {
    var input = e.target.value.replace(/ +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    if (e.target.name === "WHName") {
      const re = /^[A-Za-z0-9 ]+$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "WHCode") {
      const re = /^[A-Za-z0-9]+$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "AddressLine1") {
      const v = input.toString().replace(/ /g, '');
      if (v.length === 0 && e.which === 32) e.preventDefault();
      else if (input[0] === ' ') input = input.replace(/ /, '');
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
    else if (e.target.name === "Lenght" || e.target.name === "Width" || e.target.name === "Height" || e.target.name === "FloorSpace") {
      if (input === "") {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
      else {
        const re = /^([1-9][0-9]*)$/;
        if (re.test(input)) {
          this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
      }
    }
    else if (e.target.name === "Location") {
      const v = input.toString().replace(/ /g, '');
      if (v.length === 0 && e.which === 32) e.preventDefault();
      else if (input[0] === ' ') input = input.replace(/ /, '');
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
    else if (e.target.name === "PCP_Mobile" || e.target.name === "SCP_Mobile") {
      const re = /^[+0-9]*$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
  }
  async componentDidMount() {
    document.title = "FalconWMS - Warehouse Registration";
    var WID = Number(this.props.match.params.WID)
    if (WID) {
      let WarehouseDetailsEntityObject: any = {
        userID: this.UserInfo.UserID,
        accountid: this.UserInfo.AccountID
      }
      const res: any = await NewAccountStoreCreation.getWarehouseDetailsStore(WarehouseDetailsEntityObject);
      var ind = res.findIndex((item: any) => item.WarehouseID === WID)
      if (ind !== -1) {
        this.setState({ ...this.state, ...res[ind], IsActive:res[ind].IsActive==="0" ? false : true });
      }
    }
  }

  public render() {
    const { t } = this.props;
    const WarehouseDetails = this.state;
    const AID = this.props.match.params.AID === undefined ? this.props.match.params.AID : Number(this.props.match.params.AID)
    const WID = this.props.match.params.WID === undefined ? this.props.match.params.WID : Number(this.props.match.params.WID)
    const idURL = Number(this.props.match.params.WID);
    return (
      <div>
        <Content style={{ margin: "12px 12px" }}>
          <>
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
          <div className="site-layout-background layout_height">
          <Card>
            <Row>
              <Col span={21}></Col>
              <Col span={3} className="gutter-row button-alignment">
                <NavLink
                  className="nav-link "
                  exact
                  to={`${`/MasterData/AccountDetails`}/${this.props.match.params.AID}`}>
                  <Button>
                    <RollbackOutlined />
                    {t('Warehouse_Creation.Back_To_List')}
                  </Button>
                </NavLink>
              </Col>
            </Row>
            <Collapse defaultActiveKey={["1"]}>
              <Panel header={t('Warehouse_Creation.Warehouse_Creation')} key="1">
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.AccountDropdownData}
                        onValueSelect={this.onSelectAccount}
                        defaultValue={this.state.Account}
                        AutocompleteOnChange={this.AccountAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Account}
                        label={t('Warehouse_Creation.Account')}
                      />
                      <span className="required-label"></span>
                      <SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        required
                        name="WHName"
                        maxLength={20}
                        value={WarehouseDetails.WHName}
                        onChange={this.handleChange}
                        autoComplete="off"
                      />
                      <label>{t('Warehouse_Creation.Warehouse_Name')}</label>
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        required
                        name="WHCode"
                        maxLength={4}
                        value={this.state.WHCode}
                        onChange={this.handleChange}
                        autoComplete="off"
                      />
                      <label>{t('Warehouse_Creation.Warehouse_Code')}</label>
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.RackTypeDropdownData}
                        onValueSelect={this.onSelectRackType}
                        defaultValue={WarehouseDetails.RackingType}
                        AutocompleteOnChange={this.RackTypeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.RackingType}
                        label={t('Warehouse_Creation.Racking_Type')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.WHTypeDropdownData}
                        onValueSelect={this.onSelectWHType}
                        defaultValue={WarehouseDetails.WarehouseType}
                        AutocompleteOnChange={this.WHTypeAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.WarehouseType}
                        label={t('Warehouse_Creation.Warehouse_Type')}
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
                        maxLength={300}
                        name="AddressLine1"
                        value={this.state.AddressLine1}
                        onChange={this.handleChange}
                        autoComplete="off"
                      />
                      <label>{t('Warehouse_Creation.Warehouse_Address')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete="off"
                        name="FloorSpace"
                        maxLength={5}
                        value={WarehouseDetails.FloorSpace === 0 ? "" : WarehouseDetails.FloorSpace}
                        onChange={this.handleChange}
                      />
                      <label>{t('Warehouse_Creation.Floor_Space_Sq_Mt')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete="off"
                        name="Lenght"
                        maxLength={5}
                        value={WarehouseDetails.Lenght === 0 ? "" : WarehouseDetails.Lenght}
                        onChange={this.handleChange}
                      />
                      <label>{t('Warehouse_Creation.Length_Mt')}</label>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete="off"
                        name="Width"
                        maxLength={5}
                        value={WarehouseDetails.Width === 0 ? "" : WarehouseDetails.Width}
                        onChange={this.handleChange}
                      />
                      <label>{t('Warehouse_Creation.Width_Mt')}</label>
                    </div>
                  </Col>
                <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required autoComplete="off"
                        name="Height"
                        maxLength={5}
                        value={WarehouseDetails.Height === 0 ? "" : WarehouseDetails.Height}
                        onChange={this.handleChange}
                      />
                      <label>{t('Warehouse_Creation.Height_Mt')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.CountryDropdownData}
                        onValueSelect={this.onSelectCountry}
                        defaultValue={WarehouseDetails.country}
                        AutocompleteOnChange={this.CountriesAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.country}
                        label={t('Warehouse_Creation.Country')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.StateDropdownData}
                        onValueSelect={this.onSelectStates}
                        defaultValue={WarehouseDetails.state}
                        AutocompleteOnChange={this.StatesAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.state}
                        label={t('Warehouse_Creation.State')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.CityDropdownData}
                        onValueSelect={this.onSelectCities}
                        defaultValue={WarehouseDetails.city}
                        AutocompleteOnChange={this.CitiesAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.city}
                        label={t('Warehouse_Creation.City')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.ZipDropdownData}
                        onValueSelect={this.onSelectZip}
                        defaultValue={WarehouseDetails.Pincode}
                        AutocompleteOnChange={this.ZipAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Pincode}
                        label="Zip Code"
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.CurrencyDropdownData}
                        onValueSelect={this.onSelectCurrency}
                        defaultValue={WarehouseDetails.Currency}
                        AutocompleteOnChange={this.CurrencyAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Currency}
                        label={t('Warehouse_Creation.Currency')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.TimeZoneDropdownData}
                        onValueSelect={this.onSelectTimeZone}
                        defaultValue={WarehouseDetails.preference}
                        AutocompleteOnChange={this.TimeZoneAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.preference}
                        label={t('Warehouse_Creation.Time_Zone')}
                      />
                      <SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input
                        type="text"
                        required
                        name="Location"
                        maxLength={20}
                        value={WarehouseDetails.Location}
                        onChange={this.handleChange}
                        autoComplete="off"
                      />
                      <label>{t('Warehouse_Creation.Location')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <Checkbox
                      checked={this.state.IsActive}
                      onChange={(event) => this.IsActiveCheck(event)}
                    >
                      {t('Warehouse_Creation.Active')}
                    </Checkbox>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col span={12} className="pl-0 pr-16">
                    <fieldset className="field">
                      <legend className="legend_style">{t('Warehouse_Creation.Primary_Contact_Person')}</legend>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="PCP_Name"
                              maxLength={20}
                              defaultValue={
                                idURL ? WarehouseDetails.PCP_Name : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                            />
                            <label>{t('Warehouse_Creation.Name')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              name="PCP_Mobile"
                              required
                              value={this.state.PCP_Mobile}
                              onChange={this.handleChange}
                              maxLength={16}
                              autoComplete="off"
                            />
                            <label>{t('Warehouse_Creation.Mobile')}</label>
                          </div>
                        </Col>
                      </Row>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="PCP_Email"
                              defaultValue={
                                idURL ? WarehouseDetails.PCP_Email : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                              maxLength={40}
                            />
                            <label>{t('Warehouse_Creation.Email')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              maxLength={30}
                              required
                              name="PCP_Address"
                              defaultValue={
                                idURL ? WarehouseDetails.PCP_Address : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                            />
                            <label>{t('Warehouse_Creation.Address')}</label>
                          </div>
                        </Col>
                      </Row>
                    </fieldset>
                  </Col>
                  <Col span={12} className="pl-0 pr-12">
                    <fieldset className="field">
                      <legend className="legend_style">{t('Warehouse_Creation.Secondary_Contact_Person')}</legend>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="SCP_Name"
                              maxLength={20}
                              defaultValue={
                                idURL ? WarehouseDetails.SCP_Name : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                            />
                            <label>{t('Warehouse_Creation.Name')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="SCP_Mobile"
                              value={this.state.SCP_Mobile}
                              onChange={this.handleChange}
                              autoComplete="off"
                              maxLength={16}
                            />
                            <label>{t('Warehouse_Creation.Mobile')}</label>
                          </div>
                        </Col>
                      </Row>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="SCP_Email"
                              defaultValue={
                                idURL ? WarehouseDetails.SCP_Email : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                              maxLength={40}
                            />
                            <label>{t('Warehouse_Creation.Email')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={12}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              name="SCP_Address"
                              defaultValue={
                                idURL ? WarehouseDetails.SCP_Address : ""
                              }
                              onChange={this.handleChange}
                              autoComplete="off"
                              maxLength={30}
                            />
                            <label>{t('Warehouse_Creation.Address')}</label>
                          </div>
                        </Col>
                      </Row>
                    </fieldset>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col span={18}></Col>
                  {
                    Number(this.props.match.params.WID) === 0 ?
                      <Col span={6} className="gutter-row button-alignment">
                        <Button onClick={() => this.SaveUpdateWarehouseInfo()}>
                          {t('Warehouse_Creation.Save_Warehouse')}<SaveOutlined />
                        </Button>
                      </Col>
                      :
                      <Col span={6} className="gutter-row button-alignment">
                        <Button onClick={() => this.SaveUpdateWarehouseInfo()}>
                          {t('Warehouse_Creation.Update_Warehouse')}<SaveOutlined />
                        </Button>
                      </Col>
                  }
                </Row>
              </Panel>
              {Number(this.props.match.params.WID) !== 0 ? (
                <>
                  <Panel header={t('Warehouse_Creation.Dock_Creation')} key="2">
                    <DockComponent
                      key={1}
                      AccountID={AID}
                      WarehouseID={WID}
                      Warehouse={this.state.WHName}
                    />
                  </Panel>
                  <Panel header={t('Warehouse_Creation.Zone_Creation')} key="3">
                    <ZoneComponent
                      key={2}
                      AccountID={AID}
                      WarehouseID={WID}
                      Warehouse={this.state.WHName}
                    />
                  </Panel>
                </>
              ) : ""}
              </Collapse>
            </Card>
          </div>
        </Content>
      </div>
    );
  }
}
export default withTranslation()(NewWarehouse)