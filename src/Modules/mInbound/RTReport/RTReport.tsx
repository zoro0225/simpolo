import { Row, Col, Layout, Button, Table, Card, Tag, Select, Modal } from "antd";
import { SearchOutlined, PrinterFilled } from "@ant-design/icons";
import React from "react";
import { RTReportStoreCreation } from "./RTReportStore.store";
import { observer } from "mobx-react";
import { Service } from "../../../common/axiosSetup";
import { IKeyValueData } from "../RevertInbound/RevertInboundUtils";
import { RTReportService } from "./RTReportService.service";
import RollbackOutlined from "@ant-design/icons/lib/icons/RollbackOutlined";
import { Link, NavLink } from "react-router-dom";
import QRCodeComponent from "../../../common/BarCodeQRCode/QRCodeComponent";
import BarCodeComponent from "../../../common/BarCodeQRCode/BarCodeComponent";
import './../../../Css/RTRReports.css'
import { LoginStoreCreation } from "../../General/Login/LoginStore.store";
import { UserInfoEntity } from "../../General/Login/LoginUtils";
import StickyText from "../../../common/StickyText/StickyText";
import { pageSizeOptions } from "../../../Auth/Api/Env";
import Autocomplete from "../../../common/AutoComplete/MerlinAutoComplete";
import { withTranslation } from 'react-i18next';
import { CommonAutoCompleteServices } from "../../../common/AutoCompleteSeivices/CommonAutoCompleteServices.service";
import { LoadPrintScript } from './../../../common/PrintService/PrintService';
import PrintLabelCommonComponent from "../../../common/PrintService/PrintLabelCommonComponent";
const { Content } = Layout;
const { Option } = Select
declare global {
  interface Window {
    printLables(cmds: string): void;
    getPrintersListManually(): void;
  }
}
interface IRTReport {
  dropdownData: any;
  sticky_show: boolean;
  sticky_message: string;
  sticky_type: string;
  sticky_title: string;
  LB: string;
  PrinterID: number;
  StoreRefNo: string;
  DocReceivedDate: string;
  TenantName: string;
  TenantID: number;
  Location: string;
  WHCode: string;
  SupplierName: string;
  PTypeID: number;
  MaterialMasterID: number,
  MCode: string,
  checked: boolean,
  selectedKeys: any,
  SelectLType: string,
  LTypeID: number,
  RTReportTableData: [],
  LabelDropdownData: any,
  LabelTypeID: number,
  LabelType: string,
  printdesc: string,
  Table: any,
  date: string,
  PrintersDropdownData: any,
  PrinterName: string,
  PrinterIP: string
  WarehouseID: number
  SelectPrintType: string,
  PTypeID_Value: string
  PrintersPort:number
  PrintConfirm:boolean
  IsPurchaseOrder:number
}

