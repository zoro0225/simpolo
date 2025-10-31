import React, { MouseEventHandler } from "react";
import { Layout, Row, Col, Button, Table, Tooltip, Modal } from "antd";
import { SearchOutlined, SaveOutlined, EditOutlined, DeleteOutlined, PrinterOutlined } from "@ant-design/icons";
import { observer } from "mobx-react";
import { Service } from "../../../common/axiosSetup";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import StickyText from "../../../common/StickyText/StickyText";
import { OutboundDetailsService } from "./OutboundDetailsService.service";
import { OutboundDetailsStoreCreation } from "./OutboundDetailsStore.store";
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import { pageSizeOptions } from "../../../Auth/Api/Env";
import { withTranslation } from 'react-i18next';
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
import DeleteConfirmationComponent from '../../../common/DeleteConfirmationComponent/DeleteConfirmationComponent';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
const { Content } = Layout;
var Barcode = require('react-barcode');
function onChange(pagination: any, filters: any, sorter: any, extra: any) {
  //console.log("params", pagination, filters, sorter, extra);
}
export interface IKeyValueData {
  key: number;
  value: string;
}
export interface DeletePSNEntityObject {
  IDs: number,
  LoginAccountId: number,
  LoginUserId: number,
  LoginTanentId: number
}
export interface DeletePSNItemEntityObject {
  PSDetailsID: number,
  LoginAccountId: number,
  LoginUserId: number,
  LoginTanentId: number
}
export interface IInitiateOutboundDelivery {
  HandlingTypeDropdownData: IKeyValueData[],
  ConditionDropdownData: IKeyValueData[],
  ItemDropdownData: IKeyValueData[],
  UoMDropdownData: IKeyValueData[],
  dropdownData1: any,
  HandlingTypeID1: number;
  HandlingType1: string;
  TenantID: number;
  TenantName: string;
  CustomerID: number;
  CustomerCode: string;
  UserID: number;
  FirstName: string;
  WarehouseID: number;
  WHCode: string;
  LevelID: number;
  sticky_show: boolean;
  sticky_type: string;
  sticky_title: string;
  sticky_message: string;
  PackageConditionID: number;
  PackageCondition: string;
  Maxweight: number;
  HandlingTypeId: number;
  Maxvolume: number;
  Remarks: string;
  Length: number;
  Width: number;
  Height: number;
  visible: boolean;
  PackingSlipNo: string;
  PackingSlipHeaderID: number;
  UoM: string;
  UoMID: number;
  Packed_Qty: number;
  Picked_Qty: number;
  MaterialMasterID: number;
  Mcode: string
  DeliveryStatus: string
  Table: any
  Table1: any,
  Table2: any,
  Table3: any,
  TotalPickedQuantity: number
  DeleteConfirmationShow: boolean,
  DeleteConfirmationShow1: boolean,
  DeleteMessage: string,
  DeleteMessageTitle: string,
  IDs: number,
  PSDetailsID: number,
  date: string
  LoadMaterialItems: any
  PackslipPDFDetails: any
  PackslipPDFHeader: any
}

