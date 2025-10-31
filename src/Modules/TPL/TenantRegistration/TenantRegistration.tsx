import React, { MouseEventHandler } from "react";
import { Service } from "./../../../common/axiosSetup";
import { observer } from "mobx-react";
import { NavLink } from "react-router-dom";
import { IDetailsProps, DeleteUserDetailsEntityObject } from "./TenantRegistrationUtils";
import { TenantRegistrationStoreCreation } from "./TenantRegistrationStore.store";
import { Layout, Collapse, Row, Col, Button, Checkbox, Table, Tooltip, Modal, Spin } from "antd";
import { SaveOutlined, CloseOutlined, SearchOutlined, EditOutlined, ClearOutlined, DeleteOutlined, PlusOutlined, RollbackOutlined, CalendarOutlined } from "@ant-design/icons";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { TenantRegistrationService } from "./TenantRegistrationService.service";
import StickyText from "../../../common/StickyText/StickyText";
import { LoginStoreCreation } from "./../../General/Login/LoginStore.store";
import moment from "moment";
import { DateFormatStoreCreation } from "../../../common/Stores/DateFormatStore.store";
import DeleteConfirmationComponent from "../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import { pageSizeOptions } from '../../../Auth/Api/Env';
import TextArea from "antd/lib/input/TextArea";
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";

const { Panel } = Collapse;
const { Content } = Layout;

interface IKeyValueData {
  key: number;
  value: string;
}
interface IState {
  dropdownData: IKeyValueData[];
  selectedKey: number;
}
@observer
class TenantRegistration extends React.Component<any, IDetailsProps, IState> {
  DropdownServiceobj: CommonAutoCompleteServices;
  Service: Service;
  TenantRegistrationServiceObj: TenantRegistrationService;
  TenantListEntityObject: any = [];
  TR_Contract_EntityObject: any = [];
  TR_Contract_Data_columns: any[];
  QR_Code_Data_columns: any[];
  CountriesDropdownEntityObject: any = [];
  BillTypesDropdownEntityObject: any = [];
  BusinessTypesDropdownEntityObject: any = [];
  CurrencyDropdownEntityObject: any = [];
  StatesDropdownEntityObject: any = [];
  CitiesDropdownEntityObject: any = [];
  DeleteUserDetailsEntityObject: any = [];
  ZipCodeDropdownEntityObject: any = [];
  SaveUpdateTenantDetsilsEntityObject: any = [];
  SaveUpdateTenantContractDataEntityObject: any = [];
  AccountDropdownEntityObject: any = [];
  TenantDropdownEntityObject: any = [];
  BarCodeDropdownEntityObject: any = [];
  LabelDropdownEntityObject: any = [];
  SaveUpdateQRCodeDataEntityObject: any = [];
  WarehouseDropdownEntityObject: any = [];
  QRCodeListEntityObject: any = [];
  PrintDensityDropdownEntityObject: any = [];
  handleOkModal: () => void;
  handleCancelModal: MouseEventHandler<HTMLElement> | undefined;
  UserInfo: UserInfoEntity;
  handleOk: () => void;
  handleCancel: MouseEventHandler<HTMLElement> | undefined;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.DropdownServiceobj = new CommonAutoCompleteServices();
    this.TenantRegistrationServiceObj = new TenantRegistrationService();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      AccountDropdownData: [],
      BusinessTypeDropdownData: [],
      CountryDropdownData: [],
      CurrencyDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      BillTypeDropdownData: [],
      BI_CountryDropdownData: [],
      BI_CurrencyDropdownData: [],
      BI_StateDropdownData: [],
      BI_CityDropdownData: [],
      BI_ZipDropdownData: [],
      selectedKey: 0,
      TenantList_Data: [],
      TenantHeaderData: [],
      TenantBillingInfoData: [],
      WHDropdownData: [],
      QRTenantDropdownData: [],
      BarCodeDropdownData: [],
      LBDropdownData: [],
      PrintDensityDropdownData: [],
      AccountID: 0,
      Account: "", //this.UserInfo.Account,
      TenantID: 0,
      TenantName: "",
      TenantRegistrationNo: "",
      CompanyDBA: "",
      Website: "",
      PCPFirstName: "",
      PCPLastName: "",
      Isdeleted: 0,
      PCPEmail: "",
      BillTypeID: 0,
      BillName: "",
      BusinessTypeID: 0,
      BusinessType: "",
      CountryMasterID: 0,
      CountryName: "",
      CurrencyID: 0,
      Currency: "",
      Phone1: "",
      Phone2: "",
      Mobile: "",
      Fax: "",
      Address1: "",
      Address2: "",
      EMail: "",
      CityMasterID: 0,
      City: "",
      StateMasterID: 0,
      State: "",
      ZipCodeID: 0,
      ZIP: "",
      IsInsurance: 0,
      IsActive: 1,
      IsTaxApplicable: 0,
      Invoice: 0,
      GSTNumber: "",
      CustomerSince: "",
      CreatedOn: "",
      IsSameAddress: 0,
      ContractExpiredOn: "",
      WHCode: "",
      ActiveContracts: "",
      EffectiveFrom: "",
      EffectiveTo: "",
      ContractExpires: 0,
      Latitude: "",
      Longitude: "",
      OrderEffectiveto: "",

      IsSameAddress_BI: 0,
      CountryMasterID_BI: 0,
      CountryName_BI: "",
      CurrencyID_BI: 0,
      Currency_BI: "",
      StateID_BI: 0,
      State_BI: "",
      CityID_BI: 0,
      City_BI: "",
      ZipCodeId_BI: 0,
      ZIP_BI: "",
      Address1_BI: "",
      Address2_BI: "",
      Phone1_BI: "",
      Phone2_BI: "",
      Mobile_BI: "",
      EMail_BI: "",
      Fax_BI: "",
      Latitude_BI: "",
      Longitude_BI: "",
      BillName_BI: "",
      BillTypeID_BI: 0,
      BillingCountry_BI: "",
      CityMasterID_BI: 0,
      GSTNumber_BI: "",
      IsLocked_BI: 0,
      IsTaxApplicable_BI: 0,
      StateMasterID_BI: 0,
      ZipCodeID_BI: 0,

      TenantActivityRateID: 0,

      loadingModal: false,
      visibleModal: false,
      visible: false,
      M_TenantContractID: 0,
      M_TenantContract: "",
      M_TenantID: 0,
      M_WarehouseID: 0,
      QR_TenantID: 0,
      QR_TenantValue: "",
      M_WHCode: "",
      M_WHName: "",
      M_Warehouse: "",
      M_EffectiveFrom: "",
      M_EffectiveTo: "",
      M_Remarks: "",
      M_IsActive: true,
      M_ResourcePath: "",
      M_ResourcePath1: "",

      UserIDs: "",
      UserIDsA: [],

      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
      spin_loading: false,