@observer
class RTReport extends React.Component<any, IRTReport> {
  columns: any = [];
  data: any = [];
  Service: Service;
  CommonAutocompleteServiceobj: CommonAutoCompleteServices;
  RTReportServiceobj: RTReportService;
  ReceivingTallyReportEntityObject: any = [];
  SKUEntityObject: any = [];
  LabelEntityObject: any = [];
  LableDropdownEntityObject: any = [];
  UserInfo: UserInfoEntity;
  constructor(props: any) {
    super(props);
    this.Service = new Service();
    this.RTReportServiceobj = new RTReportService();
    this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
    const { jwtToken } = LoginStoreCreation;
    this.UserInfo = JSON.parse(jwtToken);
    this.state = {
      dropdownData: [],
      sticky_show: false,
      sticky_message: "",
      sticky_type: "",
      sticky_title: "",
      LB: "",
      PrinterID: 0,
      StoreRefNo: "",
      DocReceivedDate: "",
      TenantName: "",
      TenantID: 0,
      Location: "",
      WHCode: "",
      SupplierName: "",
      PTypeID: 0,
      MaterialMasterID: 0,
      MCode: "",
      checked: true,
      selectedKeys: [],
      SelectLType: '',
      LTypeID: 0,
      RTReportTableData: [],
      LabelTypeID: 0,
      LabelType: "",
      LabelDropdownData: [],
      printdesc: "",
      Table: [],
      date: new Date().toLocaleString("en-AU"),
      PrintersDropdownData: [],
      PrinterName: "",
      PrinterIP: "0",
      SelectPrintType: "Use Default Printer",
      WarehouseID: 0,
      PTypeID_Value: "1",
      PrintersPort: 0,
      PrintConfirm: false,
      IsPurchaseOrder: 0
    };
    this.columns = [
      {
        title: `${this.props.t('RTReport.Line')}`, dataIndex: "LineNumber",
        fixed: 'left',
        align: 'right',
        width: 90
      },
      // {
      //   title: <div>{this.props.t('RTReport.SKU')}<div className="SKUDesc">{this.props.t('RTReport.Description')}</div></div>,
      //   dataIndex: "",
      //   fixed: 'left',
      //   width: 180,
      //   render: (text: any, record: any, index: any) => {
      //     return (
      //       <div className="barcode_size" style={{ overflowWrap: 'normal', width: '100%' }}>
      //         <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
      //         <p className="SKUDesc">({record.MDescription})</p>
      //       </div>
      //     );
      //   },
      // },
      // {  title: `${this.props.t('RTReport.SKU_Desc')}`, dataIndex: 'MCode',
      //           render: (text: any, record: any, index: any) =>
      //           <span>
      //               {record.MCode}<br/><span className='SKUDesc'>( {record.MDescription} )</span>
      //           </span>
      //       },
      // {
      //   title: `${this.props.t('RTReport.Qr_Code')}`,
      //   dataIndex: "",
      //   fixed: 'left',
      //   //width: 100,
      //   render: (text: any, record: any, index: any) => {
      //     return (
      //       <span className="">
      //         {
      //           record.MCode === "" ? "" : record.SupplierInvoiceDetailsID === null ? "" : <QRCodeComponent code={record.MCode} />
      //         }
      //       </span>
      //     );
      //   },
      // },
      {
        title: <div>SKU-QR Code<div className="SKUDesc">{this.props.t('RTReport.Description')}</div></div>,
        dataIndex: "",
        fixed: 'left',
        width: 350,
        render: (text: any, record: any, index: any) => {
          return (
            <span className="">
              {
                record.MCode === "" ? "" : (
                  index % 2 === 0 ? // Check if the index is even
                    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <div className="barcode_size" style={{ overflowWrap: 'normal', width: '100%' }}>
                        <Tag color={record.IsVstore === 0 ? 'green' : "red"} key={index}>
                          <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                          <p className="SKUDesc">({record.MDescription})</p>
                        </Tag>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <QRCodeComponent code={`${record.MCode || ""}|${record.BatchNo || ""}||${record.MfgDate || ""}|${record.ExpDate || ""}|${record.ProjectRefNo || ""}||${record.Grade || ""}|${record.LineNumber || ""}|1|1`} size={70} />
                      </div>
                    </div>
                    :
                    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <div style={{ textAlign: 'left' }}>
                        <QRCodeComponent code={`${record.MCode || ""}|${record.BatchNo || ""}||${record.MfgDate || ""}|${record.ExpDate || ""}|${record.ProjectRefNo || ""}||${record.Grade || ""}|${record.LineNumber || ""}|1|1`} size={70} />
                      </div>
                      <div className="barcode_size" style={{ overflowWrap: 'normal', width: '100%', textAlign: 'right' }}>
                        <Tag color={record.IsVstore === 0 ? 'green' : "red"} key={index}>
                          <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                          <p className="SKUDesc">({record.MDescription})</p>
                        </Tag>
                      </div>
                    </div>
                )
              }
            </span>
          );
        },
      },
      { title: `Grade`, dataIndex: "Grade" },
      {
        title: `${this.props.t('RTReport.Revd_Qty_Inv_Qty')}`,
        dataIndex: "",
        align: 'right',
        width: 150,
        render: (text: any, record: any, index: any) => {
          return (
            <span> {`${record.ReceivedQty === null ? 0 : record.ReceivedQty} / ${record.InvoiceQuantity === null ? 0 : record.InvoiceQuantity} `}</span>
          );
        },
      },
      {
        title: `${this.props.t('RTReport.PO_Invoice')}`,
        dataIndex: "",
        // width: 115,
        render: (text: any, record: any, index: any) => {
          return (
            <span> {`${record.PONumber} / ${record.InvoiceNumber} `}</span>
          );
        },
      },
      { title: `${this.props.t('RTReport.Kit_Code')}`, dataIndex: "KitCode" },
      { title: `${this.props.t('RTReport.GRN')}`, dataIndex: "GRNNumber", },
      { title: `${this.props.t('RTReport.Batch_No')}`, dataIndex: "BatchNo" },
      { title: `${this.props.t('RTReport.Serial_No')}`, dataIndex: "SerialNo" },
      { title: `${this.props.t('RTReport.Mfg_Date')}`, dataIndex: "MfgDate" },
      { title: `${this.props.t('RTReport.Exp_Date')}`, dataIndex: "ExpDate" },
      { title: `${this.props.t('RTReport.Proj_Ref_No')}`, dataIndex: "ProjectRefNo" },
      {
        title: `${this.props.t('RTReport.MRP')}`, dataIndex: "", align: 'right',
        render: (text: any, record: any, index: any) => {
          return (
            <span> {record.MRP === "0" ? '' : record.MRP}</span>
          );
        },
      },
      { title: `${this.props.t('RTReport.HU_Size')}`, dataIndex: "HUSize", align: 'right' },
      { title: `${this.props.t('RTReport.Length')}`, dataIndex: "MLength", align: 'right' },
      { title: `${this.props.t('RTReport.Width')}`, dataIndex: "MWidth", align: 'right' },
      { title: `${this.props.t('RTReport.Height')}`, dataIndex: "MHeight", align: 'right' },
      { title: `${this.props.t('RTReport.Volume')}`, dataIndex: "Volume", align: 'right' },
      {
        title: `${this.props.t('RTReport.BUoM_Qty')}`,
        dataIndex: "",
        align: 'center',
        render: (text: any, record: any, index: any) => {
          return <span> {`${record.BUoM} / ${record.BUoMQty} `}</span>;
        },
      },
      {
        title: `${this.props.t('RTReport.IUoM_Qty')}`,
        dataIndex: "",
        align: 'center',
        render: (text: any, record: any, index: any) => {
          return <span> {`${record.InvUoM} / ${record.InvUoMQty} `}</span>;
        },
      },
      {
        title: `${this.props.t('RTReport.Receive')}`,
        dataIndex: "",
        key: "7",
        fixed: 'right',
        width: 80,
        render: (text: any, record: any, index: any) => <>{
          RTReportStoreCreation.RTReprtStatus === -1 ? "" :

            <Link target="_blank" className='disabled-link'
              to={`${`/Inbound/GoodsIn`}/${record.InboundID}/${record.MaterialMasterID
                }/${record.LineNumber}/${record.POHeaderID}/${record.SupplierInvoiceID
                }/${record.SupplierInvoiceDetailsID}`}
            >
              <span>{this.props.t('RTReport.Receive')}</span>
            </Link>
        }</>
      },
      {
        title: `${this.props.t('RTReport.Print_Qty')}`,
        dataIndex: "PrintQty",
        key: "8",
        fixed: 'right',
        // width: 100,
        render: (text: any, record: any) => (
          <input
            type="text"
            name="PrintQty"
            autoComplete="off"
            value={text === 0 || text === '0' ? "" : text}
            className="table_input_text"
            onChange={(e) => { this.handleChangeQty(e, record) }}
          />
        ),
      },
    ];
  }
  onChange = (e: any) => {
    //console.log('checked = ', e.target.checked);
    this.setState({
      checked: e.target.checked,
    });
  };