@observer
class DeliveryPackSlip extends React.Component<any, IInitiateOutboundDelivery> {
  Service: Service;
  OutboundDetailsServiceobj: OutboundDetailsService;
  CommonAutoCompleteServicesObj: CommonAutoCompleteServices;
  // InitiateOutboundDeliveryServiceobj: InitiateOutboundDeliveryService;
  handleCancel: MouseEventHandler<HTMLElement> | undefined;
  columns: any = [];
  data: any = [];
  WarehouseEntityObject: any = [];
  TenantEntityObject: any = [];
  DocumentTypesEntityObject: any = [];
  LoadCustomersEntityObject: any = [];
  Pending_OBD_for_VLPD_Creation_Columns: any = [];
  PsnNumber_col: any = [];
  SaveDeliveryPackSlipServiceEntityObject: any = [];
  LoadPSNMaterialItemsEntityObject: any = [];
  LoadPackageConditionsipEntityObject: any = [];
  GetDeliverypackslipEntityObject: any = [];
  LoadHandlingTypeEntityObject: any = [];
  UpsertPackingSlipAddMaterialInfoEntityObject: any = [];
  UpdateDeliveryPackSlipEntityObject: any = [];
  GetPSNmaterialDetails: any = [];
  InitiateOutboundDeliveryEntityObject: any = [];
  GetPSNmaterialDetailsEntityObject: any = [];
  DeletePSNEntityObject: any = [];
  DeletePSNItemEntityObject: any = [];
  UoMEntityObject: any = [];
  UserInfo: UserInfoEntity;
  handleOk: () => void;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.OutboundDetailsServiceobj = new OutboundDetailsService();
    this.CommonAutoCompleteServicesObj = new CommonAutoCompleteServices();
    //this.InitiateOutboundDeliveryServiceobj = new InitiateOutboundDeliveryService();

    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      Table3: [],
      Table: [],
      Table1: [],
      Table2: [],
      HandlingTypeDropdownData: [],
      ConditionDropdownData: [],
      ItemDropdownData: [],
      UoMDropdownData: [],
      dropdownData1: [],
      HandlingTypeID1: 0,
      HandlingType1: "",
      TenantID: 0,
      TenantName: "",
      CustomerID: 0,
      CustomerCode: "",
      UserID: 0,
      FirstName: "",
      WarehouseID: 0,
      WHCode: "",
      LevelID: 0,
      sticky_show: false,
      sticky_type: "",
      sticky_title: "",
      sticky_message: "",
      PackageConditionID: 0,
      PackageCondition: "",
      Maxweight: 0,
      HandlingTypeId: 0,
      Maxvolume: 0,
      Remarks: "",
      Length: 0,
      Width: 0,
      Height: 0,
      visible: false,
      PackingSlipNo: "",
      UoM: "",
      UoMID: 0,
      Packed_Qty: 0,
      Picked_Qty: 0,
      PackingSlipHeaderID: 0,
      MaterialMasterID: 0,
      Mcode: "",
      DeliveryStatus: '',
      TotalPickedQuantity: 0,
      DeleteConfirmationShow: false,
      DeleteConfirmationShow1: false,
      DeleteMessage: "",
      DeleteMessageTitle: '',
      IDs: 0,
      PSDetailsID: 0,
      date: new Date().toLocaleString("en-AU"),
      LoadMaterialItems: [],
      PackslipPDFDetails: [],
      PackslipPDFHeader: []
    };
    this.Pending_OBD_for_VLPD_Creation_Columns = [
      { title: `${this.props.t('OutboundDetails.Packing_Slip_No')}`, dataIndex: "PackingSlipNo" },
      { title: `${this.props.t('OutboundDetails.Handling_Type')}`, dataIndex: "HandlingType" },
      { title: `${this.props.t('OutboundDetails.Weight')}`, dataIndex: "MaxWeight", align: "right" },
      { title: `${this.props.t('OutboundDetails.Volume')}`, dataIndex: "MaxVolume", align: "right" },
      {
        title: `${this.props.t('OutboundDetails.Add_SKU')}`,
        dataIndex: "Edit",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          this.props.DeliveryStatus === "Sent to Delivery" || this.props.DeliveryStatus === "Delivered" ? null :
            <span>
              <Tooltip placement="left" title="Edit">
                <EditOutlined onClick={(event) => this.showModal(record)} />
              </Tooltip>
            </span>
        ),
      },

      {
        title: `${this.props.t('OutboundDetails.Delete')}`,
        dataIndex: "",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          this.props.DeliveryStatus === "Sent to Delivery" || this.props.DeliveryStatus === "Delivered" ? null :
            <span>
              <Tooltip placement="left" title={this.props.t('OutboundDetails.Delete')}>
                <DeleteOutlined onClick={() => this.DeletePackSlipShow(record)} />
              </Tooltip>
            </span>
        ),
      },
      {
        title: `${this.props.t('OutboundDetails.Print')}`,
        dataIndex: "Print",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          <span>
            <Tooltip placement="left" title="Print">
              < PrinterOutlined onClick={(event) => this.print(record)} />
            </Tooltip>
          </span>
        ),
      },
    ];
    this.handleOk = () => {
      this.setState({
        Mcode: "",
        MaterialMasterID: 0,
        Picked_Qty: 0,
        Packed_Qty: 0,
        UoMID: 0,
        UoM: "",
        visible: false,
        sticky_show: false
      });
    };
    this.handleCancel = () => {
      this.setState({
        Mcode: "",
        MaterialMasterID: 0,
        Picked_Qty: 0,
        Packed_Qty: 0,
        UoMID: 0,
        UoM: "",
        visible: false,
        sticky_show: false
      });
    };
    this.PsnNumber_col = [
      { title: `${this.props.t('OutboundDetails.SKU')}`, dataIndex: "MCode" },
      { title: `${this.props.t('OutboundDetails.Picked_UoM')}`, dataIndex: "MaterialMaster_UoMID" },
      { title: `${this.props.t('OutboundDetails.Picked_Qty')}`, dataIndex: "PickedQuantity", align: 'right' },
      { title: `${this.props.t('OutboundDetails.Packed_UoM')}`, dataIndex: "PackedUOM" },
      { title: `${this.props.t('OutboundDetails.Packed_Qty')}`, dataIndex: "PackedQty", align: 'right' },
      {
        title: `${this.props.t('OutboundDetails.Delete')}`,
        dataIndex: "",
        textAlign: "center",
        render: (text: any, record: any, index: any) => (
          <span>
            <Tooltip placement="left" title="Delete">
              <DeleteOutlined onClick={() => this.DeletePackSlipItemShow(record)} />
            </Tooltip>
          </span>
        ),
      },
    ];
  }
  ClearDropdownData = () => {
    this.setState({
      sticky_show: false,
      HandlingTypeDropdownData: [],
      ConditionDropdownData: [],
      ItemDropdownData: [],
      UoMDropdownData: []
    })
  }
  print = async (record: any) => {
    this.setState({sticky_show: false})
    if (record.Checkvalue === 0) {
      this.stickyText(true, 'warning', 'Warning', "Please add SKU's for this packing slip");
      return false;
    }
    else {
      let data = {
        "OutboundID": record.OutboubdID,
        "PackslipHeaderID": record.PackingSlipHeaderID
      }
      const res: any = await OutboundDetailsStoreCreation.OutboundGenaratedSlipsstor(data);
      if (!res.Table.length) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('OutboundSearchNew_StickyMsg.No_delivery_pack_slip')}`);
        return false;
      }
      else {
        this.setState({
          PackslipPDFHeader: res.Table,
          PackslipPDFDetails: res.Table1
        })
      }
      this.forceUpdate()

      var htmlToPrint = '' +
        '<style type="text/css">' +
        '</style>';
      var divContents = document.getElementById("GenerayteSlip")?.innerHTML;

      var strWindowFeatures = "location=yes,height=1000,width=960,scrollbars=yes,status=yes";
      var URL = "/Outbound/OutboundDetails/" + this.props.ObId;
      var a: any = window.open(URL, "_blank", strWindowFeatures);
      a.document.write('<html>');
      a.document.write('<body > <h1>');
      a.document.write(divContents);
      a.document.write(htmlToPrint);
      a.document.write('</body></html>');
      // a.document.close();
      a.print();
      a.onmousemove = function () {
        a.close();
      }
    };
  }

  showModal = (record: any) => {
    this.GetPSNmaterialDetailsEntityObject =
    {
      PSNHeaderId: record.PackingSlipHeaderID,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };

    OutboundDetailsStoreCreation.GetPSNMaterialItemsStore(this.GetPSNmaterialDetailsEntityObject);
    this.setState({
      ...record,
      visible: true,
      sticky_show: false,
    });
  };

  DeliveryDocumentTypeAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        HandlingTypeID1: 0,
        HandlingType1: "",
        sticky_show: false
      });
    }
    this.ClearDropdownData();
    this.LoadHandlingTypeEntityObject = {
    };
    const res: any =
      await this.CommonAutoCompleteServicesObj.LoadHandlingTypeService(this.LoadHandlingTypeEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].HandlingTypeID,
          value: getData[i].HandlingType,
        });
      }
    }
    this.setState({ HandlingTypeDropdownData: tempData });
  };
  onSelectDeliveryDocumentType = (data: IKeyValueData[]) => {
    this.setState({ HandlingTypeID1: data[0].key, HandlingType1: data[0].value, sticky_show: false });
    this.ClearDropdownData();
  };
  PackageAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ PackageConditionID: 0, PackageCondition: '', sticky_show: false });
    }
    this.ClearDropdownData();
    this.LoadPackageConditionsipEntityObject = {
      prefix: "",
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    // const res: any = await this.OutboundDetailsServiceobj.LoadPackageConditions(this.LoadPackageConditionsipEntityObject);
    // var getData = JSON.parse(res.data.entityObject.result);
    // var tempData = [];
    // if (res.status === 200) {
    //   for (var i = 0; i < getData.length; i++) {
    //     tempData.push({
    //       key: getData[i].PackageConditionID,
    //       value: getData[i].PackageCondition,
    //     });
    //   }
    // }
    // this.setState({ ConditionDropdownData: tempData });
  };
  onSelectPackage = (data: IKeyValueData[]) => {
    this.setState({ PackageConditionID: data[0].key, PackageCondition: data[0].value });
    this.ClearDropdownData();
  };

  UoMAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ UoMID: 0, UoM: '', sticky_show: false });
    }
    this.ClearDropdownData();
    this.UoMEntityObject = {
      prefix: "",
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    const res: any = await this.OutboundDetailsServiceobj.UoMService(this.UoMEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].UoMID, value: getData[i].UoM });
      }
    }
    this.setState({ UoMDropdownData: tempData });
  };
  onSelectUoM = (data: IKeyValueData[]) => {
    this.setState({ UoMID: data[0].key, UoM: data[0].value });
    this.ClearDropdownData();
  };
  ItemAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ MaterialMasterID: 0, Mcode: '', Picked_Qty: 0, sticky_show: false });
    }
    this.ClearDropdownData();
    this.LoadPSNMaterialItemsEntityObject = {
      OutboundID: this.props.ObId,
      prefix: prefix,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    const res: any = await this.OutboundDetailsServiceobj.LoadPSNMaterialItemservice(this.LoadPSNMaterialItemsEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    var tempData1 = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].Mcode });
      }
      for (var j = 0; j < getData.length; j++) {
        tempData1.push({ key: getData[j].MaterialMasterID, value: getData[j].Mcode, Picked_Qty: getData[j].PickedQuantity });
      }
    }
    this.setState({ ItemDropdownData: tempData, dropdownData1: tempData1 });
  };
  onSelectItem = (data: IKeyValueData[]) => {
    var temp: any = [];
    temp = this.state.dropdownData1.find((item: any) => item.key === data[0].key);
    this.setState({ MaterialMasterID: data[0].key, Mcode: data[0].value, Picked_Qty: temp.Picked_Qty, sticky_show: false });
    this.ClearDropdownData();
  };
  async saveandupdateTPLDetails() {
    if (this.state.HandlingTypeID1 === null || this.state.HandlingTypeID1 === undefined || this.state.HandlingTypeID1 === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_select_HandlingType')}`);
      return false;
    }
    if (this.state.Maxweight === null || this.state.Maxweight === undefined || this.state.Maxweight === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_enter_Maxweight')}`);
      return false;
    }
    if (this.state.Length === null || this.state.Length === undefined || this.state.Length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_enter_Length')}`);
      return false;
    }
    if (this.state.Width === null || this.state.Width === undefined || this.state.Width === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_enter_Width')}`);
      return false;
    }
    if (this.state.Height === null || this.state.Height === undefined || this.state.Height === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_enter_Height')}`);
      return false;
    }
    const { Length, Width, Height } = this.state
    const ItemVolume = Length * Width * Height;

    this.SaveDeliveryPackSlipServiceEntityObject = {
      'outboundID': this.props.ObId,
      "handlingTypeId": this.state.HandlingTypeID1,
      "maxweight": this.state.Maxweight,
      "maxvolume": ItemVolume,
      "remarks": this.state.Remarks,
      "createdBy": this.UserInfo.UserID,
      "OutboundStatus": this.props.DeliveryStatus
    };
    const res: any = await this.OutboundDetailsServiceobj.SaveDeliveryPackSlipService(this.SaveDeliveryPackSlipServiceEntityObject);
    if (res.status === 200) {
      var getData = [];
      getData = JSON.parse(res.data.result);
      if (getData === -1) {
        if (this.props.DeliveryStatus === "Sent to Delivery") {
          this.stickyText(true, "warning", "Warning", "Outbound already sent to delivery");
          return false;
        }
        else {
          this.stickyText(true, "warning", "Warning", `${this.props.t('DeliveryPackSlip_StickyMsg.Outbound_Is_Already_Delivered')}`);
          return false;
        }
      }
      else if (getData === 1) {
        this.stickyText(true, "success", "Sucess", `${this.props.t('DeliveryPackSlip_StickyMsg.Packing_Slip_Information_Saved_Successfully')}`);
        setTimeout(() => {
          this.componentDidMount();
        }, 3000)
      }
      else {
        this.stickyText(true, "error", "Error", "Error occured");
        setTimeout(() => {
          this.componentDidMount();
        }, 3000)
        return false;
      }
    }
    this.setState({
      HandlingTypeID1: 0,
      HandlingType1: "",
      Maxweight: 0,
      Length: 0,
      Width: 0,
      Height: 0,
      Remarks: "",
      PackageConditionID: 0,
      PackageCondition: '',
      sticky_show: false
    })
  }

  async SaveupdateInfo() {
    if (this.state.Mcode === null || this.state.Mcode === undefined || this.state.Mcode === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_select_SKU')}`);
      return false;
    }
    if (this.state.UoM === null || this.state.UoM === undefined || this.state.UoM === "") {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_select_UoM')}`);
      return false;
    }
    if (this.state.Packed_Qty === null || this.state.Packed_Qty === undefined || this.state.Packed_Qty === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Please_Enter_Packed_Quantity')}`);
      return false;
    }
    this.UpsertPackingSlipAddMaterialInfoEntityObject = {
      PSNHeaderId: this.state.PackingSlipHeaderID,
      Material: this.state.Mcode, // data to come
      PickedQty: this.state.Picked_Qty,
      PackedQty: this.state.Packed_Qty,//PSNHeaderId
      CreatedBy: this.UserInfo.UserID,
      PackedUOM: this.state.UoM,
      Itemvolume: this.state.Maxvolume,
      ItemWeight: this.state.Maxweight,
      LoginAccountId: this.UserInfo.AccountID,
      LoginUserId: this.UserInfo.UserID,
      LoginTanentId: this.UserInfo.TenantID
    };
    const res: any = await this.OutboundDetailsServiceobj.UpsertPackingSlipAddMaterialInfoservice(this.UpsertPackingSlipAddMaterialInfoEntityObject);
    if (res.status === 200) {
      var Getdata = JSON.parse(res.data.result).Table;
      // var ID = Getdata[0].N;
      if (Getdata[0].N) {
        this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Created_successfully')}`);
        setTimeout(() => {
          this.componentDidMount();
          this.setState({
            Mcode: "",
            MaterialMasterID: 0,
            Picked_Qty: 0,
            Packed_Qty: 0,
            UoMID: 0,
            UoM: "",
            // HandlingTypeID:0,
            // HandlingType:"", 
            sticky_show: false
          })
          OutboundDetailsStoreCreation.GetPSNMaterialItemsStore(this.GetPSNmaterialDetailsEntityObject);
        }, 2000)
      }
      else if (Getdata[0].S) {
        this.stickyText(true, "error", "error", Getdata[0]?.S);
        // this.componentDidMount();
      }
      else if (Getdata[0]?.N === 2) {
        this.stickyText(true, "error", "error", `${this.props.t('DeliveryPackSlip_StickyMsg.Quantity_exceed')}`);
        this.componentDidMount();
      }
    }
  }
  async UpdateDeliveryPackSlip() {
    this.UpdateDeliveryPackSlipEntityObject = {
      "OutboundID": this.props.ObId,
    };
    const res: any = await this.OutboundDetailsServiceobj.UpdateDeliveryPackSlipservice(this.UpdateDeliveryPackSlipEntityObject);
    if (res.status === 200) {
      const res1: any = await this.OutboundDetailsServiceobj.GeteDeliveryPackSlipDataAfterUpdatservice(this.UpdateDeliveryPackSlipEntityObject);
      if (res1.status === 200) {
        var getData1 = JSON.parse(res1.data.result).Table;
      }
      var getData = JSON.parse(res.data.result);
      if (getData === 1) {
        this.stickyText(true, "error", "Error", `${this.props.t('DeliveryPackSlip_StickyMsg.Outbound_Is_Already_Delivered')}`);
        this.componentDidMount();
        return false;
      }
      else if (getData === 2) {
        this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Sent_to_Delivery')}`);
        this.componentDidMount();
        return false;
      }
      else if (getData === -1) {
        this.stickyText(true, "error", "Error", "Please add SKUs with valid packed quantities");
        this.componentDidMount();
        return false;
      }
      else if (getData === 0) {
        this.stickyText(true, "error", "Error", 'PGI not yet performed');
        this.componentDidMount();
        return false;
      }
      else if (getData === 4) {
        this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Sent_to_Delivery')}`);
        this.componentDidMount();
        return false;
      }
      else if (getData === 5) {
        this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Sent_to_Delivery')}`);
        this.componentDidMount();
        return false;
      }
      else if (getData === 6) {
        this.stickyText(true, "error", "Error", `${this.props.t('DeliveryPackSlip_StickyMsg.Packing_is_already_updated')}`);
        this.componentDidMount();
        return false;
      }
      else if (getData === 8) {
        this.stickyText(true, "error", "Error", `${this.props.t('DeliveryPackSlip_StickyMsg.PackingSlip_Is_Already_Generated')}`);
        this.componentDidMount();
        return false;
      };
    }
    setTimeout(() => {
      window.location.reload();
    }, 3000)
  }
  async DeletePackSlipShow(record: any) {
    this.setState({
      DeleteConfirmationShow1: true,
      sticky_show: false,
      IDs: record.PackingSlipHeaderID,
      DeleteMessage: `${this.props.t('DeliveryPackSlip_StickyMsg.Are_you_sure_you_want_to_delete_delivery_pack_slip')}`
    })
  }
  DeletePackSlip = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow1: false })
    if (deleteconfirmation) {
      let DeletePSNEntityObject: DeletePSNEntityObject = {
        IDs: this.state.IDs,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID

      }
      const res: any = await this.OutboundDetailsServiceobj.DeletePSNservice(DeletePSNEntityObject);
      if (res.status === 200) {
        var getData = JSON.parse(res.data.result);
        var ID = Number(getData[0].N);
        if (ID === 1) {
          this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Data_pack_slip_Deleted_Successfully')}`);
          this.componentDidMount();
          return false;
        }
        else if (ID === 2) {
          this.stickyText(true, 'warning', 'Warning', `${this.props.t('DeliveryPackSlip_StickyMsg.Pack_slip_Contains_SKU')}`);
          this.componentDidMount();
          return false;
        }
      }
    }
  }
  // async DeletePackSlip(record: any) {
  //    ;
  //   this.DeletePSNEntityObject = {
  //     IDs: record.PackingSlipHeaderID,
  //     LoginAccountId: this.UserInfo.AccountID,
  //     LoginUserId: this.UserInfo.UserID,
  //     LoginTanentId: this.UserInfo.TenantID
  //   };
  //   const res: any = await this.OutboundDetailsServiceobj.DeletePSNservice(this.DeletePSNEntityObject);
  //    ;
  //   if (res.status === 200) {
  //     var getData = JSON.parse(res.data.entityObject.result);
  //     var ID = Number(getData[0].N);
  //     if (ID === 1) {
  //       this.stickyText(true, "success", "Success", "Data pack slip Deleted Successfully ");
  //       this.componentDidMount();
  //       return false;
  //     }
  //     else if (ID === 2) {
  //       this.stickyText(true, "error", "Error", "Pack slip Contains Item");
  //       this.componentDidMount();
  //       return false;
  //     }
  //   }
  // }
  async DeletePackSlipItemShow(record: any) {

    this.setState({
      DeleteConfirmationShow: true,
      PSDetailsID: record.PackingSlipDetailsID,
      DeleteMessage: `${this.props.t('DeliveryPackSlip_StickyMsg.Are_you_sure_you_want_to_delete_delivery_pack_slip_SKU')}`
    })
  }
  DeletePackSlipItem = async (deleteconfirmation: boolean) => {
    this.setState({ DeleteConfirmationShow: false })
    if (deleteconfirmation) {
      let DeletePSNItemEntityObject: DeletePSNItemEntityObject = {
        PSDetailsID: this.state.PSDetailsID,
        LoginAccountId: this.UserInfo.AccountID,
        LoginUserId: this.UserInfo.UserID,
        LoginTanentId: this.UserInfo.TenantID

      }
      const res: any = await this.OutboundDetailsServiceobj.DeletePSNItemservice(DeletePSNItemEntityObject);
      if (res.status === 200) {
        this.stickyText(true, "success", "Success", `${this.props.t('DeliveryPackSlip_StickyMsg.Data_pack_slip_SKU_Deleted_Successfully')}`);
      }
      this.setState({
        Mcode: "",
        MaterialMasterID: 0,
        Picked_Qty: 0,
        Packed_Qty: 0,
        UoMID: 0,
        UoM: "",
      })
      OutboundDetailsStoreCreation.GetPSNMaterialItemsStore(this.GetPSNmaterialDetailsEntityObject);
    }
  }
  // async DeletePackSlipItem(record: any) {
  //    ;
  //   this.DeletePSNItemEntityObject = {
  //     "PSDetailsID": record.PackingSlipDetailsID,
  //     "LoginAccountId": this.UserInfo.AccountID,
  //     "LoginUserId": this.UserInfo.UserID,
  //     "LoginTanentId": this.UserInfo.TenantID
  //   };
  //   //return false;
  //   const res: any = await this.OutboundDetailsServiceobj.DeletePSNItemservice(this.DeletePSNItemEntityObject);
  //    ;
  //   if (res.status === 200) {
  //     this.stickyText(true, "success", "Success", "Data pack slip Deleted Successfully ");
  //   }
  //   this.setState({
  //     Mcode:"",
  //     MaterialMasterID:0,
  //     Picked_Qty:0,
  //     Packed_Qty:0,
  //     UoMID:0,
  //     UoM:"",
  //   })
  //   OutboundDetailsStoreCreation.GetPSNMaterialItemsStore(this.GetPSNmaterialDetailsEntityObject);
  // }
  async componentDidMount() {
    this.InitiateOutboundDeliveryEntityObject = {
      "OutboundID": Number(this.props.ObId)
    }
    var res: any = await this.OutboundDetailsServiceobj.GetDeliveryPackSlipDataservice(this.InitiateOutboundDeliveryEntityObject)
    var getData = JSON.parse(res.data.result).Table;
    this.setState({ LoadMaterialItems: getData });
    this.InitiateOutboundDeliveryEntityObject = {
      "accountID": this.UserInfo.AccountID,
      "outboundID": Number(this.props.ObId)
    }
    var GetData = await OutboundDetailsStoreCreation.getPageLoadOutboundDeliveryStore(this.InitiateOutboundDeliveryEntityObject)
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
  getDataFromSticky(val: boolean) {
    this.setState({ sticky_show: val });
  }
  SelectLevel(e: any) {
    var val = Number(e);
    this.setState({ LevelID: val });
  }
  public handleChange = (e: any) => {
    var input = e.target.value.replace(/ +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    if (e.target.name === "Packed_Qty" || e.target.name === "Maxweight" || e.target.name === "Length" || e.target.name === "Width" || e.target.name === "Height") {
      const re = /^\d{0,4}(\d\.\d?|\.\d)?\d?$/;
      if (input === "" || re.test(input)) {
        this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
      }
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false });
    }
  };
  private updateItemVolume = () => {
    const { Length, Width, Height } = this.state

    const ItemVolume = Length * Width * Height;
    this.setState({ Maxvolume: ItemVolume });
  }
  public render() {
    const { getMaterialItems } = OutboundDetailsStoreCreation;
    const { LoadMaterialItems } = this.state
    let Path = "";
    // END_POINT_S3_Bucket + '' + this.UserInfo.LogoPath;
    const { t } = this.props;
    return (
      <div>
        <Content style={{ margin: "12px 12px" }}>
          <div>
            <>
              {
                this.state.DeleteConfirmationShow1 ?
                  <DeleteConfirmationComponent
                    display={this.state.DeleteConfirmationShow1}
                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                    DeleteMessage={this.state.DeleteMessage}
                    sendData={this.DeletePackSlip}
                  />
                  :
                  <></>
              }
              {
                this.state.DeleteConfirmationShow ?
                  <DeleteConfirmationComponent
                    display={this.state.DeleteConfirmationShow}
                    DeleteMessageTitle={this.state.DeleteMessageTitle}
                    DeleteMessage={this.state.DeleteMessage}
                    sendData={this.DeletePackSlipItem}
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
            <Row gutter={16}>
              <Col className="gutter-row" span={6}>
                <div className="divFlex">
                  <Autocomplete
                    options={this.state.HandlingTypeDropdownData}
                    onValueSelect={this.onSelectDeliveryDocumentType}
                    defaultValue={this.state.HandlingType1}
                    AutocompleteOnChange={this.DeliveryDocumentTypeAutoComplete}
                    aPICallRequired={true}
                    PrefixMinLenght={0}
                    key={this.state.HandlingType1}
                    label={t('OutboundDetails.Handling_Type')}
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
                    name="Maxweight"
                    value={this.state.Maxweight === 0 ? "" : this.state.Maxweight}
                    autoComplete="off"
                    // maxLength={4}
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Weight_kg')}</label>
                  <span className="required-label"></span>
                </div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div className="divFlex">
                  <input
                    type="text"
                    required
                    name="Length"
                    value={this.state.Length === 0 ? "" : this.state.Length}
                    // maxLength={4}
                    autoComplete="off"
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Length_cm')}</label>
                  <span className="required-label"></span>
                </div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div className="divFlex">
                  <input
                    type="text"
                    required
                    name="Width"
                    value={this.state.Width === 0 ? "" : this.state.Width}
                    //maxLength={4}
                    autoComplete="off"
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Width_cm')}</label>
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
                    name="Height"
                    value={this.state.Height === 0 ? "" : this.state.Height}
                    //maxLength={4}
                    autoComplete="off"
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Height_cm')}</label>
                  <span className="required-label"></span>
                </div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div className="divFlex">
                  <input
                    type="Text"
                    required
                    name="Remarks"
                    value={this.state.Remarks}
                    maxLength={200}
                    autoComplete="off"
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Remarks')}</label>
                </div>
              </Col>
              <Col className="gutter-row" span={6}>
                {/* <div className="divFlex">
                  <input
                    type="Text"
                    required
                    name="PackageCondition"
                    value={this.state.PackageCondition}
                    maxLength={200}
                    disabled={this.state.PackageCondition !=="" ? true : false}
                    autoComplete="off"
                    onChange={this.handleChange}
                  />
                  <label>{t('OutboundDetails.Package_Condition')}</label>
                  <SearchOutlined className="Icon_Align" />
                </div> */}
              </Col>
              <Col className="gutter-row  button-alignment" span={6}>
                {this.props.DeliveryStatus === "Sent to Delivery" || this.props.DeliveryStatus === "Delivered" ? null :
                  <Button onClick={() => this.saveandupdateTPLDetails()}>
                    {t('OutboundDetails.Save')} <SaveOutlined />
                  </Button>
                }
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Table
                  rowKey="DelvDocNo"
                  columns={this.Pending_OBD_for_VLPD_Creation_Columns}
                  dataSource={LoadMaterialItems}
                  onChange={onChange}
                  pagination={{
                    pageSizeOptions: pageSizeOptions,
                    showSizeChanger: true,
                    defaultPageSize: 25,
                    hideOnSinglePage: LoadMaterialItems !== undefined ? LoadMaterialItems.length <= 25 ? true : false : true
                  }}
                />
              </Col>
            </Row>
            <Row>
              <Col className="gutter-row  button-alignment" span={24}>
                {this.props.DeliveryStatus === "Sent to Delivery" || this.props.DeliveryStatus === "Delivered" ? null :
                  <Button onClick={() => this.UpdateDeliveryPackSlip()}> {t('OutboundDetails.Update')} <SaveOutlined />
                  </Button>
                }
              </Col>
            </Row>

            <div>
              <div id="GenerayteSlip" /*style={{ width: "230px", }}*/ className="packingslipnonne" >
                {this.state.PackslipPDFHeader.map((res: any, index: number) => (
                  <section style={{}} >
                    <div style={{ minHeight: '100vh', position: 'relative' }}>
                      <div style={{ minWidth: "100vw", padding: '30px' }}>
                        <div style={{ display: "flex", justifyContent: 'space-between', /* pageBreakBefore: 'always'*/ }}  >
                          <div style={{ padding: '15px 30px', fontSize: '30px', fontWeight: 900 }}></div>
                          <div style={{ marginRight: '50px' }}>
                            <b style={{ fontSize: '30px' }}>Packed Date:</b><span style={{ fontSize: '30px', fontWeight: 900 }}>{res.AWBNo}</span><br />
                            <span style={{ fontSize: '30px', fontWeight: "normal" }}>{res.CREATEDON.split('T')[0]}</span>
                          </div>
                        </div>
                        <table style={{ marginTop: '30px', fontSize: '35px' }}>
                          <tr>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px' }}>Delivery Number</b>
                            </td>
                            <td style={{ verticalAlign: "top", fontSize: '30px' }}>:</td>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px', fontWeight: "normal" }}> {res.OBDNUMBER} </b>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px' }}>{t('OutboundSearchNew.Ship_To')}</b>
                            </td>
                            <td style={{ verticalAlign: "top", fontSize: '30px' }}>:</td>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px', fontWeight: "normal" }}> {res.CUSTOMERNAME !== null ? res.CUSTOMERNAME : "" + res.ADDRESS1 !== null ? ' , ' : "" + res.ADDRESS1 !== null ? res.ADDRESS1 : "" + res.MOBILE !== null ? " , " : "" + res.MOBILE !== null ? res.MOBILE : ""}</b>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px' }}>{t('OutboundSearchNew.Note')}</b>
                            </td>
                            <td style={{ verticalAlign: "top", fontSize: '30px' }}>:</td>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px', fontWeight: "normal" }}> {res.REMARKS}</b>
                            </td>
                          </tr>
                          <tr>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px' }}>{t('OutboundSearchNew.APackingSlipNo')}</b>
                            </td>
                            <td style={{ verticalAlign: "top", fontSize: '30px' }}>:</td>
                            <td style={{ verticalAlign: "top" }}>
                              <b style={{ fontSize: '30px', fontWeight: "normal" }}> {res.PACKINGSLIPNO}</b>
                            </td>
                          </tr>
                        </table>
                        {/*<div style={{ verticalAlign: 'middle', display: "flex", justifyContent: 'space-between', flexWrap: "nowrap", padding: '5PX', marginTop: '40px' }}>
                          <div >
                            <QRCode value={res.SONumber} size={140} />
                          </div>
                          <div style={{ marginRight: '50px', textAlign: 'end' }}>
                            <p><b style={{ fontSize: '30px' }}>{t('OutboundSearchNew.Fulfilled_By')} </b></p>
                            <img src={Path} alt="logo1" style={{ width: '190px', height: '80px' }} />
                          </div>
                        </div>*/}
                        <div>
                          <br />
                          <table style={{ borderCollapse: 'collapse', width: '94%', marginRight: '50px' }}>
                            <thead style={{ fontSize: '28px', fontWeight: 700, textAlign: 'left' }}>
                              <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                <div>{this.props.t('DeliveryPickNote.SKU')}<div className="SKUDesc">{this.props.t('DeliveryPickNote.Description')}</div></div>
                              </th>
                              <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                {t('OutboundSearchNew.UoM')}
                              </th>
                              <th style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                {t('OutboundSearchNew.Packed_Qty')}
                              </th>
                            </thead>
                            <tbody style={{ fontSize: '26px', textAlign: 'left' }}>
                              {this.state.PackslipPDFDetails.map((res1: any, index: number) => (
                                <tr>
                                  <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                    <span style={{ fontSize: '26px', display: "block" }}>{res1.MCODE}</span>
                                    <span style={{ fontSize: '20px', display: "block" }}>{res1.MDESCRIPTION}</span>
                                  </td>
                                  <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                    {res1.UOM}
                                  </td>
                                  <td style={{ border: '1px solid black', padding: '0 0 0 10px' }}>
                                    {res1.PACKEDQTY}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <br />
                        <br />
                        <br />
                        <footer style={{ verticalAlign: 'middle', display: "flex", justifyContent: 'space-between', flexWrap: "nowrap", pageBreakAfter: "right" }}>
                          <div style={{ borderTop: '1px solid #002439' }}>
                            <p>{t('OutboundSearchNew.Dispatcher_signature')}</p>
                          </div>
                          <div style={{ marginRight: '50px', borderTop: '1px solid #002439' }}>
                            <p>{t('OutboundSearchNew.Receiver_signature')}</p>
                          </div>
                        </footer>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <Modal
              title={this.state.PackingSlipNo}
              visible={this.state.visible}
              onOk={this.handleOk}
              onCancel={this.handleCancel}
              className='HideFooterModal'
              width={1000}
              footer={
                [
                  <>
                  </>
                  // <Button key="back" onClick={this.handleCancel}>
                  //   Close
                  // </Button>,
                  // <Button key="Clear" onClick={this.handleOk}>
                  //   Clear
                  // </Button>,
                  // <Button key="Save" onClick={() => this.SaveupdateInfo()}>
                  //   Save
                  // </Button>,
                ]
              }
            >
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.ItemDropdownData}
                      defaultValue={this.state.Mcode}
                      onValueSelect={this.onSelectItem}
                      AutocompleteOnChange={this.ItemAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.Mcode}
                      label={t('OutboundDetails.SKU')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="Text"
                      required
                      name="Picked_Qty"
                      value={this.state.Picked_Qty === 0 ? "" : this.state.Picked_Qty}
                      disabled={true}
                      autoComplete="off"
                      onChange={this.handleChange}
                    />
                    <label>{t('OutboundDetails.Picked_Qty')}</label>
                  </div>
                </Col>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.UoMDropdownData}
                      defaultValue={this.state.UoM}
                      onValueSelect={this.onSelectUoM}
                      AutocompleteOnChange={this.UoMAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.UoM}
                      label={t('OutboundDetails.UoM')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row" span={8}>
                  <div className="divFlex">
                    <input
                      type="Text"
                      required
                      name="Packed_Qty"
                      value={this.state.Packed_Qty === 0 ? "" : this.state.Packed_Qty}
                      autoComplete="off"
                      // maxLength={8}
                      onChange={this.handleChange}
                    />
                    <label>{t('OutboundDetails.Packed_Qty')}</label>
                    <span className="required-label"></span>
                  </div>
                </Col>
                <Col className="gutter-row" span={13}>
                </Col>
                <Col className="gutter-row" span={3}>
                  <Button key="Save" className="gutter-row  button-alignment" onClick={() => this.SaveupdateInfo()}>
                    {t('OutboundDetails.Save')} <SaveOutlined />
                  </Button>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={24}>
                  <Table
                    rowKey="PSNnumber"
                    columns={this.PsnNumber_col}
                    dataSource={getMaterialItems}
                    onChange={onChange}
                    pagination={{
                      pageSizeOptions: pageSizeOptions,
                      showSizeChanger: true,
                      defaultPageSize: 25,
                      hideOnSinglePage: getMaterialItems !== undefined ? getMaterialItems.length <= 25 ? true : false : true
                    }}
                  />
                </Col>
              </Row>
            </Modal>
          </div>
        </Content>
        {/* ref={null}  */}
        {/* packingslipnonne */}
        <div id="packingslip" className="packingslipnonne" style={{ width: '100%' }}>
          <div className="logo1">
            <img src={Path} style={{ width: "23%", height: "120px", float: "left", marginBottom: "15px" }} alt="logo1" />
            <h6 style={{ width: "77%", textAlign: "center" }}>{this.state.Table3.CompanyLegalName} <br />Packing Slip</h6>
          </div>
          <br />
          <div>
            <div style={{ float: "left", marginLeft: '2px', fontSize: '15px' }}>
              <b >Packing Slip Number: </b> <b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.PackingSlipNo : ''}</b>
              <br />
              <b>Bill : </b><b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.Bill : ''}</b>
              <br />
              <b>Date: </b><b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.ShipmentDate : ''}</b>
              <br />


              <b >Ship From: </b> <b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.AddressLine1 : ''}</b>
              <br />
              <b >OBD Number: </b> <b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.OBDNumber : ''}</b>

              <br />
              <b >Customer Indent Number: </b> <b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.CustPONumber : ''}</b>
              <br />
              <br />
            </div>
            <div style={{ float: "right", fontSize: '15px', width: '350px' }}>
              <b style={{ marginLeft: "8px" }}>Ship To: </b><b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.Address2 : ''}</b>
              <br />
              <b style={{ marginLeft: "8px" }}>Sales Order Number: </b> <b style={{ fontWeight: "normal" }}>{this.state.Table ? this.state.Table.SONumber : ''}</b>

              <b ><Barcode value={this.state.Table ? this.state.Table.PackingSlipNo : ''} height={40} displayValue={false} /></b>
            </div>
          </div>

          <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse" }}>
            <tr style={{ height: "15px", fontSize: '18px' }}>
              <td colSpan={13} style={{ border: "1px solid #d3d3d3", textAlign: "center" }}>
                <b> Shipping Information</b>
              </td>
            </tr>
            <tr style={{ height: "15px", fontSize: '12px' }}>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", width: "3%" }}>
                <b> Line</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> SKU</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> SKU Description</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", width: "4%" }}>
                <b>UoM</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Label Date</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Exp. Date</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Serial</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Batch</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Remarks</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b> Qty.</b>
              </td>
            </tr>


            {this.state.Table1.length ? this.state.Table1.map((res: any, key: any) => (
              <>
                <tr style={{ height: "15px", fontSize: '12px' }}>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {key + 1}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.MCode}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.ItemDesc}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.UOM}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.MfgDate}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.ExpDate}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.SerialNo}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.BatchNo}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.Remarks}
                  </td>
                  <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                    {res.PickedQuantity}
                  </td>
                </tr>
              </>
            )) : <></>}

            <tr style={{ height: "15px", fontSize: '13px' }}>
              <td colSpan={9} style={{ border: "1px solid #d3d3d3 ", textAlign: "right" }}>
                <b>Total For Order  &nbsp;&nbsp;</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                <b>{this.state.TotalPickedQuantity}</b>
              </td>
            </tr>
            <tr style={{ height: "15px" }}>
              <td style={{ border: "none" }}>
                <h4>
                  Shipping Information
                </h4>
              </td>
              <td >
              </td>
            </tr>
            <tr style={{ height: "15px" }}>
              <td >
                <h4>
                  Loading Information
                </h4>
              </td >
              <td >
              </td>
            </tr>
          </table>
          <div style={{ position: "fixed", bottom: "0", width: "98%" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
              <p>Packing Slip Number:  {this.state.PackingSlipNo}</p>
              <p>Printed On : {this.state.date.slice(0, 10)}</p>
              <p>www.FalconWMS.com</p>
            </div>
          </div>
        </div>

      </div>
    );
  }

}
export default withTranslation()(DeliveryPackSlip);