      bitecode: '',
      file: [],
      base64URL: "",
      baseURL: "",
      StatebaseURL: "",
      FileName: '',
      filename: '',
      filepath: "",
      ResourcePath: "",
      DeleteConfirmationShow: false,
      DeleteMessage: "",
      DeleteMessageTitle: '',
      URL_TID: this.props.match.params.TID === undefined ? 0 : Number(this.props.match.params.TID),
      Barcode: '',
      LabelType: '',
      LTypeID: '',
      DensityID: 0,
      DensityValue: '',
      PrintDesc: "",
      LTypeID_Value: '0',
      BarcodeTypeID: 0,
      BarcodeType: '',
      LabelTypeID: 0,
      LabelType1: '',
      Width: 0,
      Length: 0,
      ZPLScript: '',
      TenantBarcodeTypeID: 0,
      PriorityLevelValue: '',
      SelectLableType: '',
      PriorityLevel: '',
    };
    this.TR_Contract_Data_columns = [
      { title: `${this.props.t('TenantRegistration.Contract_Name')}`, dataIndex: "TenantContract" },
      { title: `${this.props.t('TenantRegistration.Warehouse_Code')}`, dataIndex: "WHCode" },
      {
        title: `${this.props.t('TenantRegistration.Effective_From')}`, dataIndex: "EffectiveFrom",
        render: (text: any, record: any, index: any) => {
          return (
            <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
          )
        }
      },
      {
        title: `${this.props.t('TenantRegistration.Effective_To')}`, dataIndex: "EffectiveTo",
        render: (text: any, record: any, index: any) => {
          return (
            <span>  {(text === null || text === "" || text === " ") ? '' : DateFormatStoreCreation.DateFormat(text)}</span>
          )
        }
      },
      { title: `${this.props.t('TenantRegistration.Remarks')}`, dataIndex: "Remarks" },
      {
        title: `${this.props.t('TenantRegistration.Active')}`, dataIndex: "IsActive",
        render: (text: any, record: any, index: any) => (
          <span>
            {text === 1 ? `${this.props.t('TenantRegistration.Yes')}` : `${this.props.t('TenantRegistration.No')}`}
          </span>
        ),
      },
      {
        title: `${this.props.t('TenantRegistration.Edit')}`,
        dataIndex: "",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          <span onClick={(event) => this.OpenTenantContractModal(record)}>
            <Tooltip placement="left" title={this.props.t('TenantRegistration.Edit')}>
              <EditOutlined />
            </Tooltip>
          </span>
        ),
      },
      {
        title: <DeleteOutlined onClick={() => this.DeleteUserShow()} />,
        dataIndex: "",
        textAlign: "center",
        align: "center",
        key: "9",
        render: (text: any, record: any, index: any) => (
          <span>
            <Checkbox
              onChange={(event) => this.CheckDeleteUserDetails(event, record)}
            ></Checkbox>
          </span>
        ),
      },
    ];
    this.QR_Code_Data_columns = [
      { title: `${this.props.t('TenantRegistration.Print_Desc')}`, dataIndex: "PrintDesc" },
      { title: `${this.props.t('TenantRegistration.Length_mm')}`, dataIndex: "Length", align: 'right' },
      { title: `${this.props.t('TenantRegistration.Width_mm')}`, dataIndex: "Width", align: 'right' },
      { title: `${this.props.t('TenantRegistration.BarCode_Type')}`, dataIndex: "BarcodeType" },
      { title: `${this.props.t('TenantRegistration.Label_Type')}`, dataIndex: "LabelType" },
      { title: `${this.props.t('TenantRegistration.Print_Density')}`, dataIndex: "DensityValue" },
      {
        title: `${this.props.t('TenantRegistration.Edit')}`,
        dataIndex: "",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          <span onClick={(event) => this.OpenQRCodeModal(record)}>
            <Tooltip placement="left" title={this.props.t('TenantRegistration.Edit')}>
              <EditOutlined />
            </Tooltip>
          </span>
        ),
      },
    ];
    this.handleOk = () => {
      this.setState({
        BarcodeType: "",
        BarcodeTypeID: 0,
        Length: 0,
        Width: 0,
        LabelTypeID: 0,
        LabelType1: "",
        ZPLScript: "",
        DensityValue: "",
        PrintDesc: '',
        DensityID: 0,
        TenantBarcodeTypeID: 0,
        visible: false,
        sticky_show: false
      })
    }
    this.handleCancel = () => {
      this.setState({
        BarcodeType: "",
        BarcodeTypeID: 0,
        Length: 0,
        Width: 0,
        LabelTypeID: 0,
        LabelType1: "",
        ZPLScript: "",
        DensityValue: "",
        PrintDesc: '',
        DensityID: 0,
        TenantBarcodeTypeID: 0,
        visible: false,
        sticky_show: false
      })
    }
    this.TR_Contract_EntityObject = {
      TenantID: this.state.URL_TID,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    this.handleOkModal = () => {
      // const file: any = document.querySelector('.file');
      // file.value = '';
      setTimeout(() => {
        this.setState({ loadingModal: false, visibleModal: false, sticky_show: false });
      }, 3000);
    };
    this.handleCancelModal = () => {
      // const file: any = document.querySelector('.file');
      // file.value = '';
      this.setState({
        visibleModal: false,
        M_EffectiveFrom: "",
        M_EffectiveTo: "",
        M_IsActive: true,
        M_Remarks: "",
        M_ResourcePath: "",
        M_TenantContractID: 0,
        M_TenantContract: "",
        M_TenantID: 0,
        M_WHCode: "",
        M_WHName: "",
        M_WarehouseID: 0,
        sticky_show: false,
      });
    };

  }
  claerDropdownsData = () => {
    this.setState({
      AccountDropdownData: [],
      BusinessTypeDropdownData: [],
      CountryDropdownData: [],
      CurrencyDropdownData: [],
      StateDropdownData: [],
      CityDropdownData: [],
      ZipDropdownData: [],
      BillTypeDropdownData: [],
      BI_CountryDropdownData: [],
      BI_CurrencyDropdownData: [],
      BI_StateDropdownData: [],
      BI_CityDropdownData: [],
      BI_ZipDropdownData: [],
      WHDropdownData: [],
      QRTenantDropdownData: [],
      BarCodeDropdownData: [],
      LBDropdownData: [],
      PrintDensityDropdownData: [],
      sticky_show: false
    });
  }

  AccountAutoComplete = async (prefix: string) => {
    this.setState({ AccountID: 0, AccountDropdownData: [], sticky_show: false });
    this.AccountDropdownEntityObject = {
      Prefix: prefix,
      AccountID: this.UserInfo.AccountID,
    };
    const res: any = await this.DropdownServiceobj.getAccountDropdownService(this.AccountDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].AccountID, value: getData[i].Account });
      }
    }
    this.setState({ AccountDropdownData: tempData });
  };
  onSelectAccount = (data: IKeyValueData[]) => {
    this.setState({ AccountID: data[0].key, Account: data[0].value, AccountDropdownData: [], });
  };
  BusineesTypeAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({
        BusinessTypeID: 0,
        BusinessType: prefix
      });
    }
    this.claerDropdownsData();
    this.BusinessTypesDropdownEntityObject = {
      Prefix: prefix
    };
    const res: any = await this.DropdownServiceobj.getBusinessTypesDropdownService(this.BusinessTypesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].BusinessTypeID,
          value: getData[i].BusinessType,
        });
      }
    }
    this.setState({ BusinessTypeDropdownData: tempData });
  };
  onSelectBusinessType = (data: IKeyValueData[]) => {
    this.setState({
      BusinessTypeID: data[0].key,
      BusinessType: data[0].value
    });
    this.claerDropdownsData();
  };
  CountriesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CountryMasterID: 0,
        CountryName: "",
        Currency: "",
        State: "",
        City: "",
        ZIP: "",
      });
    }
    this.claerDropdownsData();

    this.CountriesDropdownEntityObject = {
      Prefix: prefix,
      CountryID: 0,
    };
    const res: any = await this.DropdownServiceobj.GetCountriesService(this.CountriesDropdownEntityObject);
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
    this.claerDropdownsData();
  };
  CountriesAutoComplete_BI = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CountryMasterID_BI: 0,
        BillingCountry_BI: "",
        CurrencyID_BI: 0,
        Currency_BI: "",
        State_BI: "",
        StateID_BI: 0,
        City_BI: "",
        CityID_BI: 0,
        ZIP_BI: "",
        ZipCodeID_BI: 0,
        ZipCodeId_BI: 0
      });
    }
    this.claerDropdownsData();
    this.CountriesDropdownEntityObject = {
      Prefix: prefix,
      CountryID: 0,
    };
    const res: any = await this.DropdownServiceobj.GetCountriesService(
      this.CountriesDropdownEntityObject
    );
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
    this.setState({ BI_CountryDropdownData: tempData });
  };
  onSelectCountry_BI = (data: IKeyValueData[]) => {
    this.setState({
      CountryMasterID_BI: data[0].key,
      BillingCountry_BI: data[0].value,
    });
  };
  CurrencyAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ CurrencyID: 0 });
    }
    this.claerDropdownsData();
    this.CurrencyDropdownEntityObject = {
      CountryID: this.state?.CountryMasterID.toString(),
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetCurrencyService(
      this.CurrencyDropdownEntityObject
    );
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
    this.setState({ CurrencyDropdownData: tempData });
  };
  onSelectCurrency = (data: IKeyValueData[]) => {
    this.setState({ CurrencyID: data[0].key, Currency: data[0].value });
    this.claerDropdownsData();
  };
  CurrencyAutoComplete_BI = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CurrencyID_BI: 0
      });
    }
    this.claerDropdownsData();
    this.CurrencyDropdownEntityObject = {
      CountryID: this.state.CountryMasterID_BI.toString(),
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetCurrencyService(
      this.CurrencyDropdownEntityObject
    );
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
    this.setState({ BI_CurrencyDropdownData: tempData });
  };
  onSelectCurrency_BI = (data: IKeyValueData[]) => {
    this.setState({ CurrencyID_BI: data[0].key, Currency_BI: data[0].value });
    this.claerDropdownsData();
  };
  StatesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        StateMasterID: 0,
        State: "",
        City: ""
      });
    }
    this.claerDropdownsData();
    this.StatesDropdownEntityObject = {
      CountryID: this.state.CountryMasterID,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetStatesService(
      this.StatesDropdownEntityObject
    );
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
    this.setState({ StateMasterID: data[0].key, State: data[0].value });
    this.claerDropdownsData();
  };
  StatesAutoComplete_BI = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        StateMasterID_BI: 0,
        State_BI: "",
        CityID_BI: 0,
        CityMasterID_BI: 0,
        City_BI: "",
        ZipCodeID_BI: 0,
        ZipCodeId_BI: 0,
        ZIP_BI: ""
      });
    }
    this.claerDropdownsData();
    this.StatesDropdownEntityObject = {
      CountryID: this.state.CountryMasterID_BI,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetStatesService(
      this.StatesDropdownEntityObject
    );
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
    this.setState({ BI_StateDropdownData: tempData });
  };
  onSelectStates_BI = (data: IKeyValueData[]) => {
    this.setState({ StateMasterID_BI: data[0].key, State_BI: data[0].value });
    this.claerDropdownsData();
  };
  CitiesAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CityMasterID: 0,
        City: "",
        ZIP: ""
      });
    }
    this.claerDropdownsData();

    this.CitiesDropdownEntityObject = {
      StateID: this.state.StateMasterID,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetCitiesService(
      this.CitiesDropdownEntityObject
    );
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
    this.setState({ CityMasterID: data[0].key, City: data[0].value });
    this.claerDropdownsData();
  };
  CitiesAutoComplete_BI = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        CityMasterID_BI: 0,
        City_BI: "",
        ZIP_BI: ""
      });
    }
    this.claerDropdownsData();
    this.CitiesDropdownEntityObject = {
      StateID: this.state.StateMasterID_BI,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetCitiesService(
      this.CitiesDropdownEntityObject
    );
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
    this.setState({ BI_CityDropdownData: tempData });
  };
  onSelectCities_BI = (data: IKeyValueData[]) => {
    this.setState({ CityMasterID_BI: data[0].key, City_BI: data[0].value });
    this.claerDropdownsData();
  };
  ZipAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ ZipCodeID: 0 });
    }
    this.claerDropdownsData();
    this.ZipCodeDropdownEntityObject = {
      CityID: this.state.CityMasterID,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetZonesService(
      this.ZipCodeDropdownEntityObject
    );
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
    this.setState({ ZipCodeID: data[0].key, ZIP: data[0].value });
    this.claerDropdownsData();
  };
  ZipAutoComplete_BI = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        ZipCodeID_BI: 0,
        ZIP_BI: ""
      });
    }
    this.claerDropdownsData();
    this.ZipCodeDropdownEntityObject = {
      CityID: this.state.CityMasterID_BI,
      Prefix: prefix,
    };
    const res: any = await this.DropdownServiceobj.GetZonesService(
      this.ZipCodeDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].ZipCodeID, value: getData[i].ZipCode });
      }
    }
    this.setState({ BI_ZipDropdownData: tempData });
  };
  onSelectZip_BI = (data: IKeyValueData[]) => {
    this.setState({ ZipCodeID_BI: data[0].key, ZIP_BI: data[0].value });
    this.claerDropdownsData();
  };
  BillTypeAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({
        BillTypeID_BI: 0,
        BillName_BI: ""
      });
    }
    this.claerDropdownsData();
    this.BillTypesDropdownEntityObject = {
      "AccountID": this.UserInfo.AccountID
    };
    const res: any = await this.DropdownServiceobj.getBillTypesDropdownService(this.BillTypesDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].BillTypeID,
          value: getData[i].BillName,
        });
      }
    }
    this.setState({ BillTypeDropdownData: tempData });
  };
  onSelectBillType = (data: IKeyValueData[]) => {
    this.setState({
      BillTypeID_BI: data[0].key,
      BillName_BI: data[0].value
    });
    this.claerDropdownsData();
  };
  WHAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        M_WarehouseID: 0,
        M_Warehouse: ""
      });
    }
    this.claerDropdownsData();
    this.WarehouseDropdownEntityObject = {
      "prefix": prefix,
      "UserID": this.UserInfo.UserID,
    };
    const res: any = await this.DropdownServiceobj.GetWHDropdown_UserDropdownService(
      this.WarehouseDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].WarehouseID,
          value: getData[i].WHCode,
        });
      }
    }
    this.setState({ WHDropdownData: tempData });
  };
  onSelectWH = (data: IKeyValueData[]) => {
    this.setState({ M_WarehouseID: data[0].key, M_Warehouse: data[0].value });
    this.claerDropdownsData();
  };
  BarCodeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        BarcodeTypeID: 0,
        BarcodeType: ""
      });
    }
    this.claerDropdownsData();
    this.BarCodeDropdownEntityObject = {
      "ActionType": 1
    };
    const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
      this.BarCodeDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].BarcodeTypeID,
          value: getData[i].BarcodeType,
        });
      }
    }
    this.setState({ BarCodeDropdownData: tempData });
  };
  onSelectBarCode = (data: IKeyValueData[]) => {
    this.setState({ BarcodeTypeID: data[0].key, BarcodeType: data[0].value });
    this.claerDropdownsData();
  };
  LBAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        LabelTypeID: 0,
        LabelType1: ""
      });
    }
    this.claerDropdownsData();
    this.LabelDropdownEntityObject = {
      "ActionType": 2
    };
    const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
      this.LabelDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].LabelTypeID,
          value: getData[i].LabelType,
        });
      }
    }
    this.setState({ LBDropdownData: tempData });
  };
  onSelectLabel = (data: IKeyValueData[]) => {
    this.setState({ LabelTypeID: data[0].key, LabelType1: data[0].value });
    this.claerDropdownsData();
  };
  PrintDensityAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        DensityID: 0,
        DensityValue: ""
      });
    }
    this.claerDropdownsData();
    this.PrintDensityDropdownEntityObject = {
      "ActionType": 3
    };
    const res: any = await this.DropdownServiceobj.getBarCodeLabelDropdownService(
      this.PrintDensityDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].TenantBarcodeTypeID,
          value: getData[i].dpivalue,
        });
      }
    }
    this.setState({ PrintDensityDropdownData: tempData });
  };
  onSelectPrintDensity = (data: IKeyValueData[]) => {
    this.setState({ DensityID: data[0].key, DensityValue: data[0].value });
    this.claerDropdownsData();
  };
  onChangeCheckBox = (e: any) => {
    var check = e.target.checked === true ? 1 : 0;
    this.setState({
      ...this.state,
      [e.target.name]: check,
      sticky_show: false,
    });
  };
  onChangeSameasAbove = (e: any) => {
    var check = e.target.checked;
    if (check) {
      this.setState({
        TenantBillingInfoData: this.state.TenantHeaderData,
        IsSameAddress: check === true ? 1 : 0,
        IsSameAddress_BI: check === true ? 1 : 0,
        CountryMasterID_BI: this.state.CountryMasterID,
        BillingCountry_BI: this.state.CountryName,
        CurrencyID_BI: this.state.CurrencyID,
        Currency_BI: this.state.Currency,
        StateMasterID_BI: this.state.StateMasterID,
        State_BI: this.state.State,
        City_BI: this.state.City,
        CityMasterID_BI: this.state.CityMasterID,
        ZipCodeID_BI: this.state.ZipCodeID,
        ZIP_BI: this.state.ZIP,
        Address1_BI: this.state.Address1,
        Address2_BI: this.state.Address2,
        Phone1_BI: this.state.Phone1,
        Phone2_BI: this.state.Phone2,
        Mobile_BI: this.state.Mobile,
        EMail_BI: this.state.EMail,
        Latitude_BI: this.state.Latitude,
        Longitude_BI: this.state.Longitude,
      });
    } else {
      this.setState({
        IsSameAddress: 0,
        IsSameAddress_BI: 0,
        CountryMasterID_BI: 0,
        BillingCountry_BI: "",
        CurrencyID_BI: 0,
        Currency_BI: "",
        StateMasterID_BI: 0,
        State_BI: "",
        City_BI: "",
        CityMasterID_BI: 0,
        ZipCodeID_BI: 0,
        ZIP_BI: "",
        Address1_BI: "",
        Address2_BI: "",
        Phone1_BI: "",
        Phone2_BI: "",
        Mobile_BI: "",
        Fax_BI: "",
        EMail_BI: "",
        Latitude_BI: "",
        Longitude_BI: "",
      });
    }
  };
  stickyText(show: boolean, type: string, title: string, message: string) {
    this.setState({
      sticky_show: show,
      sticky_type: type,
      sticky_title: title,
      sticky_message: message,
    });
    return false;
  }
  getDataFromSticky(val: boolean) {
    this.setState({ sticky_show: val });
  }
  SaveUpdateTenantDetsils = async () => {
    if (this.state.TenantName === null || this.state.TenantName === undefined || this.state.TenantName === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Tenant')}`);
      return false;
    }
    if (this.state.CompanyDBA === null || this.state.CompanyDBA === undefined || this.state.CompanyDBA === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Tenant_Code')}`);
      return false;
    }
    else {
      if (this.state.CompanyDBA.length <= 2) {
        this.stickyText(true, 'error', 'Error', `${this.props.t('TenantRegistration_StickyMsg.Tenant_Code_should_be_min_3_characters')}`);
        return false;
      }
    }
    if (this.state.TenantRegistrationNo === null || this.state.TenantRegistrationNo === undefined || this.state.TenantRegistrationNo === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Tenant_Registration_No')}`);
      return false;
    }
    if (this.state.EMail === null || this.state.EMail === undefined || this.state.EMail === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_enter_company_Email')}`);
      return false;
    }
    if (this.state.EMail !== "") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(this.state.EMail)) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_enter_valid_company_email')}`);
        return false;
      }
    }
    if (this.state.BusinessTypeID === null || this.state.BusinessTypeID === undefined || this.state.BusinessTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Business_Type')}`);
      return false;
    }
    if (this.state.CountryMasterID === null || this.state.CountryMasterID === undefined || this.state.CountryMasterID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Country')}`);
      return false;
    }
    if (this.state.CurrencyID === null || this.state.CurrencyID === undefined || this.state.CurrencyID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Currency')}`);
      return false;
    }
    if (this.state.StateMasterID === null || this.state.StateMasterID === undefined || this.state.StateMasterID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_State')}`);
      return false;
    }
    if (this.state.CityMasterID === null || this.state.CityMasterID === undefined || this.state.CityMasterID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_City')}`);
      return false;
    }
    if (this.state.ZIP === null || this.state.ZIP === undefined || this.state.ZIP === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Zip_Code')}`);
      return false;
    }
    if (this.state.Mobile === null || this.state.Mobile === undefined || this.state.Mobile === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Mobile_No')}`);
      return false;
    }
    if (this.state.Mobile.length < 5) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Mobile_Number')}`);
      return false;
    }
    if (this.state?.Phone1) {
      if (this.state?.Phone1.length > 0 && this.state.Phone1?.length < 5) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Phone_Number_1')}`);
        return false;
      }
    }
    if (this.state?.Phone2) {
      if (this.state?.Phone2.length > 0 && this.state?.Phone2.length < 5) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Phone_Number_2')}`);
        return false;
      }
    }
    if (this.state.Address1 === null || this.state.Address1 === undefined || this.state.Address1 === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Address_Line_1')}`);
      return false;
    }
    if (this.state.BillName_BI === null || this.state.BillName_BI === undefined || this.state.BillName_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Bill_Type')}`);
      return false;
    }
    if (this.state.CountryMasterID_BI === null || this.state.CountryMasterID_BI === undefined || this.state.CountryMasterID_BI === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Country')}`);
      return false;
    }
    if (this.state.CurrencyID_BI === null || this.state.CurrencyID_BI === undefined || this.state.CurrencyID_BI === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Currency')}`);
      return false;
    }
    if (this.state.State_BI === null || this.state.State_BI === undefined || this.state.State_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_State')}`);
      return false;
    }
    if (this.state.CityMasterID_BI === null || this.state.CityMasterID_BI === undefined || this.state.CityMasterID_BI === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_City')}`);
      return false;
    }
    if (this.state.ZIP_BI === null || this.state.ZIP_BI === undefined || this.state.ZIP_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Zip_Code')}`);
      return false;
    }
    if (this.state.EMail_BI === null || this.state.EMail_BI === undefined || this.state.EMail_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Email')}`);
      return false;
    }
    if (this.state.EMail_BI !== "") {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(this.state.EMail_BI)) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_enter_valid_email')}`);
        return false;
      }
    }
    if (this.state.Mobile_BI === null || this.state.Mobile_BI === undefined || this.state.Mobile_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Mobile_No')}`);
      return false;
    }
    if (this.state.Mobile_BI.length < 5) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Mobile_Number_in_Billing_Information')}`);
      return false;
    }
    if (this.state.Phone1_BI) {
      if (this.state.Phone1_BI.length > 0 && this.state.Phone1_BI.length < 5) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Phone_Number_1_in_Billing_Information')}`);
        return false;
      }
    }
    if (this.state.Phone2_BI) {
      if (this.state.Phone2_BI.length > 0 && this.state.Phone2_BI.length < 5) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_valid_Phone_Number_2_in_Billing_Information')}`);
        return false;
      }
    }
    if (this.state.Address1_BI === null || this.state.Address1_BI === undefined || this.state.Address1_BI === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Address_Line_1')}`);
      return false;
    }
    this.SaveUpdateTenantDetsilsEntityObject = {
      AccountID: this.state.AccountID,
      TenantID: this.state.URL_TID,
      TenantName: this.state?.TenantName?.trim() ?? '',
      TenantCode: this.state?.CompanyDBA?.trim() ?? '',
      TenantRegistrationNo: this.state?.TenantRegistrationNo?.trim() ?? '',
      PCPFirstName: this.state?.PCPFirstName?.trim() ?? '',
      PCPLastName: this.state?.PCPLastName?.trim() ?? '',
      Website: this.state?.Website?.trim() ?? '',
      PCPContactNo: "",
      PCPEmail: this.state?.PCPEmail?.trim() ?? '',
      IsInsurance: this.state.IsInsurance,
      IsActive: this.state.IsActive,
      CreatedBy: this.UserInfo.UserID,
      GSTNumber: this.state.GSTNumber,
      BusinessTypeID: this.state.BusinessTypeID,

      Address1_CI: this.state?.Address1?.trim() ?? '',
      Address2_CI: this.state?.Address2?.trim() ?? '',
      EMail_CI: this.state?.EMail?.trim() ?? '',
      CountryMasterID_CI: this.state.CountryMasterID,
      CurrencyID_CI: this.state.CurrencyID,
      State_CI: this.state.State,
      City_CI: this.state.City,
      ZipCodeId_CI: this.state.ZipCodeID,
      ZIP_CI: this.state.ZIP,
      Phone1_CI: this.state.Phone1 ?? '',
      Phone2_CI: this.state.Phone2 ?? '',
      Mobile_CI: this.state.Mobile ?? '',
      Fax_CI: "",
      Latitude_CI: this.state.Latitude === null ? "" : this.state?.Latitude?.trim() ?? '',
      Longitude_CI: this.state.Longitude === null ? "" : this.state?.Longitude?.trim() ?? '',

      IsSameAddress_CI: this.state.IsSameAddress,
      IsSameAddress_BI: this.state.IsSameAddress_BI,

      Invoice: this.state.Invoice, ///////////////////////////
      IsTaxApplicable: this.state.IsTaxApplicable, // === true ? 1 :0,//////////////////

      BillTypeID: this.state.BillTypeID_BI,
      BillName: this.state?.BillName_BI?.trim() ?? '',
      Address1_BI: this.state?.Address1_BI?.trim() ?? '',
      Address2_BI: this.state?.Address2_BI?.trim() ?? '',
      CountryMasterID_BI: this.state.CountryMasterID_BI,
      CurrencyID_BI: this.state.CurrencyID_BI,
      State_BI: this.state.State_BI,
      City_BI: this.state.City_BI,
      ZipCodeId_BI: this.state.ZipCodeID_BI,
      ZIP_BI: this.state.ZIP_BI,
      Latitude_BI: this.state.Latitude_BI === null ? "" : this.state?.Latitude_BI?.trim() ?? '',
      Longitude_BI: this.state.Longitude_BI === null ? "" : this.state?.Longitude_BI?.trim() ?? '',
      Phone1_BI: this.state.Phone1_BI ?? '',
      Phone2_BI: this.state.Phone2_BI ?? '',
      Mobile_BI: this.state.Mobile_BI ?? '',
      EMail_BI: this.state?.EMail_BI?.trim() ?? '',

      Fax_BI: "",
      TenantActivityRateID: this.state.TenantActivityRateID, ////////////////////////
      //"InvoiceFrom": FromDate,
      //"InvoiceTo": ToDate, //////////////
      Active: this.state.IsActive,
      Tid: 0, /////
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };

    const res: any = await this.TenantRegistrationServiceObj.SaveUpdateTenantRegistrationService(this.SaveUpdateTenantDetsilsEntityObject);
    if (res.status === 200) {
      var getData = [];
      getData = JSON.parse(res.data.result);
      var TenantID = getData?.Table1?.[0]?.N;
      var ID = Number(getData?.Table?.[0]?.N);
      if (ID === 1) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Tenant_Name_Already_Exists')}`);
        return false;
      }
      if (ID === 2) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Tenant_Code_Already_Exists')}`);
        return false;
      }
      if (ID === 3) {
        this.stickyText(true, "success", "Success", `${this.props.t('TenantRegistration_StickyMsg.Tenant_Created_Successfully')}`);
        setTimeout(() => { this.props.history.push(`${`./TenantDetails`}/${TenantID}`) }, 1000)
        //this.componentDidMount();
      }
      else if (ID === 4) {
        this.stickyText(true, "success", "Success", `${this.props.t('TenantRegistration_StickyMsg.Tenant_Updated_Successfully')}`);
        setTimeout(() => {
          this.componentDidMount();
        },2000)
      }
      else if (ID === 5) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Error_while_Creation')}`);
      }
      else if (ID === 6) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Tenant_Contract_Already_Exists')}`);
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Error_while_Creation')}`);
      }
    }
  };
  OpenTenantContractModal = (record: any) => {
    if (record.TenantContractID) {
      this.setState({
        M_EffectiveFrom: record.EffectiveFrom,
        M_EffectiveTo: record.EffectiveTo,
        M_IsActive: record.IsActive,
        M_Remarks: record.Remarks,
        M_ResourcePath: record.ResourcePath,
        M_ResourcePath1: record.ResourcePath1,
        M_TenantContract: record.TenantContract,
        M_TenantContractID: record.TenantContractID,
        M_TenantID: record.TenantID,
        M_WHCode: record.WHCode,
        M_Warehouse: record.WHName,
        M_WarehouseID: record.WarehouseID,
        visibleModal: true,
        sticky_show: false,
      });
    }
    else {
      // const file: any = document.querySelector('.file');
      // if (file !== null) {
      //   file.value = '';
      // }

      this.setState({
        M_EffectiveFrom: "",
        M_EffectiveTo: "",
        M_IsActive: true,
        M_Remarks: "",
        M_ResourcePath1: "",
        M_TenantID: 0,
        M_TenantContract: "",
        M_WHCode: "",
        M_WHName: "",
        M_WarehouseID: 0,
        M_Warehouse: "",
        FileName: "",
        bitecode: "",
        filepath: "",
        file: [],
        visibleModal: true,
        sticky_show: false,
      });
    }
  };

  SaveUpdateTenantContractData = async () => {
    if (this.state.M_TenantContract === undefined || this.state.M_TenantContract === null || this.state.M_TenantContract === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Tenant_Contract_Name')}`);
      return false;
    }
    if (this.state.M_WarehouseID === undefined || this.state.M_WarehouseID === null || this.state.M_WarehouseID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Warehouse')}`);
      return false;
    }
    if (this.state.M_EffectiveFrom === undefined || this.state.M_EffectiveFrom === null || this.state.M_EffectiveFrom === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Effective_From')}`);
      return false;
    }
    if (this.state.M_EffectiveTo === undefined || this.state.M_EffectiveTo === null || this.state.M_EffectiveTo === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Effective_To')}`);
      return false;
    }
    const M_EffectiveFrom = new Date(this.state.M_EffectiveFrom);
    const M_EffectiveTo = new Date(this.state.M_EffectiveTo);
    if (M_EffectiveFrom > M_EffectiveTo) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_enter_valid_Effective_From_and_Effective_To')}`);
      return false;
    }
    this.SaveUpdateTenantContractDataEntityObject = {
      TenantContractID: this.state.M_TenantContractID,
      TenantContract: this.state.M_TenantContract.trim(),
      EffectiveFrom: this.state.M_EffectiveFrom,
      EffectiveTo: this.state.M_EffectiveTo,
      TenantID: this.state.URL_TID,
      IsActive: this.state.M_IsActive === true ? 1 : this.state.M_IsActive,// ===true? 1 :0,
      // ResourcePath: "",
      Remarks: this.state.M_Remarks.trim(),
      WarehouseID: this.state.M_WarehouseID,
      SpaceRental: 0, /////////////////////////////////
      SquareUnits: 0, ///////////////////////
      CreatedBy: this.UserInfo.UserID,
      bitecode: this.state.bitecode,
      // fileName: this.state.bitecode === "" ? this.state.M_ResourcePath : this.state.FileName,
      // Type: "",
      // Extention: "",
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    const res: any = await this.TenantRegistrationServiceObj.SaveUpdateTenantContractService(this.SaveUpdateTenantContractDataEntityObject);
    if (res.status === 200) {
      this.setState({ visibleModal: false });
      var getData = [];
      getData = JSON.parse(res.data.result);
      var TStatus = Number(getData.Table[0]?.TStatus);
      if (TStatus === 0) {
        this.props.history.push("/MasterData/TenantList");
      }
      var ID = Number(getData.Table[0].N);
      if (ID === 1) {
        this.stickyText(true, "success", "Succes", `${this.props.t('TenantRegistration_StickyMsg.Tenant_Contract_Succesfully_created')}`);
      }
      else if (ID === 2) {
        this.stickyText(true, "success", "Success", `${this.props.t('TenantRegistration_StickyMsg.Tenant_Contract_Updated_Successfully')}`);
      }
      else if (ID === 6) {
        this.stickyText(true, "error", "Error", `${this.props.t('TenantRegistration_StickyMsg.Tenant_Contract_Already_Exists')}`);
      }
      else {
        this.stickyText(true, "error", "Error", `${this.props.t('TenantRegistration_StickyMsg.Error_while_Creation')}`);
      }
      this.setState({ M_ResourcePath: '' })
      setTimeout(() => { this.componentDidMount() }, 3000)
    }
  };
  async SaveUpdateQRCodeData() {
    if (this.state.PrintDesc === undefined || this.state.PrintDesc === null || this.state.PrintDesc === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Print_Description')}`);
      return false;
    }
    if (this.state.Length === undefined || this.state.Length === null || this.state.Length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Length')}`);
      return false;
    }
    if (this.state.Width === undefined || this.state.Width === null || this.state.Width === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_Width')}`);
      return false;
    }
    if (this.state.BarcodeTypeID === undefined || this.state.BarcodeTypeID === null || this.state.BarcodeTypeID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Barcode_Type')}`);
      return false;
    }
    if (this.state.LabelType1 === undefined || this.state.LabelType1 === null || this.state.LabelType1 === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Label_Type')}`);
      return false;
    }
    if (this.state.DensityID === undefined || this.state.DensityID === null || this.state.DensityID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Select_Density')}`);
      return false;
    }
    if (this.state.ZPLScript === undefined || this.state.ZPLScript === null || this.state.ZPLScript === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_Enter_ZPL_Script')}`);
      return false;
    }
    this.SaveUpdateQRCodeDataEntityObject = {
      "TenantID": this.state.URL_TID,
      "BarcodeTypeID": this.state.BarcodeTypeID,
      "Length": this.state.Length,
      "Width": this.state.Width,
      "LableType": this.state.LabelType1,
      "DPI": this.state.DensityID,
      "ZPLScript": this.state.ZPLScript.trim(),
      "CreatedBy": this.UserInfo.UserID,
      "ActionType": 0,
      "TenantBarcodeTypeID": this.state.TenantBarcodeTypeID,
      "PrintDesc": this.state.PrintDesc.trim(),
      "WarehouseID": 0
    };
    const res: any = await this.TenantRegistrationServiceObj.SaveQRCodeService(this.SaveUpdateQRCodeDataEntityObject);
    this.setState({ visible: false });
    var getData = JSON.parse(res.data.result);
    var ID = Number(getData[0].N);
    if (res.status === 200) {
      if (ID === 1) {
        this.setState({ visible: false });
        this.stickyText(true, 'success', 'Success', `${this.props.t('TenantRegistration_StickyMsg.QR_Code_Added_Successfully')}`);
        this.componentDidMount();
      }
      if (ID === 2) {
        this.setState({ visible: false });
        this.stickyText(true, 'success', 'Success', `${this.props.t('TenantRegistration_StickyMsg.QR_Code_Update_Successfully')}`);
        this.componentDidMount();
      }
      window.location.reload();
    }
  }

  OpenQRCodeModal = (record: any) => {
    if (record.BarcodeType) {
      this.setState({
        QR_TenantValue: record.TenantName,
        QR_TenantID: record.TenantID,
        BarcodeType: record.BarcodeType,
        BarcodeTypeID: record.BarcodeTypeID,
        Length: record.Length,
        Width: record.Width,
        LabelTypeID: record.LabelTypeID,
        LabelType1: record.LabelType,
        DensityID: record.DpiValue,
        DensityValue: record.DensityValue,
        PrintDesc: record.PrintDesc,
        TenantBarcodeTypeID: record.TenantBarcodeTypeID,
        ZPLScript: record.ZPLScript,
        visible: true,
        sticky_show: false,
      });
    }
    else {
      this.setState({
        BarcodeType: "",
        BarcodeTypeID: 0,
        Length: 0,
        Width: 0,
        LabelTypeID: 0,
        LabelType1: "",
        ZPLScript: "",
        DensityValue: "",
        PrintDesc: '',
        DensityID: 0,
        TenantBarcodeTypeID: 0,
        visible: true,
        sticky_show: false,
      });
    }
  };
  async CheckDeleteUserDetails(e: any, record: any) {
    let ids = this.state.UserIDsA;
    if (e.target.checked) {
      ids.push(record.TenantContractID);
    } else {
      const index = ids.indexOf(record.TenantContractID);
      if (index > -1) {
        ids.splice(index, 1);
      }
    }
    var myVar = ids.join();
    this.setState({ UserIDs: myVar, UserIDsA: ids, sticky_show: false });
  }
  async DeleteUserShow() {
    if (this.state.UserIDs.length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('TenantRegistration_StickyMsg.Please_select_at_least_one')}`);
      return false;
    }
    this.setState({
      // TenantContractIDs: this.state.UserIDs,
      DeleteConfirmationShow: true,
      DeleteMessage: `${this.props.t('TenantRegistration_StickyMsg.Are_you_sure_you_want_to_delete_contract_information')}`
    })
  }
  DeleteUserDetails = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow: false })
    if (deleteconfirmation) {
      let DeleteUserDetailsEntityObject: DeleteUserDetailsEntityObject = {
        TenantContractIDs: this.state.UserIDs,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID
      }
      const res: any = await this.TenantRegistrationServiceObj.DeleteUserDetailsService(DeleteUserDetailsEntityObject);
      if (res.status === 200) {
        var getData = JSON.parse(res.data.result);
        var ID = Number(getData.Table[0].N);
        if (ID === 1) {
          this.stickyText(true, "success", "Success", `${this.props.t('TenantRegistration_StickyMsg.Successfully_Deleted')}`);
        }
        else if (ID === 2) {
          this.stickyText(true, 'error', 'Error', `${this.props.t('TenantRegistration_StickyMsg.Could_not_Delete_this_Tenant_Contract_Information_as_it_is_mapped_to_Supplier')}`);
        }
        this.componentDidMount();
      }
    }
  }


  public handleChange = (e: any) => {
    ///^\S+@\S+\.\S+$/
    var input = e.target.value.replace(/  +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    if (e.target.name === "TenantCode") {
      const re = /^[A-Za-z ]+$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "TenantName") {
      const re = /^[A-Za-z0-9 ]+$/;
      if (input === "" || (re.test(input))) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "EMail") {
      const re = /^[A-Za-z0-9-!@#$%*?.]+$/;
      if (input === "" || (re.test(input))) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "Phone1" || e.target.name === "Phone2" || e.target.name === "Mobile" || e.target.name === "Mobile_BI" || e.target.name === "Phone1_BI" || e.target.name === "Phone2_BI") {
      const re = /^[+0-9]*$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "GSTNumber") {
      const re = /^[A-Za-z0-9-_]+$/;
      if (e.target.value === "" || re.test(e.target.value)) {
        this.setState({ GSTNumber: input, sticky_show: false });
      }
    }
    else if (e.target.name === "CompanyDBA") {
      const re = /^[A-Za-z0-9]+$/;
      if (e.target.value === "" || re.test(e.target.value)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else if (e.target.name === "Length" || e.target.name === "Width") {
      if (e.target.value === "") {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
      else {
        const re = /^([1-9][0-9]*)$/;
        if (re.test(e.target.value)) {
          this.setState({ ...this.state, [e.target.name]: e.target.value, sticky_show: false });
        }
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
  };
  async componentDidMount() {
    document.title = "FalconWMS - Tenant Registration";
    if (this.state.URL_TID === -1) {
      this.stickyText(true, 'error', 'Error', `${this.props.t('TenantRegistration_StickyMsg.Invalid')}`);
      setTimeout(() => {
        this.RevertBack()
      }, 3000)
      return false;
    }
    this.AccountDropdownEntityObject = {
      AccountID: this.UserInfo.AccountID
    };
    const res: any = await this.DropdownServiceobj.getAccountDropdownService(this.AccountDropdownEntityObject);
    var getData1 = JSON.parse(res.data.result);
    this.setState({
      AccountID: getData1[0].AccountID,
      Account: getData1[0].Account
    });
    if (this.state.URL_TID !== 0) {
      this.TenantListEntityObject = {
        AccountID_New: 0,
        UserTypeID_New: 0,
        UserID_New: 0,
        TenantID: this.state.URL_TID,
        TenantID_New: this.state.URL_TID,
        orderby: 0,
        orderbyText: "",
        searchData: "",
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID
      };
      const getData: any = await TenantRegistrationStoreCreation.getTenantRegistraionStore(this.TenantListEntityObject);
      if (getData[0] === undefined) {
        // setTimeout(() => { this.props.history.push(`${`/MasterData/TenantList`}`) }, 500)
        LoginStoreCreation.ErrorURL(true)
      }
      else {
        var TenantActivityRateID = 0;
        if (getData[2] !== undefined || getData[2].length) {
          TenantActivityRateID = 0//getData[2].TenantActivityRateID;
        }
        this.setState({
          ...getData[0],
          IsSameAddress: getData[0].IsSameAddress === true ? 1 : 0,
          Address1_BI: getData[1].Address1,
          Address2_BI: getData[1].Address2,
          BillName_BI: getData[1].BillName,
          BillTypeID_BI: getData[1].BillTypeID,
          BillingCountry_BI: getData[1].BillingCountry,
          City_BI: getData[1].City,
          CityMasterID_BI: getData[1].CityMasterID,
          CountryMasterID_BI: getData[1].CountryMasterID,
          Currency_BI: getData[1].Currency,
          CurrencyID_BI: getData[1].CurrencyID,
          EMail_BI: getData[1].EMail,
          Fax_BI: getData[1].Fax,
          GSTNumber_BI: getData[1].GSTNumber,
          IsLocked_BI: getData[1].IsLocked,
          //IsInsurance :getData[1].IsInsurance
          IsSameAddress_BI: getData[1].IsSameAddress === true ? 1 : 0,
          IsTaxApplicable_BI: getData[1].IsTaxApplicable,
          Latitude_BI: getData[1].Latitude_BI,
          Longitude_BI: getData[1].Longitude_BI,
          Mobile_BI: getData[1].Mobile,
          Phone1_BI: getData[1].Phone1,
          Phone2_BI: getData[1].Phone2,
          State_BI: getData[1].State,
          StateMasterID_BI: getData[1].StateMasterID,
          ZIP_BI: getData[1].ZIP,
          ZipCodeID_BI: getData[1].ZipCodeID,
          TenantActivityRateID: TenantActivityRateID,
        });
        //this.setState({IsSameAddress: getData[0].IsSameAddress === true ?  1 : 0,})
        TenantRegistrationStoreCreation.getTenantRegistraionContractStore(this.TR_Contract_EntityObject);
      }
    }
    this.QRCodeListEntityObject = {
      "TenantID": this.state.URL_TID,
      "BarcodeTypeID": 0,
      "Length": 0,
      "Width": 0,
      "LableTypeID": 0,
      "DPI": 0,
      "ZPLScript": "",
      "CreatedBy": 0,
      "ActionType": 1,
      "TenantBarcodeTypeID": 0,
    }
    TenantRegistrationStoreCreation.getQRCodeStore(this.QRCodeListEntityObject);
  }
  RevertBack = () => {
    this.props.history.push("/MasterData/TenantList");
  };
  Clear_popup1 = () => {
    this.setState({
      QR_TenantValue: "",
      QR_TenantID: 0,
      BarcodeType: "",
      BarcodeTypeID: 0,
      Length: 0,
      Width: 0,
      LabelTypeID: 0,
      LabelType1: "",
      ZPLScript: "",
      DensityValue: "",
      PrintDesc: '',
      DensityID: 0,
      TenantBarcodeTypeID: 0,
      visible: true,
      sticky_show: false,
    });
  };
  Clear_popup = () => {
    // const file: any = document.querySelector('.file');
    // file.value = '';
    this.setState({
      M_EffectiveFrom: "",
      M_EffectiveTo: "",
      M_IsActive: true,
      M_Remarks: "",
      M_ResourcePath: "",
      M_TenantID: 0,
      M_TenantContract: "",
      M_WHCode: "",
      M_WHName: "",
      M_WarehouseID: 0,
      M_Warehouse: "",
      FileName: "",
      bitecode: "",
      filepath: "",
      file: [],
      visibleModal: true,
      sticky_show: false,
      BarcodeType: "",
      BarcodeTypeID: 0,
      M_ResourcePath1:""
    });
  };

  public render() {
    const { t } = this.props;
    const { visibleModal } = this.state;
    const TenantRegistration = this.state;
    const { TR_Contract_Data } = TenantRegistrationStoreCreation;
    const { QR_Code_Data } = TenantRegistrationStoreCreation;
    return (
      <Spin spinning={this.state.spin_loading}>
        <div>
          <>
            {
              this.state.DeleteConfirmationShow ?
                <DeleteConfirmationComponent
                  display={this.state.DeleteConfirmationShow}
                  DeleteMessageTitle={this.state.DeleteMessageTitle}
                  DeleteMessage={this.state.DeleteMessage}
                  sendData={this.DeleteUserDetails}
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
          <Content style={{ margin: "12px 12px" }}>
            <div className="site-layout-background layout_height">
              <Row>
                <Col span={21}></Col>
                <Col span={3} className="gutter-row button-alignment">
                  <NavLink className="nav-link" exact to="/MasterData/TenantList">
                    <Button>
                      <RollbackOutlined /> {t('TenantRegistration.Back_To_List')}
                    </Button>
                  </NavLink>
                </Col>
              </Row>
              <Collapse defaultActiveKey={["1", "2", "3"]}>
                <Panel header={t('TenantRegistration.Tenant_Information')} key="1">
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
                          disabled={true}
                          key={this.state.Account}
                          label={t('TenantRegistration.Account')}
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
                          name="TenantName"
                          maxLength={150}
                          value={TenantRegistration.TenantName}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Tenant_Name')}</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="CompanyDBA"
                          maxLength={4}
                          value={TenantRegistration.CompanyDBA}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Tenant_Code')}</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="TenantRegistrationNo"
                          maxLength={30}
                          value={TenantRegistration.TenantRegistrationNo}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Tenant_Registration_Number')}</label>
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
                          autoComplete="off"
                          name="Website"
                          maxLength={20}
                          value={TenantRegistration.Website}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Website')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="EMail"
                          maxLength={40}
                          value={TenantRegistration.EMail}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Company_Email')}</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="PCPFirstName"
                          maxLength={150}
                          value={TenantRegistration.PCPFirstName}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.First_Name')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          maxLength={150}
                          name="PCPLastName"
                          value={TenantRegistration.PCPLastName}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Last_Name')}</label>
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="PCPEmail"
                          maxLength={40}
                          value={TenantRegistration.PCPEmail}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.PCP_Email')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.BusinessTypeDropdownData}
                          onValueSelect={this.onSelectBusinessType}
                          defaultValue={TenantRegistration.BusinessType}
                          AutocompleteOnChange={this.BusineesTypeAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.BusinessType}
                          label={t('TenantRegistration.Business_Type')}
                        />
                        <SearchOutlined className="Icon_Align" />
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.CountryDropdownData}
                          onValueSelect={this.onSelectCountry}
                          defaultValue={TenantRegistration.CountryName}
                          AutocompleteOnChange={this.CountriesAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.CountryName}
                          label={t('TenantRegistration.Country_Name')}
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
                          defaultValue={TenantRegistration.Currency}
                          AutocompleteOnChange={this.CurrencyAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.Currency}
                          label={t('TenantRegistration.Currency')}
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
                          options={this.state.StateDropdownData}
                          onValueSelect={this.onSelectStates}
                          defaultValue={TenantRegistration.State}
                          AutocompleteOnChange={this.StatesAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.State}
                          label={t('TenantRegistration.State')}
                        />
                        <SearchOutlined className="Icon_Align" />
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.CityDropdownData}
                          onValueSelect={this.onSelectCities}
                          defaultValue={TenantRegistration.City}
                          AutocompleteOnChange={this.CitiesAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.City}
                          label={t('TenantRegistration.City')}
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
                          defaultValue={TenantRegistration.ZIP}
                          AutocompleteOnChange={this.ZipAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={TenantRegistration.ZIP}
                          label={t('TenantRegistration.Zip_Code')}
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
                          name="Mobile"
                          maxLength={16}
                          value={TenantRegistration.Mobile}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Mobile')}</label>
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
                          autoComplete="off"
                          name="Phone1"
                          maxLength={16}
                          value={TenantRegistration.Phone1}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Phone_1')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="Phone2"
                          maxLength={16}
                          value={TenantRegistration.Phone2}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Phone_2')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="Address1"
                          maxLength={300}
                          value={TenantRegistration.Address1}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Address_Line_1')}</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="Address2"
                          maxLength={300}
                          value={TenantRegistration.Address2}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Address_Line_2')}</label>
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={16}>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="GSTNumber"
                          maxLength={15}
                          value={TenantRegistration.GSTNumber}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Tax_Number')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="Latitude"
                          maxLength={20}
                          value={TenantRegistration.Latitude}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Latitude')}</label>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={6}>
                      <div className="divFlex">
                        <input
                          type="text"
                          required
                          autoComplete="off"
                          name="Longitude"
                          maxLength={20}
                          value={TenantRegistration.Longitude}
                          onChange={this.handleChange}
                        />
                        <label>{t('TenantRegistration.Longitude')}</label>
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={16}>
                    <fieldset className="field">
                      <legend className="legend_style">
                        {t('TenantRegistration.Billing_Information')}
                      </legend>
                      <Row gutter={16}>
                        <Checkbox
                          name="IsSameAddress"
                          onChange={(event) => this.onChangeSameasAbove(event)}
                          checked={
                            this.state.IsSameAddress === 1 ? true : false
                          }
                        >
                          {t('TenantRegistration.Billing_Information')}
                        </Checkbox>
                      </Row>
                      <br />
                      <Row gutter={16}>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <Autocomplete
                              options={this.state.BillTypeDropdownData}
                              onValueSelect={this.onSelectBillType}
                              defaultValue={this.state.BillName_BI}
                              AutocompleteOnChange={this.BillTypeAutoComplete}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.BillName_BI}
                              label={t('TenantRegistration.Bill_Type')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <Autocomplete
                              options={this.state.BI_CountryDropdownData}
                              onValueSelect={this.onSelectCountry_BI}
                              defaultValue={this.state.BillingCountry_BI}
                              AutocompleteOnChange={this.CountriesAutoComplete_BI}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.BillingCountry_BI}
                              label={t('TenantRegistration.Country_Name')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <Autocomplete
                              options={this.state.BI_CurrencyDropdownData}
                              onValueSelect={this.onSelectCurrency_BI}
                              defaultValue={this.state.Currency_BI}
                              AutocompleteOnChange={this.CurrencyAutoComplete_BI}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.Currency_BI}
                              label={t('TenantRegistration.Currency')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <Autocomplete
                              options={this.state.BI_StateDropdownData}
                              onValueSelect={this.onSelectStates_BI}
                              defaultValue={this.state.State_BI}
                              AutocompleteOnChange={this.StatesAutoComplete_BI}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.State_BI}
                              label={t('TenantRegistration.State')}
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
                              options={this.state.BI_CityDropdownData}
                              onValueSelect={this.onSelectCities_BI}
                              defaultValue={this.state.City_BI}
                              AutocompleteOnChange={this.CitiesAutoComplete_BI}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.City_BI}
                              label={t('TenantRegistration.City')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <Autocomplete
                              options={this.state.BI_ZipDropdownData}
                              onValueSelect={this.onSelectZip_BI}
                              defaultValue={this.state.ZIP_BI}
                              AutocompleteOnChange={this.ZipAutoComplete_BI}
                              aPICallRequired={true}
                              PrefixMinLenght={0}
                              key={this.state.ZIP_BI}
                              label={t('TenantRegistration.Zip_Code')}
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
                              name="EMail_BI"
                              maxLength={40}
                              value={this.state.EMail_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Email')}</label>
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Phone1_BI"
                              maxLength={16}
                              value={this.state.Phone1_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Phone_1')}</label>
                          </div>
                        </Col>
                      </Row>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Phone2_BI"
                              maxLength={16}
                              value={this.state.Phone2_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Phone_2')} </label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Mobile_BI"
                              maxLength={16}
                              value={this.state.Mobile_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Mobile')}</label>
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Address1_BI"
                              maxLength={300}
                              value={this.state.Address1_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Address_Line_1')}</label>
                            <span className="required-label"></span>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Address2_BI"
                              maxLength={300}
                              value={this.state.Address2_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Address_Line_2')}</label>
                          </div>
                        </Col>
                      </Row>
                      <Row gutter={16}>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Latitude_BI"
                              maxLength={20}
                              value={this.state.Latitude_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Latitude')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <div className="divFlex">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              name="Longitude_BI"
                              maxLength={20}
                              value={this.state.Longitude_BI}
                              onChange={this.handleChange}
                            />
                            <label>{t('TenantRegistration.Longitude')}</label>
                          </div>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <Checkbox
                            name="IsInsurance"
                            onChange={this.onChangeCheckBox}
                            checked={
                              this.state.IsInsurance === 1 ? true : false
                            }
                          >
                            {t('TenantRegistration.Are_willing_to_accept_the_invoicing_from_the_next_business_hours')}
                          </Checkbox>
                        </Col>
                        <Col className="gutter-row" span={6}>
                          <Checkbox
                            name="IsTaxApplicable"
                            onChange={this.onChangeCheckBox}
                            checked={
                              this.state.IsTaxApplicable === 1 ? true : false
                            }
                          >
                            {t('TenantRegistration.Tax_Applicable')}
                          </Checkbox>
                        </Col>
                      </Row>
                    </fieldset>
                  </Row>
                  <br />
                  <Row gutter={16}>
                    <Col className="gutter-row" span={2}>
                      <Checkbox
                        name="IsActive"
                        onChange={this.onChangeCheckBox}
                        checked={this.state.IsActive === 1 ? true : false}
                      >
                        {t('TenantRegistration.Active')}
                      </Checkbox>
                    </Col>
                    <Col className="gutter-row  button-alignment" span={20}>
                      <div className="btn__align">
                        <Button onClick={() => this.RevertBack()}>
                          {t('TenantRegistration.Cancel')} <CloseOutlined />
                        </Button>
                      </div>
                    </Col>
                    <Col className="gutter-row  button-alignment" span={2}>
                      <div className="btn__align">
                        <Button onClick={() => this.SaveUpdateTenantDetsils()}>
                          {t('TenantRegistration.Save')} <SaveOutlined />
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Panel>
                {this.state.URL_TID !== 0 ? (
                  <Panel header={t('TenantRegistration.Contract_Information')} key="2">
                    <Row gutter={16}>
                      <Col span={18}></Col>
                      <Col span={6} className="gutter-row button-alignment">
                        <Button onClick={this.OpenTenantContractModal}>
                          {t('TenantRegistration.Add_Contract_Information')}
                          <PlusOutlined />
                        </Button>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col span={24}>
                        <Table
                          rowKey="WHCode"
                          columns={this.TR_Contract_Data_columns}
                          dataSource={TR_Contract_Data}
                          pagination={{
                            pageSizeOptions: pageSizeOptions,
                            showSizeChanger: true,
                            defaultPageSize: 25,
                            hideOnSinglePage: TR_Contract_Data !== undefined ? TR_Contract_Data.length <= 25 ? true : false : true
                          }}
                        />
                      </Col>
                    </Row>
                  </Panel>
                ) : null}
                {this.state.URL_TID !== 0 ? (
                  <Panel header={t('TenantRegistration.QR_Code_Labels')} key="3">
                    <Row gutter={16}>
                      <Col span={21}>
                        <h5>{t('TenantRegistration.Generate_ZPL_Script')} <a target="blank" href="http://labelary.com/viewer.html">{t('TenantRegistration.Click_Here')} </a></h5>
                      </Col>
                      <Col span={3} className="gutter-row button-alignment">
                        <Button onClick={this.OpenQRCodeModal}>
                          {t('TenantRegistration.Add')}
                          <PlusOutlined />
                        </Button>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col span={24}>
                        <Table
                          rowKey="TenantBarcodeTypeID"
                          columns={this.QR_Code_Data_columns}
                          dataSource={QR_Code_Data}
                          pagination={{
                            pageSizeOptions: pageSizeOptions,
                            showSizeChanger: true,
                            defaultPageSize: 25,
                            hideOnSinglePage: QR_Code_Data !== undefined ? QR_Code_Data.length <= 25 ? true : false : true
                          }}
                        />
                      </Col>
                    </Row>
                  </Panel>
                ) : null}
              </Collapse>
            </div>
            <Modal
              visible={this.state.visible}
              title={t('TenantRegistration.Add_QR_Code_Labels')}
              onOk={this.handleOk}
              onCancel={this.handleCancel}
              footer={[
                <Button key="back" onClick={this.handleCancel}>
                  {t('TenantRegistration.Close')}<CloseOutlined />
                </Button>,
                <Button key="clear" onClick={this.Clear_popup1}>
                  {t('TenantRegistration.Clear')} <ClearOutlined />
                </Button>,
                <Button
                  key="save"
                  onClick={() => this.SaveUpdateQRCodeData()}
                >
                  {t('TenantRegistration.Save')}<SaveOutlined />
                </Button>,
              ]}
            >
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      name="PrintDesc"
                      maxLength={40}
                      value={this.state.PrintDesc}
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Print_Description')}</label>
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      name="Length"
                      maxLength={4}
                      value={this.state.Length !== 0 ? this.state.Length : ''}
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Length_mm')}</label>
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      name="Width"
                      maxLength={4}
                      value={this.state.Width !== 0 ? this.state.Width : ''}
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Width_mm')}</label>
                    <span className="required-label"></span>
                  </div>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.BarCodeDropdownData}
                      onValueSelect={this.onSelectBarCode}
                      defaultValue={this.state.BarcodeType}
                      AutocompleteOnChange={this.BarCodeAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.BarcodeType}
                      label={t('TenantRegistration.BarCode_Type')}
                    />
                    <span className="required-label"></span>
                    <SearchOutlined className="Icon_Align" />
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.LBDropdownData}
                      onValueSelect={this.onSelectLabel}
                      defaultValue={this.state.LabelType1}
                      AutocompleteOnChange={this.LBAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.LabelType1}
                      label={t('TenantRegistration.Label_Type')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.PrintDensityDropdownData}
                      onValueSelect={this.onSelectPrintDensity}
                      defaultValue={this.state.DensityValue}
                      AutocompleteOnChange={this.PrintDensityAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.DensityValue}
                      label={t('TenantRegistration.Print_Density')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row" span={24} >
                  <div className="divFlex">
                    <TextArea required style={{ height: 190 }}
                      name="ZPLScript"
                      value={this.state.ZPLScript}
                      maxLength={15000}
                      autoComplete="off"
                      onChange={this.handleChange}
                      rows={4}
                      placeholder={t('TenantRegistration.ZPL_Script')}
                    />
                    <span className="required-label"></span>
                  </div>
                </Col>
              </Row>
            </Modal>
            <Modal
              visible={visibleModal}
              title={t('TenantRegistration.Add_Contract_Information')}
              onOk={this.handleOkModal}
              onCancel={this.handleCancelModal}
              className='AddContractInformationModal'
              footer={[
                <Button key="back" onClick={this.handleCancelModal}>
                  {t('TenantRegistration.Close')}<CloseOutlined />
                </Button>,
                <Button key="clear" onClick={this.Clear_popup}>
                  {t('TenantRegistration.Clear')} <ClearOutlined />
                </Button>,
                <Button
                  key="save"
                  onClick={() => this.SaveUpdateTenantContractData()}
                >
                  {t('TenantRegistration.Save')}<SaveOutlined />
                </Button>,
              ]}
            >
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      name="M_TenantContract"
                      maxLength={20}
                      value={this.state.M_TenantContract}
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Contract_Name')}</label>
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.WHDropdownData}
                      onValueSelect={this.onSelectWH}
                      defaultValue={this.state.M_Warehouse}
                      AutocompleteOnChange={this.WHAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.M_Warehouse}
                      label={t('TenantRegistration.Warehouse')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="date"
                      autoComplete="off"
                      maxLength={20}
                      max={this.state.M_EffectiveTo}
                      name="M_EffectiveFrom"
                      value={
                        this.state.M_EffectiveFrom !== "Invalid date" ||
                          this.state.M_EffectiveFrom !== null
                          ? moment(this.state.M_EffectiveFrom).format(
                            "YYYY-MM-DD"
                          )
                          : ""
                      }
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Effective_From')}</label>
                    <CalendarOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="date"
                      autoComplete="off"
                      maxLength={20}
                      name="M_EffectiveTo"
                      min={this.state.M_EffectiveFrom}
                      value={
                        this.state.M_EffectiveTo !== "Invalid date" ||
                          this.state.M_EffectiveTo !== null
                          ? moment(this.state.M_EffectiveTo).format(
                            "YYYY-MM-DD"
                          )
                          : ""
                      }
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Effective_To')}</label>
                    <CalendarOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      name="M_Remarks"
                      maxLength={20}
                      value={this.state.M_Remarks}
                      onChange={this.handleChange}
                    />
                    <label>{t('TenantRegistration.Remarks')}</label>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <Checkbox
                    name="M_IsActive"
                    onChange={this.onChangeCheckBox}
                    checked={this.state.M_IsActive}
                  >
                    {t('TenantRegistration.Active')}
                  </Checkbox>
                </Col>
              </Row>
            </Modal>
          </Content>
        </div>
      </Spin>
    );
  }
}

export default withTranslation()(TenantRegistration)