  setPrint = (cb: any) => {

    var cell = cb.parentNode;
    cell.className = cb.checked ? "print" : "noprint";
  }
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

  SelectPrinter(e: any) {
    // 
    var val = Number(e);
    this.setState({ PrinterID: val });
  }

  SKUAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({ MaterialMasterID: 0, MCode: "", dropdownData: [] });
    }
    var ReceivingTallyReportEntityObject = {
      inboundID: Number(this.props.match.params.inbid),
      mCode: ""
    };
    const getData: any = await RTReportStoreCreation.getReceivingTallyReportStore(ReceivingTallyReportEntityObject);
    var tempData: any = [];
    for (var i = 0; i < getData.length; i++) {
      tempData.push({ key: getData[i].MaterialMasterID, value: getData[i].MCode });
    }
    this.setState({ dropdownData: tempData });
  };
  onSelectSKU = (data: IKeyValueData[]) => {
    this.setState({ MaterialMasterID: data[0].key, MCode: data[0].value });
  };
  PrinterAutoComplete = async () => {
    let PrinterDropdownEntityObject = {
    };
    const res: any = await this.CommonAutocompleteServiceobj.GetPrinterListService(PrinterDropdownEntityObject);
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].DeviceIP,
          value: getData[i].ClientResourceName,
        });
      }
    }
    this.setState({ PrintersDropdownData: tempData });
  }
  onSelectPrinter = (data: any) => {
    this.setState({ PrinterIP: data[0].key, PrinterName: data[0].value });
  }
  LBAutoComplete = async (prefix: string) => {
    if (prefix === "") {
      this.setState({
        LabelTypeID: 0,
        LabelType: ""
      });
    }
    this.LableDropdownEntityObject = {
    };
    const res: any = await this.CommonAutocompleteServiceobj.getBarCodeLabelDropdownService(
      this.LableDropdownEntityObject
    );
    var getData = JSON.parse(res.data.result);
    var tempData = [];
    if (res.status === 200) {
      for (var i = 0; i < getData.length; i++) {
        tempData.push({
          key: getData[i].TenantBarcodeTypeID,
          value: getData[i].LB,
        });
      }
    }
    this.setState({ LabelDropdownData: tempData });
  };
  onSelectLabel1 = (data: IKeyValueData[]) => {
    this.setState({ LabelTypeID: data[0].key, LabelType: data[0].value });
  };
  handleChangeQty(e: any, record: any) {
    var PrintQty = Number(e.target.value);
    if (e.target.value === "") {
      var index = this.state.RTReportTableData.findIndex((item: any) => item.LineNumber === record.LineNumber);
      if (index > -1) {
        var RTReportTableData: any = [...this.state.RTReportTableData];
        RTReportTableData[index].PrintQty = "";
        this.setState({ RTReportTableData: RTReportTableData, sticky_show: false })
      }
    }
    else {
      const re = /^([1-9][0-9]*)$/;
      if (re.test(e.target.value)) {
        var index1 = this.state.RTReportTableData.findIndex((item: any) => item.LineNumber === record.LineNumber);
        if (index1 > -1) {
          var RTReportTableData1: any = [...this.state.RTReportTableData];
          RTReportTableData1[index1].PrintQty = PrintQty
          this.setState({ RTReportTableData: RTReportTableData1, sticky_show: false })
        }
      }
    }
    // else {
    //     var index = this.state.RTReportTableData.findIndex((item: any) => item.UniqueID === record.UniqueID);
    //     if(index) {
    //       var RTReportTableData: any =  [...this.state.RTReportTableData];
    //       RTReportTableData[index].PrintQty = PrintQty
    //       this.setState({RTReportTableData: RTReportTableData,sticky_show:false})
    //     }
    // }
  }
  onSelectChange = (selectedRowKeys: any, selectedKeys: any) => {
    this.setState({ selectedKeys, sticky_show: false });
  };
  // SelectLableType = (event: any) => {
  //   if (event === "0") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "Select Label", sticky_show: false })
  //   }
  //   else if (event === "4") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "QRCode 3.00 * 3.00(203.00)", sticky_show: false })
  //   }
  //   else if (event === "7") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "Barcode 3.00 * 3.00(203.00)", sticky_show: false })
  //   }
  //   else if (event === "9") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "QRCode 2.00 * 1.00(203.00)", sticky_show: false })
  //   }
  //   else if (event === "10") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "Location 1.00 * 1.00(203.00)", sticky_show: false })
  //   }
  //   else if (event === "11") {
  //     this.setState({ LTypeID: Number(event), SelectLType: "Container 1.00 * 1.00(203.00)", sticky_show: false })
  //   }
  // }
  GetSearch = async () => {
    var ReceivingTallyReportEntityObject = {
      inboundID: Number(this.props.match.params.inbid),
      mCode: this.state.MCode
    };
    const RTReportTableData: any = await RTReportStoreCreation.getReceivingTallyReportStore(ReceivingTallyReportEntityObject);
    this.setState({
      RTReportTableData: RTReportTableData
    });
  }
  printpage = async (record: any) => {

    var htmlToPrint = '' +
      '<style type="text/css">' +

      '</style>';

    var divContents = document.getElementById("packingslip")?.innerHTML;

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
  componentDidMount = async () => {
    document.title = "FalconWMS - RTR Report"
    setTimeout(function () {
      LoadPrintScript()
    }, 3000);
    this.ReceivingTallyReportEntityObject = {
      inboundID: Number(this.props.match.params.inbid),
      accountID: this.UserInfo.AccountID,
      tenantID: this.UserInfo.TenantID
    };
    var GetData: any = await RTReportStoreCreation.getReceiveTallySheetDataStore(this.ReceivingTallyReportEntityObject);
    if (GetData.length) {
      var ReceivingTallyReportEntityObject = {
        inboundID: Number(this.props.match.params.inbid),
        mCode: ""
      };
      const RTReportTableData: any = await RTReportStoreCreation.getReceivingTallyReportStore(ReceivingTallyReportEntityObject);
      this.setState({
        ...GetData[0],
        RTReportTableData: RTReportTableData ? RTReportTableData : [], IsPurchaseOrder:RTReportTableData[0]?.IsPurchaseOrder
      });
    }
  }
  SelectPrinterType = (event: any) => {
    if (event === "1") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "2") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_installed_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "3") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_IPEthernet_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
    }
    else if (event === "4") {
      this.setState({ PTypeID: Number(event), SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_an_JS_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "" })
      window.getPrintersListManually()
    }
  }
  closePrintPopup=()=>{
    this.setState({...this.state,PrintConfirm:false,sticky_show:false});
  }
  printConfirmation = () => {
    // if (this.state.PTypeID === 2) {
    //   if (this.state.PrinterIP === "0") {
    //     this.stickyText(true, 'warning', 'Warning', "Please select Printer");
    //     return false;
    //   }
    // }
    // if (this.state.PTypeID === 3) {
    //   if (this.state.PrinterIP === "0") {
    //     this.stickyText(true, 'warning', 'Warning', "Please enter Printer IP Address");
    //     return false;
    //   }
    //   if (this.state.PrintersPort === 0) {
    //     this.stickyText(true, 'warning', 'Warning', "Please enter Printer Port Number");
    //     return false;
    //   }
    // }
    // if (this.state.PTypeID === 4) {
    //   const PrinterValue: any = document.getElementById('lstPrinters');
    //   if (PrinterValue.value === "List of Printers") {
    //     this.stickyText(true, 'warning', 'Warning', "Please select Printer");
    //     return false;
    //   }
    // }
    // if (this.state.LabelTypeID === 0) {
    //   this.stickyText(true, 'warning', 'Warning', `${this.props.t('RTReport_StickyMsg.Please_select_label_type')}`);
    //   return false;
    // }
    if (this.state.selectedKeys.length === 0) {
      this.stickyText(true, 'warning', 'Warning', `${this.props.t('RTReport_StickyMsg.Please_select_at_least_one_record')}`);
      return false;
    }
    var selectedKeys: any = this.state.selectedKeys;
    for (var i = 0; i < selectedKeys.length; i++) {
      if (selectedKeys[i].PrintQty === 0 || selectedKeys[i].PrintQty === "" || selectedKeys[i].PrintQty === undefined || selectedKeys[i].PrintQty === null) {
        this.stickyText(true, 'warning', 'Warning', `${this.props.t('RTReport_StickyMsg.Please_enter_print_quantity')}`);
        return false;
      }
    }
    this.setState({ PrintConfirm: true, sticky_show: false });
  }
  print = async (data:any,printerData:any) => {
    // if (this.state.PTypeID === 2) {
    //   if (this.state.PrinterIP === "0") {
    //     this.stickyText(true, 'warning', 'Warning', "Please select Printer");
    //     return false;
    //   }
    // }
    // if (this.state.PTypeID === 3) {
    //   if (this.state.PrinterIP === "0") {
    //     this.stickyText(true, 'warning', 'Warning', "Please enter Printer IP Address");
    //     return false;
    //   }
    //   if (this.state.PrintersPort === 0) {
    //     this.stickyText(true, 'warning', 'Warning', "Please enter Printer Port Number");
    //     return false;
    //   }
    // }
    // if (this.state.PTypeID === 4) {
    //   const PrinterValue: any = document.getElementById('lstPrinters');
    //   if (PrinterValue.value === "List of Printers") {
    //     this.stickyText(true, 'warning', 'Warning', "Please select Printer");
    //     return false;
    //   }
    // }
    // if (this.state.LabelTypeID === 0) {
    //   this.stickyText(true, 'warning', 'Warning', `${this.props.t('RTReport_StickyMsg.Please_select_label_type')}`);
    //   return false;
    // }
    // if (this.state.selectedKeys.length === 0) {
    //   this.stickyText(true, 'warning', 'Warning', `${this.props.t('RTReport_StickyMsg.Please_select_at_least_one_record')}`);
    //   return false;
    // }
    var selectedKeys: any = this.state.selectedKeys;
    var RTR_ReportPrintLabels = []
    for (var i = 0; i < selectedKeys.length; i++) {
      RTR_ReportPrintLabels.push({
        MfgDate: selectedKeys[i]?.MfgDate === null || selectedKeys[i]?.MfgDate === undefined ? "" : selectedKeys[i]?.MfgDate,
        ExpDate: selectedKeys[i]?.ExpDate === null || selectedKeys[i]?.ExpDate === undefined ? "" : selectedKeys[i]?.ExpDate,
        SerialNo: selectedKeys[i]?.SerialNo === null || selectedKeys[i]?.SerialNo === undefined ? "" : selectedKeys[i]?.SerialNo,
        BatchNo: selectedKeys[i]?.BatchNo === null || selectedKeys[i]?.BatchNo === undefined ? "" : selectedKeys[i]?.BatchNo,
        ProjectRefNo: selectedKeys[i]?.ProjectRefNo === null || selectedKeys[i]?.ProjectRefNo === undefined ? "" : selectedKeys[i]?.ProjectRefNo,
        MCode: selectedKeys[i]?.MCode === null || selectedKeys[i]?.MCode === undefined ? "" : selectedKeys[i]?.MCode,
        LineNo: selectedKeys[i]?.LineNumber === null || selectedKeys[i]?.LineNumber === undefined ? "" : selectedKeys[i]?.LineNumber.toString(),
        MRP: selectedKeys[i]?.MRP === null || selectedKeys[i]?.MRP === undefined ? "" : selectedKeys[i]?.MRP,
        KitCode: selectedKeys[i]?.KitCode === null || selectedKeys[i]?.KitCode === undefined ? "" : selectedKeys[i]?.KitCode,
        LabelType: "",
        HUNo: "0",
        Grade: selectedKeys[i]?.Grade === null || selectedKeys[i]?.Grade === undefined ? "" : selectedKeys[i]?.Grade,
        HUSize: selectedKeys[i]?.HUSize === null || selectedKeys[i]?.HUSize === undefined ? "0" : selectedKeys[i]?.HUSize.toString(),
        PrintQty: selectedKeys[i]?.PrintQty.toString(),
        Size:selectedKeys[i]?.Size || ""
      })
    }
    let PrintServiceEntityObject = {
      rtR_labelprint: RTR_ReportPrintLabels,
      RtrSecondLabelPrint:data,
      labelID: printerData?.LabelTypeID.toString(),
      ipaddress: printerData?.PrinterIP.toString(),
      printername: printerData?.PrinterName,
      printertype: printerData?.PTypeID,
      port: printerData?.PrintersPort,
      WarehouseID: this.state.WarehouseID,
      IsPurchaseOrder:this.state.IsPurchaseOrder,
      InboundID: this.props.match.params.inbid,
      isSecondaryLabelprint: printerData?.isSecondaryLabelprint
    }
    const res: any = await this.RTReportServiceobj.PrintService(PrintServiceEntityObject)
    if (res.data.isError || res.data.result === '') {
      this.stickyText(true, 'error', 'Error', `${this.props.t('RTReport_StickyMsg.Error_while_Printing')}`);
      return false;
    }
    if (printerData?.PTypeID !== 4) {
      this.stickyText(true, 'success', 'Success', `${this.props.t('RTReport_StickyMsg.Successfully_Printed')}`);
      setTimeout(()=>{
        this.setState({...this.state,PrintConfirm:false,sticky_show:false});
      },3000)
    }
    else {
      var PrintCMD = res.data.result;
      window.printLables(PrintCMD);
      this.stickyText(true, 'success', 'Success', `${this.props.t('RTReport_StickyMsg.Successfully_Printed')}`);
      setTimeout(()=>{
        this.setState({...this.state,PrintConfirm:false,sticky_show:false});
      },3000)
    }
  };
  public handleChange = (e: any) => {
    var input = e.target.value.replace(/ +/g, ' ');
    if (input === ' ') {
      input = '';
    }
    else {
      this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
    }
  }
  handlingError=(data:any)=>{
    this.stickyText(data.visible,data.Type,data.Types,data.message);
    return false;
  }
  render() {
    const { RTReportTableData, selectedKeys } = this.state;
    const { t } = this.props;
    const rowSelection = { selectedKeys, onChange: this.onSelectChange };
    return (
      <div>
        <Content style={{ margin: "12px 12px" }} >
          <div className="site-layout-background layout_height NavBar2 " >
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
            <Card>
              <Row gutter={24} className="Row">
                <Col span={6}>
                  <div className="logo1">
                    {/* <img src={Path} alt="logo1" /> */}
                  </div>
                </Col>
                <Col span={12}>
                  <h1 style={{ textAlign: "center" }}>{t('RTReport.Receiving_Tally_Report')}</h1>
                </Col>
                <Col className="gutter-row button-alignment  " span={6}>

                  <div className="NavBar">
                    <NavLink
                      className="nav-link "
                      exact
                      to="/Inbound/InboundTracking"
                    >
                      <Button>
                        <RollbackOutlined />
                        {t('RTReport.Back_To_List')}{" "}
                      </Button>
                    </NavLink>
                    <Button onClick={this.printpage}>{t('RTReport.Print')} <PrinterFilled /></Button>
                  </div>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={24}>
                  <Card>
                    <Row gutter={16}>
                      <Col span={8}>
                        <div className="">
                          <p> <b>{t('RTReport.Store_Ref_No')}</b>&nbsp;{this.state.StoreRefNo}</p>
                          {this.state.StoreRefNo === "" ? (
                            ""
                          ) : (
                            <BarCodeComponent code={this.state.StoreRefNo} />
                          )}
                        </div>
                      </Col>
                      <Col span={8}>
                        <Row gutter={4}>
                          <Col span={8} className = "RTRHeaderRowsCols">
                            <p><b>{t('RTReport.Tenant')}</b></p>
                          </Col>
                          <Col span={12} className = "RTRHeaderRowsCols">
                            <p>: {this.state.TenantName}</p>
                          </Col>
                        </Row>
                        <Row gutter={4}>
                          <Col span={8} className="RTRHeaderRowsCols">
                            <p> <b>{t('RTReport.Warehouse')}</b></p>
                          </Col>
                          <Col span={12} className = "RTRHeaderRowsCols">
                            <p>: {this.state.WHCode}</p>
                          </Col>
                        </Row>
                        <Row gutter={4}>
                          <Col span={8} className = "RTRHeaderRowsCols">
                            <p><b>{t('RTReport.Document_Date')}</b></p>
                          </Col>
                          <Col span={12} className = "RTRHeaderRowsCols">
                            <p>: {this.state.DocReceivedDate}</p>
                          </Col>
                        </Row>
                      </Col>
                      <Col span={8}>
                        <Row gutter={4}>
                          <Col span={8} className = "RTRHeaderRowsCols">
                            <p> <b>{t('RTReport.Supplier')}</b></p>
                          </Col>
                          <Col span={12} className = "RTRHeaderRowsCols">
                            <p>: {this.state.SupplierName}</p>
                          </Col>
                        </Row>
                        <Row gutter={4}>
                          <Col span={8} className = "RTRHeaderRowsCols">
                            <p> <b>{t('RTReport.Dock')}</b></p>
                          </Col>
                          <Col span={12} className = "RTRHeaderRowsCols">
                            <p>: {this.state.Location}</p>
                          </Col>
                        </Row>
                        <Row>
                          {this.state.Location === "" ? (
                            ""
                          ) : (
                            <BarCodeComponent code={this.state.Location} />
                          )}
                        </Row>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              </Row>
              <Row gutter={24} >
                {/* <Col className="gutter-row" span={5}>
                  <div className="divFlex">
                    <Select value={this.state.SelectPrintType}
                      defaultValue={this.state.PTypeID_Value}
                      key={this.state.PTypeID_Value}
                      style={{ width: 120 }}
                      onChange={(event) => this.SelectPrinterType(event)}
                      getPopupContainer={(trigger: any) => trigger.parentElement}
                    >
                      <Option value="1">Use Default Printer</Option>
                      <Option value="2">Use an installed Printer</Option>
                      <Option value="3">Use an IP/Ethernet Printer</Option>
                      <Option value="4">Use JS Printer</Option>
                    </Select>
                    <label className="required-label-dropdown-label">Printer</label>
                  </div>
                </Col>
                {
                  this.state.PTypeID === 2 ?
                    <Col className="gutter-row" span={5}>
                      <div className="divFlex">
                        <Autocomplete
                          options={this.state.PrintersDropdownData}
                          onValueSelect={this.onSelectPrinter}
                          defaultValue={this.state.PrinterName === null ? "" : this.state.PrinterName}
                          AutocompleteOnChange={this.PrinterAutoComplete}
                          aPICallRequired={true}
                          PrefixMinLenght={0}
                          key={this.state.PrinterName}
                          label={t('RTReport.List_of_Printers')}
                        />
                        <SearchOutlined className="Icon_Align" />
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    :
                    null
                }
                {
                  this.state.PTypeID === 3 ?
                    <Col className="gutter-row" span={5}>
                      <div className="divFlex">
                        <input type="text" required
                          name="PrinterIP"
                          autoComplete="off"
                          onChange={this.handleChange}
                          value={this.state.PrinterIP === "0" ? '' : this.state.PrinterIP}
                        />
                        <label>Printer's IP Address:</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    :
                    null
                }
                {
                  this.state.PTypeID === 3 ?
                    <Col className="gutter-row" span={5}>
                      <div className="divFlex">
                        <input type="text" required
                          name="PrintersPort"
                          autoComplete="off"
                          onChange={this.handleChange}
                          value={this.state.PrintersPort === 0 ? '' : this.state.PrintersPort}
                        />
                        <label>Printer's Port:</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    :
                    null
                }
                {
                  this.state.PTypeID === 4 ?
                    <Col className="gutter-row" span={5}>
                      <div className="divFlex">
                        <select id="lstPrinters">
                          <option >{t('MaterialMasterList.List_of_Printers')}</option>
                        </select>
                        <label className="required-label-dropdown-label">Printer</label>
                        <span className="required-label"></span>
                      </div>
                    </Col>
                    :
                    null
                }
                <Col className="gutter-row" span={5}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.LabelDropdownData}
                      onValueSelect={this.onSelectLabel1}
                      defaultValue={this.state.printdesc}
                      AutocompleteOnChange={this.LBAutoComplete}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key="printdesc"
                      label={t('RTReport.Label_Type')}
                    />
                    <SearchOutlined className="Icon_Align" />
                    <span className="required-label"></span>
                  </div>
                </Col>
                {this.state.PTypeID === 2 || this.state.PTypeID === 4 ?
                  <Col className="gutter-row" span={6}></Col>
                  : this.state.PTypeID === 3 ? <Col className="gutter-row" span={1}></Col> :
                    <Col className="gutter-row" span={11}></Col>
                } */}
                {/* <Col className="gutter-row button-alignment" span={3}>
                  <Button onClick={this.printConfirmation}>
                    {t('RTReport.Print_Label')}<PrinterFilled />
                  </Button>
                </Col> */}
              </Row>
              <Row gutter={16}>
                <Col className="gutter-row" span={6}>
                  <div className="divFlex">
                    <Autocomplete
                      options={this.state.dropdownData}
                      onValueSelect={this.onSelectSKU}
                      AutocompleteOnChange={this.SKUAutoComplete}
                      defaultValue={this.state.MCode}
                      aPICallRequired={true}
                      PrefixMinLenght={0}
                      key={this.state.MCode}
                      label={t('RTReport.Search')}
                    /><SearchOutlined className="Icon_Align" />
                  </div>
                </Col>
                <Col className="gutter-row" span={10}></Col>
                <Col className="gutter-row button-alignment " span={8}>
                  <div className="NavBar">
                    <Button onClick={() => this.GetSearch()}>{t('RTReport.Search')} <SearchOutlined className="NavBar" />
                    </Button>
                    <Button onClick={this.printConfirmation}>
                      {t('RTReport.Print_Label')}<PrinterFilled />
                    </Button>
                  </div>
                </Col>
              </Row>
              <Row gutter={16} >
                <Col span={24} className='Table_Scroll'>
                  {/* <div className="check"> */}
                  <Table
                    rowKey="LineNumber"
                    columns={this.columns}
                    rowSelection={rowSelection}
                    dataSource={RTReportTableData}
                    className="table-striped-rows"
                    // className="Table_Scroll NavBar1 print RTRPage"
                    scroll={{ x: 3200 }}
                    pagination={{
                      style: { zIndex: 99999999999999 },
                      pageSizeOptions: pageSizeOptions,
                      showSizeChanger: true,
                      defaultPageSize: 25,
                      hideOnSinglePage: RTReportTableData !== undefined ? RTReportTableData.length <= 25 ? true : false : true
                    }}
                  />
                  {/* </div> */}
                </Col>
              </Row>
            </Card>
          </div>
        </Content>
        <Modal
        title='Print Label Details'
        className="HideFooterModal"
        visible={this.state.PrintConfirm}
        onCancel={this.closePrintPopup}
        width={900}
        footer={[]}
        >
          <PrintLabelCommonComponent handleError={this.handlingError} onPrint={this.print} IsPrintQtyRequired = {0} Is2ndLabelDataRequired = {this.state.IsPurchaseOrder}/>
        </Modal>
        {/* packingslipnonne */}
        <div id="packingslip" className="packingslipnonne" style={{ width: "100%" }}>

          <div className="logo1" >
            {/* <img src={Path} style={{ width: "22%", height: "72px", float: "left", marginTop: "40px" }} alt="logo1" /> */}
            <h5 className="fontPoppins" style={{ width: "77%", textAlign: "center", }}>{t('RTReport.Receiving_Tally_Report')}</h5>
            <br />
            <br />
          </div>

          <div>
            <div style={{ float: "left", marginLeft: '2px', fontSize: '15px' }}>
              <b>{t('RTReport.Store_Ref_No')}</b>
              {this.state.StoreRefNo}
              <br />
              <div style={{ float: "left", marginLeft: '-5px' }}>
                {this.state.StoreRefNo === "" ? (
                  ""
                ) : (
                  <BarCodeComponent code={this.state.StoreRefNo} />
                )}
              </div>
            </div>


            <div style={{ float: "right", marginRight: '-8px', fontSize: '13px', marginTop: '-80px' }}>
              <table>
                <tr>
                  <td>
                    {t('RTReport.Tenant')}
                  </td>
                  <td>
                    : <b style={{ fontWeight: "normal" }}>{this.state.TenantName}</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    {t('RTReport.WH_Code')}
                  </td>
                  <td>
                    : <b style={{ fontWeight: "normal" }}> {this.state.WHCode} </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    {t('RTReport.Document_Date')}
                  </td>
                  <td>
                    : <b style={{ fontWeight: "normal" }}> {this.state.DocReceivedDate} </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    {t('RTReport.Supplier')}
                  </td>
                  <td>
                    : <b style={{ fontWeight: "normal" }}> {this.state.SupplierName} </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    {t('RTReport.Dock')}
                  </td>
                  <td>
                    : <b style={{ fontWeight: "normal" }}> {this.state.Location} </b>
                  </td>
                </tr>
              </table>
              {this.state.Location === "" ? (
                ""
              ) : (
                <BarCodeComponent code={this.state.Location} />
              )}
              <br />
              <br />
            </div>

          </div>


          <table className="packingslip" style={{ width: "100%", marginBottom: "10px", height: "15px", borderCollapse: "collapse", maxWidth: '1440px', minWidth: '1000px' }}>


            <tr style={{ height: "15px" }}>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Line')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}><div>SKU-QR Code<div style={{ color: "blue" }}>{this.props.t('RTReport.Description')}</div></div></b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.PO_Invoice')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Kit_Code')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.GRN')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Batch_No')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Serial_No')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Mfg_Date')}</b>
              </td>
              {/* <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Exp_Date')}</b>
              </td> */}
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Proj_Ref_No')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.MRP')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Volume')}</b>
              </td>
              {/* <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.HU_Size')}</b>
              </td> */}
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.BUoM_Qty')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.IUoM_Qty')}</b>
              </td>
              <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", padding: "5px" }}>
                <b style={{ fontWeight: 600, fontSize: '13px' }}>{t('RTReport.Revd_Qty_Inv_Qty')}</b>
              </td>
            </tr>


            <>
              {this.state.RTReportTableData.map((record: any, index: any) => (
                <>
                  <tr style={{ height: "15px", lineHeight: 'normal' }}>
                    <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", padding: "0px 4px 0px 4px", fontSize: '13px' }}>
                      {record.LineNumber}
                    </td>
                    {
                      (index % 2 === 0 ? <td style={{ border: "1px solid #d3d3d3 ", padding: "12px 8px 12px 8px", fontSize: '13px' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div className="barcode_size" style={{ overflowWrap: 'normal', textAlign: "left", width: '60%' }}>
                            <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                            <p style={{ color: "blue" }}>({record.MDescription})</p>
                          </div>
                          <div style={{ width: 'auto' }}>
                            {
                              record.MCode === "" ? "" : record.MCode === null ? "" : <QRCodeComponent code={`${record.MCode || ""}|${record.BatchNo || ""}||${record.MfgDate || ""}|${record.ExpDate || ""}|${record.ProjectRefNo || ""}||${record.Grade || ""}|${record.LineNumber || ""}|1|1`} size={70} style={{ textAlign: "right" }} />
                            }
                          </div>
                        </div>
                      </td> : <td style={{ border: "1px solid #d3d3d3 ", padding: "12px 8px 12px 8px", fontSize: '13px' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{ width: '40%' }}>
                            {
                                record.MCode === "" ? "" : record.MCode === null ? "" : <QRCodeComponent code={`${record.MCode || ""}|${record.BatchNo || ""}||${record.MfgDate || ""}|${record.ExpDate || ""}|${record.ProjectRefNo || ""}||${record.Grade || ""}|${record.LineNumber || ""}|1|1`} size={70} style={{ textAlign: "left" }} />
                            }
                          </div>
                          <div className="barcode_size" style={{ overflowWrap: 'normal', width: '60%', textAlign: "right" }}>
                            <p className={record.MCode.length > 40 ? 'BreakTheWord' : ''}>{record.MCode === null ? "" : record.MCode}</p>
                            <p style={{ color: "blue" }}>({record.MDescription})</p>
                          </div>
                        </div>
                      </td>)
                    }
                    <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ", padding: "0px 4px 0px 4px", fontSize: '13px' }}>
                      {`${record.PONumber} / ${record.InvoiceNumber} `}
                    </td>
                    <td style={{ textAlign: "left", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.KitCode}
                    </td>
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.GRNNumber}
                    </td>
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.BatchNo}
                    </td>
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.SerialNo}
                    </td>
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.MfgDate}
                    </td>
                    {/* <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.ExpDate}
                    </td> */}
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 " }}>
                      {record.ProjectRefNo}
                    </td>
                    <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.MRP}
                    </td>
                    <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.Volume}
                    </td>
                    {/* <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {record.HUSize}
                    </td> */}
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {`${record.BUoM} / ${record.BUoMQty} `}
                    </td>
                    <td style={{ textAlign: "center", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {`${record.InvUoM} / ${record.InvUoMQty} `}
                    </td>
                    <td style={{ textAlign: "right", border: "1px solid #d3d3d3 ", fontSize: '13px' }}>
                      {`${record.ReceivedQty === null ? 0 : record.ReceivedQty} / ${record.InvoiceQuantity === null ? 0 : record.InvoiceQuantity} `}
                    </td>
                  </tr>
                </>
              ))}

            </>
          </table>
        </div>
      </div>
    );
  }
}
export default withTranslation()(RTReport);
