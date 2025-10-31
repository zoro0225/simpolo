import { Layout, Row, Col, Button, Table, Collapse, Card, Checkbox, Tooltip } from 'antd';
import { SaveOutlined, SearchOutlined, CalendarOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import { observer } from 'mobx-react';
import React from 'react';
import Autocomplete from '../../../common/AutoComplete/MerlinAutoComplete';
import { GoodsInService } from './GoodsInService.service';
import { LoginStoreCreation } from '../../General/Login/LoginStore.store';
import { GoodsInStoreCreation } from './GoodsInStore.store';
import StickyText from '../../../common/StickyText/StickyText';
import { DeleteOutlined, RollbackOutlined } from '@ant-design/icons';
import moment from 'moment';
import { UserInfoEntity } from '../../General/Login/LoginUtils';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from '../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service';
const { Panel } = Collapse;
const { Content } = Layout;

export interface IKeyValueData {
  key: number,
  value: string
}

export interface IGoodsIn {
  LocationDropdownData: IKeyValueData[],
  PalletDropdownData: IKeyValueData[],
  StorageDropdownData: IKeyValueData[],
  SkipLocationDropdownData: IKeyValueData[],
  VehicleDropdownData: IKeyValueData[],
  name: string,
  TenantName: string,
  MaterialMasterID: number,
  Code: string,
  Mcode: string,
  InboundID: number,
  StoreRefNo: string,
  LocationID: number,
  Location: string,
  CartonID: number,
  CartonCode: string,
  Id: number,
  //Code: string,
  ReasonID: number,
  Reason: string,
  InboundDockID: number,
  VehicleRegNo: string,
  Remarks: string,
  Quantity: number,
  BatchNo: string,
  MfgDate: string,
  ExpDate: string,
  MRP: number,
  SerialNo: string,
  ProjectRefNo: string,
  SuggestedQty: number,
  BuoMQty: string,
  SuggestedPutawayID: number;
  DocQty: number;
  SelectedRow: any;
  SupplierInvoiceID: number;
  PODetailsID: number
  POHeaderID: number;
  HUNo: number;
  HUSize: number;
  LineNumber: number;
  sticky_show: boolean,
  sticky_message: string,
  sticky_type: string,
  sticky_title: string,
  ReceivedQuantity: number,
  SuggestedPendingQty: number,
  selectedRowKeys: any,
  CheckedList: any,
  InvoiceNumber: string,
  PONumber: string,
  SYS_SlocID: number,
  SLocation: string;
}

@observer
class GoodsIn extends React.Component<any, IGoodsIn>{
  GoodsInServiceObj: GoodsInService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  GoodsIn_Columns: any = [];
  PutAway_Columns: any = [];
  TenantEntityObject: any = [];
  StoreNumbersEntityObject: any = [];
  SKUEntityObject: any = [];
  SuggestedListEntityObject: any = [];
  ReceivePutAwayListEntityObject: any = [];
  DeletePutwayListEntityObject: any = []
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    this.GoodsInServiceObj = new GoodsInService();
    this.handleChange = this.handleChange.bind(this);
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      name: '',
      TenantName: '',
      MaterialMasterID: 0,
      Code: '',
      Mcode: '',
      InboundID: 0,
      StoreRefNo: '',
      LocationID: 0,
      Location: '',
      CartonID: 0,
      CartonCode: '',
      Id: 0,
      ReasonID: 0,
      Reason: '',
      InboundDockID: 0,
      VehicleRegNo: '',
      Remarks: '',
      Quantity: 0,
      BatchNo: '',
      MfgDate: '',
      ExpDate: '',
      MRP: 0,
      SerialNo: '',
      ProjectRefNo: '',
      SuggestedQty: 0,
      BuoMQty: '',
      DocQty: 0,
      SuggestedPutawayID: 0,
      ReceivedQuantity: 0,
      SelectedRow: [],
      SupplierInvoiceID: 0,
      PODetailsID: 0,
      POHeaderID: 0,
      HUNo: 0,
      HUSize: 0,
      LineNumber: 0,
      sticky_show: true,
      sticky_message: '',
      sticky_type: '',
      sticky_title: '',
      SYS_SlocID: 0,
      SuggestedPendingQty: 0,
      selectedRowKeys: [],
      CheckedList: [],
      InvoiceNumber: '',
      PONumber: '',
      SLocation: "",
      LocationDropdownData: [],
      PalletDropdownData: [],
      StorageDropdownData: [],
      SkipLocationDropdownData: [],
      VehicleDropdownData: []
    }

    this.GoodsIn_Columns = [
      { key: "1", title: `${this.props.t('GoodsIn.S_No')}`, dataIndex: 'SNO', render: (text: any, record: any, index: any) => (index + 1) },
      { key: "2", title: `${this.props.t('GoodsIn.PO_NO')}`, dataIndex: 'PONumber' },
      { key: "3", title: `${this.props.t('GoodsIn.Invoice_No')}`, dataIndex: 'InvoiceNumber' },
      { key: "4", title: `${this.props.t('GoodsIn.Suggested_Location')}`, dataIndex: 'Location' },
      { key: "5", title: `${this.props.t('GoodsIn.Invoice_Qty')}`, dataIndex: 'SuggestedQty', align: 'right' },
      { key: "6", title: `${this.props.t('GoodsIn.Received_Qty')}`, dataIndex: 'ReceivedQuantity', align: 'right' },
      { key: "7", title: `${this.props.t('GoodsIn.Batch_No')}`, dataIndex: 'BatchNo' },
      { key: "8", title: `${this.props.t('GoodsIn.Mfg_Date')}`, dataIndex: 'MfgDate' },
      { key: "9", title: `${this.props.t('GoodsIn.Exp_Date')}`, dataIndex: 'ExpDate' },
      { key: "10", title: `${this.props.t('GoodsIn.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
      { key: "11", title: `${this.props.t('GoodsIn.Serial_No')}`, dataIndex: 'SerialNo' },
      { key: "13", title: `${this.props.t('GoodsIn.MRP')}`, dataIndex: 'MRP', align: 'right' },
      {
        key: "12", title: <Tooltip title={this.props.t('GoodsIn.HU_No_HU_Size')}>{this.props.t('GoodsIn.HU')}</Tooltip>, dataIndex: '', align: 'right',
        render: (text: any, record: any, index: any) => {
          return (
            <span> {`${record.HUNo === null ? 0 : record.HUNo} / ${record.HUSize === null ? 0 : record.HUSize} `}</span>
          );
        },
      },

    ]
    this.PutAway_Columns = [
      { key: "2", title: `${this.props.t('GoodsIn.Pallet')}`, dataIndex: 'CartonCode', render: (text: any, record: any, index: any) => text?.toString() },
      { key: "3", title: `${this.props.t('GoodsIn.Location')}`, dataIndex: 'Location' },
      { key: "4", title: `${this.props.t('GoodsIn.Storage_Location')}`, dataIndex: 'StorageLocation' },
      { key: "5", title: `${this.props.t('GoodsIn.Quantity')}`, dataIndex: 'Quantity', align: 'right' },
      { key: "6", title: `${this.props.t('GoodsIn.Mfg_Date')}`, dataIndex: 'MfgDate' },
      { key: "7", title: `${this.props.t('GoodsIn.Exp_Date')}`, dataIndex: 'ExpDate' },
      { key: "7", title: `${this.props.t('GoodsIn.Proj_Ref_No')}`, dataIndex: 'ProjectRefNo' },
      { key: "8", title: `${this.props.t('GoodsIn.Batch_No')}`, dataIndex: 'BatchNo' },
      { key: "11", title: `${this.props.t('GoodsIn.Serial_No')}`, dataIndex: 'SerialNo' },
      {
        title: <Tooltip placement="left" title="Delete">
          <DeleteOutlined onClick={() => this.DeletePutawayList()} /></Tooltip>,
        dataIndex: '',
        textAlign: 'center',
        render: (text: any, record: any, index: any) =>
          <>
            {record?.SYS_SlocID === 2 ? null :
              <span>
                <Checkbox onChange={(event) => this.DeletePutawayListOnCheck(event, record)}></Checkbox>
              </span>
            }
          </>
      },
    ]
  }
  ClearDropdownData = () => {
    this.setState({
      LocationDropdownData: [],
      PalletDropdownData: [],
      StorageDropdownData: [],
      SkipLocationDropdownData: [],
      VehicleDropdownData: [],
      sticky_show: false
    })
  }

  LocationAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ LocationID: 0, Location: '', CartonID: 0, CartonCode: '', sticky_show: false });
    }
    this.ClearDropdownData()
    let LocationEntityObject = {
      InboundId: this.props.match.params.inbID,
      prefix: prefix
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetLoactionsForGoodsInService(LocationEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      const tempData = []
      if (getData.length) {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].LocationID, value: getData[i].Location })
        }
        this.setState({ LocationDropdownData: tempData, sticky_show: false })
      }
      else {
        this.stickyText(true, 'warning', 'Warning', this.props.t('GoodsIn_StickyMsg.No_Data_Found'));
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }
  onSelectLocation = (data: IKeyValueData[]) => {
    this.setState({ LocationID: data[0].key, Location: data[0].value })
    this.ClearDropdownData()
  }

  LoadGoodsInCointainerAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ CartonID: 0, CartonCode: '' });
    }
    this.ClearDropdownData()
    let GoodsInConTainerEntityObject = {
      LocationID: this.state.LocationID,
      InboundId: this.props.match.params.inbID,
      prefix: prefix
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetPalletsForGoodsInService(GoodsInConTainerEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      const tempData = []
      if (getData.length) {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].CartonID, value: getData[i].CartonCode })
        }
        this.setState({ PalletDropdownData: tempData, sticky_show: false })
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.No_Pallets')}`);
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }
  onSelectLoadGoodsInCointainer = (data: IKeyValueData[]) => {
    this.setState({ CartonID: data[0].key, CartonCode: data[0].value, sticky_show: false })
    this.ClearDropdownData()
  }

  LoadGoodsInStorageLocationsAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ Id: 0, Code: '' });
    }
    this.ClearDropdownData()
    let LoadGoodsInStorageLocationsEntityObject = { }
    const res: any = await this.CommonAutoCompleteServicesObj.GetStorageLoactionsForGoodsInService(LoadGoodsInStorageLocationsEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result);
      const tempData = []
      if (getData.length) {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].Id, value: getData[i].Code })
        }
        this.setState({ StorageDropdownData: tempData, sticky_show: false })
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.No_Pallets')}`);
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }
  onSelectLoadGoodsInStorageLocations = (data: IKeyValueData[]) => {
    this.setState({ Id: data[0].key, Code: data[0].value })
    this.ClearDropdownData()
  }

  GoodsInShkipReasonsAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ ReasonID: 0, Reason: '' });
    }
    this.ClearDropdownData()
    let GoodsInShkipReasonsEntityObject = {
      "reasonID": 0,
      "isActive": 1,
      "isDeleted": 0
     }
    const res: any = await this.CommonAutoCompleteServicesObj.GetGoodsInShkipReasonsService(GoodsInShkipReasonsEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      const tempData = []
      if (getData.length) {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].ReasonID, value: getData[i].Reason })
        }
        this.setState({ SkipLocationDropdownData: tempData, sticky_show: false })
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.No_Pallets')}`);
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }
  onSelectGoodsInShkipReasons = (data: IKeyValueData[]) => {
    this.setState({ ReasonID: data[0].key, Reason: data[0].value })
    this.ClearDropdownData()
  }

  LoadGoodsInVehicleListAutoComplete = async (prefix: string) => {
    if (prefix === '') {
      this.setState({ InboundDockID: 0, VehicleRegNo: '' });
    }
    this.ClearDropdownData()
    let LoadGoodsInVehicleListEntityObject = {
      InboundId: this.props.match.params.inbID
    }
    const res: any = await this.CommonAutoCompleteServicesObj.GetVehicleListForGoodsInService(LoadGoodsInVehicleListEntityObject);
    if (res.status === 200) {
      var getData = JSON.parse(res.data.result).Table;
      const tempData = []
      if (getData.length) {
        for (var i = 0; i < getData.length; i++) {
          tempData.push({ key: getData[i].InboundDockID, value: getData[i].VehicleRegNo })
        }
        this.setState({ VehicleDropdownData: tempData, sticky_show: false })
      }
      else {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.No_Pallets')}`);
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }
  onSelectLoadGoodsInVehicleList = (data: IKeyValueData[]) => {
    this.setState({ InboundDockID: data[0].key, VehicleRegNo: data[0].value })
    this.ClearDropdownData()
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
  onSelectChange = (selectedRowKeys: React.Key[], selectedRows: any) => {
    var SuggestedPendingQty:any = selectedRows[0].SuggestedQty - selectedRows[0].ReceivedQuantity;
    SuggestedPendingQty =  parseFloat(SuggestedPendingQty).toFixed(2);
    var SerialNo = "";
    if (selectedRows[0].SerialNo === null) {
      SerialNo = ""
    }
    else {
      SerialNo = selectedRows[0].SerialNo;
    }
    this.setState({ ...selectedRows[0], SerialNo: SerialNo, selectedRowKeys, SLocation: selectedRows[0].Location, selectedRows, SuggestedPendingQty: SuggestedPendingQty, sticky_show: false })
  };
  async DeletePutawayListOnCheck(e: any, record: any) {
    let obj = this.state.CheckedList;
    if (e.target.checked) {
      obj.push({
        "locationID": record.LocationID,
        "location":record.Location,
        "cartonCode":record.CartonCode,
        "posoDetailsID":0,
        "capturingQc":0,
        "GoodsMovementDetailsID":0,
        "qcReq":0,
        "isdisplay":0,
        "mfgDate": record.MfgDate,
        "expDate": record.ExpDate,
        "batchNo": record.BatchNo.trim(),
        "serialNo": record.SerialNo.trim(),
        "isActive":0,
        "storageLocations":record.StorageLocation,
        "isSelected":true,
        "qcStatus": 0,
        "materialTransactionID": record.MaterialTransactionID,
        "quantity": record.Quantity,
        "materialMasterID": record.MaterialMasterID,
        "projectRefNo": record.ProjectRefNo.trim(),
        "RowNumber": record.RowNumber,
      });
    }
    else {
      var index = obj.findIndex((item: any) => item.RowNumber === record.RowNumber);
      if (index > -1) {
        obj.splice(index, 1);
      }
    }
    this.setState({ CheckedList: obj, sticky_show: false });
  }

  ReceivePutAwayList = async () => {
    if (this.state.SupplierInvoiceID === null || this.state.SupplierInvoiceID === undefined || this.state.SupplierInvoiceID === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_select_at_least_one_record')}`);
      return false;
    }
    if (this.state.Location === null || this.state.Location === undefined || this.state.Location === '') {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_Select_Location')}`);
      return false;
    }
    // if (this.state.CartonCode === null || this.state.CartonCode === undefined || this.state.CartonCode === '') {
    //   this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_Select_Pallet')}`);
    //   return false;
    // }
    if (this.state.Code === null || this.state.Code === undefined || this.state.Code === '') {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_Select_Storage_Location')}`);
      return false;
    }
    var DocQty: any = this.state.DocQty.toString();
    if (DocQty === null || DocQty === undefined || DocQty === "0" || DocQty === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_Enter_Quantity')}`);
      return false;
    }
    if (this.state.SerialNo !== "") {
      if (this.state.DocQty > 1) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('MiscellaneousReceipt_StickyMsg.Quantity_should_not_be_more_than_1_when_serial_exists')}`);
        return false;
      }
    }
    if (this.state.Location !== this.state.SLocation) {
      if (this.state.ReasonID === 0) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_select_skip_reason')}`);
        return false;
      }
    }
    this.ReceivePutAwayListEntityObject = {      
      "transactionID": Number(this.props.match.params.inbID),
      "lineNumber" : this.props.match.params.lno.toString(),
      "mCode":this.state.Mcode,
      "poHeaderID": Number(this.props.match.params.PODH),
      "docQty": Number(DocQty),
      "quantity": Number(DocQty),
      "mfgDate":this.state.MfgDate,
      "expDate": this.state.ExpDate,
      "serialNo": this.state.SerialNo === null ? "" : this.state.SerialNo.trim(),//record
      "batchNo": this.state.BatchNo === null ? "" : this.state.BatchNo.trim(),//record
      "projectRefNo": this.state.ProjectRefNo === null ? "" : this.state.ProjectRefNo.trim(),//record
      "storageLocation": this.state.Code,
      "location": this.state.Location,
      "cartonCode": this.state.CartonCode,
      "goodsMovementTypeID": 1,
      "userID": this.UserInfo.UserID,
      "supplierInvoiceID": Number(this.props.match.params.SIID),
      "isRequestFromPC": 1,
      "mrp": this.state.MRP === null ? 0 : Number(this.state.MRP),
      "SuggestedPutawayID": this.state.SuggestedPutawayID
    }
    
    if (Number(this.state.SuggestedPendingQty) < Number(DocQty)) {
      var confirm = window.confirm(`${this.props.t('GoodsIn_StickyMsg.Receiving_qty_is_greater_than_the_Inv_Qty')}`)
      if (confirm === true) {
        this.ReceivePutAwayListConfirmation()
      }
    }
    else {
      this.ReceivePutAwayListConfirmation()
    }
  }
  ReceivePutAwayListConfirmation = async () => {
    const res: any = await this.GoodsInServiceObj.ReceiveMSPsPutawayListService(this.ReceivePutAwayListEntityObject)
    if (res.status === 200) {
      var GetData = res.data.result;
      if (GetData) {
        var ID = GetData;
        if (Number(ID) === 1) {
          this.stickyText(true, 'success', 'Success', `${this.props.t('GoodsIn_StickyMsg.Received_Successfully')}`);
          setTimeout(() => {
            this.componentDidMount();
            this.setState({ CartonID: 0, CartonCode: "", Id: 0, Code: "", DocQty: 0, Remarks: "", ReasonID: 0, Reason: "", VehicleRegNo: "", InboundDockID: 0, Location: "", LocationID: 0, sticky_show: false })
            this.forceUpdate();
          }, 2000);
          return false;
        }
        else if (Number(ID) === 2) {
          this.stickyText(true, 'warning', 'Warning',`${this.props.t('GoodsIn_StickyMsg.Shipment_is_already_closed')}`);
          return false;
        }
        else if (Number(ID) === 3) {
          this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Once_GRN_Updated_Item_cannot_be_received')}`);
          return false;
        }
        else if (Number(ID) === -1) {
          this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Serial_No_Alreay_Received')}`);
          return false;
        }
        else if (Number(ID) === -2) {
          this.stickyText(true, 'warning', 'Warning', "Can't recive the item after GRN is complete.");
          return false;
        }
        else if (ID === 'success') {
          this.stickyText(true, 'success', 'Success', `${this.props.t('GoodsIn_StickyMsg.Received_Successfully')}`);
          setTimeout(() => {
            this.componentDidMount();
            this.forceUpdate();
          }, 2000);
        }
        else {
          this.stickyText(true, 'error', 'Error', ID);
          return false;
        }
        this.setState({
          CartonID: 0,
          CartonCode: "",
          Id: 0,
          BatchNo: '',
          ProjectRefNo: "",
          Code: "",
          DocQty: 0,
          Remarks: "",
          ReasonID: 0,
          Reason: "",
          VehicleRegNo: "",
          InboundDockID: 0,
          Location: "",
          LocationID: 0,
          sticky_show: false
        })
        setTimeout(() => {
          this.componentDidMount();
          this.forceUpdate();
        }, 2000);
      }
      else {
        this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }

  DeletePutawayList = async () => {
    if (!this.state.CheckedList.length) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('GoodsIn_StickyMsg.Please_select_at_least_one_record')}`);
      return false;
    }
    this.DeletePutwayListEntityObject = {
      "items": this.state.CheckedList,
      "userID": this.UserInfo.UserID
    }
    const res: any = await this.GoodsInServiceObj.DeletePutwayListService(this.DeletePutwayListEntityObject)
    if (res.status === 200) {
      var GetData = JSON.parse(res.data.result);
      var ID = GetData[0].N;
      if (ID === 1) {
        this.stickyText(true, 'success', 'Succcss', `${this.props.t('GoodsIn_StickyMsg.Deleted_Successfully')}`);
        this.componentDidMount();
        return false;
      }
      else {
        this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
      }
    }
    else {
      this.stickyText(true, 'warning', 'Warning', this.props.t('Error.Service_unavalabile'));
    }
  }

  async componentDidMount() {
    document.title = "FalconWMS - GoodsIn";
    this.SuggestedListEntityObject = {
      "inboundID": this.props.match.params.inbID,
      "poHeaderID": this.props.match.params.PODH,
      "lineNumber": this.props.match.params.lno,
      "materialMasterID": this.props.match.params.mmid,
      "supplierInvoiceID": this.props.match.params.SIID,
      "supplierInvoiceDetailsID": this.props.match.params.SIDETID,
      "accountID": this.UserInfo.AccountID
    }
    var GetData: any = await GoodsInStoreCreation.GetSuggestedListStore(this.SuggestedListEntityObject)
    if (GetData.length) {
      var TempArray = GetData[0];
      this.setState({
        TenantName: TempArray.TenantName,
        StoreRefNo: TempArray.StoreRefNo,
        Mcode: TempArray.Mcode,
        sticky_show: false,
        selectedRowKeys: [],
        SuggestedPendingQty: 0,
        BatchNo: '',
        BuoMQty: '',
        ExpDate: '',
        HUNo: 0,
        HUSize: 0,
        InvoiceNumber: '',
        LineNumber: 0,
        Location: '',
        LocationID: 0,
        MRP: 0,
        MaterialMasterID: 0,
        MfgDate: '',
        PODetailsID: 0,
        POHeaderID: 0,
        PONumber: '',
        ProjectRefNo: '',
        ReceivedQuantity: 0,
        SerialNo: '',
        SuggestedPutawayID: 0,
        SuggestedQty: 0,
        SupplierInvoiceID: 0,
      });
      GoodsInStoreCreation.GetGoodsInListStore(this.SuggestedListEntityObject)
    }
  }

  public handleChange = (e: any) => {
    var input = e.target.value.replace(/  +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    if (e.target.name === "MRP" || e.target.name === "DocQty") {
      if (e.target.value === "") {
        this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
      }
      else {
        const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
        if (re.test(e.target.value)) {
          this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
        }
        else {
          this.setState({ ...this.state, [e.target.name]: input.slice(0, -1), sticky_show: false });
        }
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
  }

  public render() {
    const { SuggestedListTableData, GetGoodsInListData } = GoodsInStoreCreation;
    const { selectedRowKeys } = this.state;
    const { t } = this.props;
    const rowSelection = { selectedRowKeys, onChange: this.onSelectChange };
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
                    sendData={this.getDataFromSticky}
                    key={this.state.sticky_title}
                  />
                  :
                  <></>
              }
            </>
            <Card className='mb_10'>
              <Row gutter={16}>
                <Col className="gutter-row" span={6}>
                  <div className="divFlex">
                    <input type="text" required
                      value={this.state.TenantName}
                      disabled={true}
                    />
                    <label>{t('GoodsIn.Tenant')}</label>
                  </div>
                </Col>
                <Col className="gutter-row" span={6}>
                  <div className="divFlex">
                    <input type="text" required
                      value={this.state.StoreRefNo}
                      disabled={true}
                    />
                    <label>{t('GoodsIn.Store_Ref_No')}</label>
                  </div>
                </Col>
                <Col className="gutter-row" span={6}>
                  <div className="divFlex">
                    <input type="text" required
                      value={this.state.Mcode}
                      disabled={true}
                    />
                    <label>{t('GoodsIn.SKU')}</label>
                  </div>
                </Col>
                <Col className="gutter-row button-alignment" span={6}>
                  <NavLink className="nav-link" exact to={`/Inbound/RTReport/${this.props.match.params.inbID}`}>
                    <Button ><RollbackOutlined />{t('GoodsIn.Back_to_List')} </Button>
                  </NavLink>
                </Col>
              </Row>
              <Row>
                <Col span={24}>
                </Col>
              </Row>
              <Row >
                <Col className="gutter-row Table_Scroll" span={24}>
                  <Table
                    rowKey="Location"
                    className="table-striped-rows GoodsIn"
                    rowSelection={{ type: 'radio', ...rowSelection }}
                    columns={this.GoodsIn_Columns}
                    dataSource={SuggestedListTableData}
                    pagination={{
                      pageSizeOptions: pageSizeOptions,
                      showSizeChanger: true,
                      defaultPageSize: 25,
                      hideOnSinglePage: SuggestedListTableData !== undefined ? SuggestedListTableData.length <= 25 ? true : false : true
                    }}
                  />
                </Col>
              </Row>
            </Card>
            <Collapse>

              <fieldset className="field">
                <legend className="legend_style">MSP's</legend>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        autoComplete="off"
                        name="BatchNo"
                        maxLength={20}
                        disabled={true}
                        value={this.state.BatchNo}
                        onChange={this.handleChange}
                      />
                      <label>{t('GoodsIn.Batch_No')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="Date"
                        name="MfgDate"
                        max={this.state.ExpDate}
                        disabled={true}
                        value={
                          this.state.MfgDate !== "Invalid date" ||
                            this.state.MfgDate !== null
                            ? moment(this.state.MfgDate).format("YYYY-MM-DD")
                            : ""
                        }
                        onChange={this.handleChange} />
                      <CalendarOutlined className="Icon_Align" />
                      <label>{t('GoodsIn.Mfg_Date')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="Date"
                        name="ExpDate"
                        min={this.state.MfgDate}
                        disabled={true}
                        value={
                          this.state.ExpDate !== "Invalid date" ||
                            this.state.ExpDate !== null
                            ? moment(this.state.ExpDate).format("YYYY-MM-DD")
                            : ""
                        }
                        onChange={this.handleChange}
                      />
                      <CalendarOutlined className="Icon_Align" />
                      <label>{t('GoodsIn.Exp_Date')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        autoComplete="off"
                        name="MRP"
                        maxLength={6}
                        disabled={true}
                        onChange={this.handleChange}
                        value={this.state.MRP !== 0 ? this.state.MRP : ''}
                      />
                      <label>{t('GoodsIn.MRP')}</label>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        name="SerialNo"
                        maxLength={40}
                        disabled={true}
                        value={this.state.SerialNo}
                        onChange={this.handleChange} />
                      <label>{t('GoodsIn.Serial_No')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        name="ProjectRefNo"
                        maxLength={20}
                        disabled={true}
                        value={this.state.ProjectRefNo}
                        onChange={this.handleChange} />
                      <label>{t('GoodsIn.Proj_Ref_No')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={12}></Col>
                </Row>
              </fieldset>
              <Panel header="Putaway List" key="2">
                <Row gutter={16}>
                  <Col span={8}>
                    <p><b>{t('GoodsIn.Suggested_Qty')}</b> :{this.state.SuggestedQty === 0 ? "" : this.state.SuggestedQty} </p>
                  </Col>
                  <Col span={8}>
                    <p><b>{t('GoodsIn.Quantity_Receive_in_BUoM')}</b> :{this.state.BuoMQty}</p>
                  </Col>
                  <Col span={8}>
                    <p><b>Suggested Pending Qty.</b> :{this.state.SuggestedPendingQty === 0 ? "" : this.state.SuggestedPendingQty}</p>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.LocationDropdownData}
                        onValueSelect={this.onSelectLocation}
                        defaultValue={this.state.Location}
                        AutocompleteOnChange={this.LocationAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Location}
                        label={t('GoodsIn.Location')}
                        disabled={true}
                      /><SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex" >
                      <Autocomplete
                        options={this.state.PalletDropdownData}
                        onValueSelect={this.onSelectLoadGoodsInCointainer}
                        defaultValue={this.state.CartonCode}
                        AutocompleteOnChange={this.LoadGoodsInCointainerAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.CartonCode}
                        label={t('GoodsIn.Pallet')}
                      /><SearchOutlined className="Icon_Align" />
                      {/* <span className="required-label"></span> */}
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.StorageDropdownData}
                        onValueSelect={this.onSelectLoadGoodsInStorageLocations}
                        defaultValue={this.state.Code}
                        AutocompleteOnChange={this.LoadGoodsInStorageLocationsAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Code}
                        label={t('GoodsIn.Storage_Location')}
                      /><SearchOutlined className="Icon_Align" />
                      <span className="required-label"></span>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        autoComplete="off"
                        // maxLength={8}
                        name="DocQty"
                        onChange={this.handleChange}
                        value={this.state.DocQty !== 0 ? this.state.DocQty : ''}
                      />
                      <label>{t('GoodsIn.Quantity')}</label>
                      <span className="required-label"></span>
                    </div>
                  </Col>
                </Row>
                <Row gutter={16}>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <input type="text" required
                        name="Remarks"
                        maxLength={200}
                        value={this.state.Remarks}
                        onChange={this.handleChange} />
                      <label>{t('GoodsIn.Remarks')}</label>
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.SkipLocationDropdownData}
                        onValueSelect={this.onSelectGoodsInShkipReasons}
                        defaultValue={this.state.Reason}
                        AutocompleteOnChange={this.GoodsInShkipReasonsAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.Reason}
                        label={t('GoodsIn.Skip_Reason')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row" span={6}>
                    <div className="divFlex">
                      <Autocomplete
                        options={this.state.VehicleDropdownData}
                        onValueSelect={this.onSelectLoadGoodsInVehicleList}
                        defaultValue={this.state.VehicleRegNo}
                        AutocompleteOnChange={this.LoadGoodsInVehicleListAutoComplete}
                        aPICallRequired={true}
                        PrefixMinLenght={0}
                        key={this.state.VehicleRegNo}
                        label={t('GoodsIn.Vehicle')}
                      /><SearchOutlined className="Icon_Align" />
                    </div>
                  </Col>
                  <Col className="gutter-row  button-alignment" span={6}>
                    <Button onClick={() => this.ReceivePutAwayList()} >{t('GoodsIn.Receive')} <SaveOutlined /></Button>
                  </Col>
                  <Col className="gutter-row  button-alignment" span={6}>
                  </Col>
                </Row>
                <Row >
                  <Col className="gutter-row Table_Scroll SOHeader_Table" span={24}>
                    <Table
                      rowKey="RowNumber"
                      className="table-striped-rows"
                      columns={this.PutAway_Columns}
                      dataSource={GetGoodsInListData}
                      pagination={{
                        defaultPageSize: 25,
                        hideOnSinglePage: true
                      }}
                    />
                  </Col>
                </Row>
              </Panel>
            </Collapse>
          </div>
        </Content>
      </div>
    )

  }
}

export default withTranslation()(GoodsIn)
