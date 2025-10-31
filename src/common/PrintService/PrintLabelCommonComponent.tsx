import React from 'react'
import { UserInfoEntity } from './../../Modules/General/Login/LoginUtils';
import { SearchOutlined, PrinterFilled } from "@ant-design/icons";
import { withTranslation } from 'react-i18next';
import { LoginStoreCreation } from '../../Modules/General/Login/LoginStore.store';
import { Button, Card, Checkbox, Col, Row, Select } from 'antd';
import { RTReportStoreCreation } from '../../Modules/mInbound/RTReport/RTReportStore.store';
import Autocomplete from '../AutoComplete/MerlinAutoComplete';
import StickyText from '../StickyText/StickyText';
import { CommonAutoCompleteServices } from '../AutoCompleteSeivices/CommonAutoCompleteServices.service';
import { t } from 'i18next';

const { Option } = Select
declare global {
    interface Window {
        printLables(cmds: string): void;
        getPrintersListManually(): void;
    }
}
interface IPrintLableObj {
    sticky_show: boolean;
    sticky_message: string;
    sticky_type: string;
    sticky_title: string;
    SecondLabelData: any
    SeriesDropdownData: any
    BoxQtyDropdownData: any
    LineNumberDropdownData: any,
    ShiftDropdownData: any,
    WAPISDropdownData: any,
    GlazedDropdownData: any,
    UnPolishedDropdownData: any,
    RectifiedDropdownData: any,
    DesignName: string
    Series: string
    BoxQty: string
    LineNumber: string
    Shift: string,
    SorterID: string
    WAPIS: string
    Glazed: string
    UnPolished: string
    Rectified: string
    LTypeID: number,
    LabelDropdownData: any,
    LabelTypeID: number,
    printdesc: string,
    PrintersDropdownData: any,
    PrinterName: string,
    PrinterIP: string
    SelectPrintType: string,
    PTypeID_Value: string
    PrintersPort: number
    PTypeID: number;
    P_PrintQty: number
    selectedColumns: any
    isSecondaryLabelprint: boolean
}

class PrintLabelCommonComponent extends React.Component<any, IPrintLableObj> {
    UserInfo: UserInfoEntity;
    CommonAutocompleteServiceobj: CommonAutoCompleteServices;
    constructor(props: any) {
        super(props);
        const { jwtToken } = LoginStoreCreation;
        this.CommonAutocompleteServiceobj = new CommonAutoCompleteServices();
        this.UserInfo = JSON.parse(jwtToken);
        this.state = {
            SecondLabelData: [],
            SeriesDropdownData: [],
            BoxQtyDropdownData: [],
            LineNumberDropdownData: [],
            ShiftDropdownData: [],
            WAPISDropdownData: [],
            GlazedDropdownData: [],
            UnPolishedDropdownData: [],
            RectifiedDropdownData: [],
            sticky_show: false,
            sticky_message: "",
            sticky_type: "",
            sticky_title: "",
            DesignName: '',
            Series: '',
            BoxQty: '',
            LineNumber: '',
            Shift: '',
            SorterID: '',
            WAPIS: '',
            Glazed: '',
            UnPolished: '',
            Rectified: '',
            LTypeID: 0,
            LabelDropdownData: [],
            LabelTypeID: 0,
            P_PrintQty: 0,
            printdesc: '',
            PrintersDropdownData: [],
            PrinterName: "",
            PrinterIP: "0",
            SelectPrintType: "Use Default Printer",
            PTypeID_Value: "1",
            PrintersPort: 0,
            PTypeID: 0,
            selectedColumns: [],
            isSecondaryLabelprint: false
        }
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
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show });
    }
    SeriesAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table
        if (temp.length) {
            this.setState({ ...this.state, SeriesDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectSeries = (data: any) => {
        this.setState({ Series: data[0].value });
    }
    BoxQtyAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table1
        if (temp.length) {
            this.setState({ ...this.state, BoxQtyDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectBoxQty = (data: any) => {
        this.setState({ BoxQty: data[0].value });
    }
    LineNumberAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table2
        if (temp.length) {
            this.setState({ ...this.state, LineNumberDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectLineNumber = (data: any) => {
        this.setState({ LineNumber: data[0].value });
    }
    ShiftAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table3
        if (temp.length) {
            this.setState({ ...this.state, ShiftDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectShift = (data: any) => {
        this.setState({ Shift: data[0].value });
    }
    WAPISAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table4
        if (temp.length) {
            this.setState({ ...this.state, WAPISDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectWAPIS = (data: any) => {
        this.setState({ WAPIS: data[0].value });
    }
    GlazedAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table5
        if (temp.length) {
            this.setState({ ...this.state, GlazedDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectGlazed = (data: any) => {
        this.setState({ Glazed: data[0].value });
    }
    UnPolishedAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table6
        if (temp.length) {
            this.setState({ ...this.state, UnPolishedDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectUnPolished = (data: any) => {
        this.setState({ UnPolished: data[0].value });
    }
    RectifiedAutoComplete = async () => {
        let temp: any = this.state.SecondLabelData?.Table7
        if (temp.length) {
            this.setState({ ...this.state, RectifiedDropdownData: temp });
        }
        else {
            this.stickyText(true, 'warning', 'Warning', "No Data found");
            return false;
        }
    }
    onSelectRectified = (data: any) => {
        this.setState({ Rectified: data[0].value });
    }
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
                printdesc: ""
            });
        }
        let LableDropdownEntityObject = {
        };
        const res: any = await this.CommonAutocompleteServiceobj.getBarCodeLabelDropdownService(LableDropdownEntityObject);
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
    onSelectLabel1 = (data: any[]) => {
        this.setState({ LabelTypeID: data[0].key, printdesc: data[0].value });
    };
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
    handleChange = (e: any) => {
        var input = e.target.value.replace(/ +/g, ' ');
        if (input === ' ') {
            input = '';
        }
        else {
            this.setState({ ...this.state, [e.target.name]: input, sticky_show: false })
        }
    }
    handleChangeQty = (e: any) => {
        const re = /^([1-9][0-9]*)$/;
        if (re.test(e.target.value)) {
            var ReturnQty = Number(e.target.value);
            this.setState({ ...this.state, [e.target.name]: ReturnQty, sticky_show: false });
        }
        else {
            this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
        }
    }
    handlePrint = () => {
        // if (this.state.DesignName === null || this.state.DesignName === undefined || this.state.DesignName === "") {
        //     this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please enter Tile Name" });
        //     return false;
        // }
        if ((this.props.Is2ndLabelDataRequired !== 1 || this.props.Is2ndLabelDataRequired === undefined) && !this.state.isSecondaryLabelprint) {
            if (this.state.Series === null || this.state.Series === undefined || this.state.Series === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Series" });
                return false;
            }
            if (this.state.BoxQty === null || this.state.BoxQty === undefined || this.state.BoxQty === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Box Qty." });
                return false;
            }
            if (this.state.LineNumber === null || this.state.LineNumber === undefined || this.state.LineNumber === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Line number" });
                return false;
            }
            if (this.state.Shift === null || this.state.Shift === undefined || this.state.Shift === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Shift time" });
                return false;
            }
            if (this.state.SorterID === null || this.state.SorterID === undefined || this.state.SorterID === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please enter Shorter ID" });
                return false;
            }
            if (this.state.WAPIS === null || this.state.WAPIS === undefined || this.state.WAPIS === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select WAPIS" });
                return false;
            }
            if (this.state.Glazed === null || this.state.Glazed === undefined || this.state.Glazed === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Glazed" });
                return false;
            }
            if (this.state.UnPolished === null || this.state.UnPolished === undefined || this.state.UnPolished === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select UnPolished" });
                return false;
            }
            if (this.state.Rectified === null || this.state.Rectified === undefined || this.state.Rectified === "") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Rectified" });
                return false;
            }
        }
        if (this.state.PTypeID === 2) {
            if (this.state.PrinterIP === "0") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Printer" });
                return false;
            }
        }
        if (this.state.PTypeID === 3) {
            if (this.state.PrinterIP === "0") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please enter Printer IP Address" });
                return false;
            }
            if (this.state.PrintersPort === 0) {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please enter Printer Port Number" });
                return false;
            }
        }
        if (this.state.PTypeID === 4) {
            const PrinterValue: any = document.getElementById('lstPrinters');
            if (PrinterValue.value === "List of Printers") {
                this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: "Please select Printer" });
                return false;
            }
        }
        if (this.state.LabelTypeID === 0) {
            this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: `${this.props.t('RTReport_StickyMsg.Please_select_label_type')}` });
            return false;
        }
        if (this.state.P_PrintQty === 0 && this.props.IsPrintQtyRequired === 1) {
            this.props.handleError({ visible: true, Type: 'warning', Types: 'Warning', message: `${this.props.t('CurrentStockReport_StickyMsg.Please_enter_print_quantity')}` });
            return false;
        }
        else {
            let data = {
                DesignName: this.state.DesignName,
                Series: this.state.Series,
                BoxQty: this.state.BoxQty,
                LineNumber: this.state.LineNumber,
                Shift: this.state.Shift,
                SorterID: this.state.SorterID,
                WAPIS: this.state.WAPIS,
                Glazed: this.state.Glazed,
                UnPolished: this.state.UnPolished,
                Rectified: this.state.Rectified
            }
            let printerData = {
                LabelTypeID: this.state?.LabelTypeID.toString(),
                PrinterIP: this.state.PrinterIP.toString(),
                PrinterName: this.state.PrinterName,
                PTypeID: this.state.PTypeID,
                PrintersPort: this.state.PrintersPort,
                P_PrintQty: this.state.P_PrintQty.toString(),
                isSecondaryLabelprint: this.state.isSecondaryLabelprint ? 1 : 0
            }
            this.props.onPrint(data, printerData);
            this.setState({ ...this.state, DesignName: '', Series: '', BoxQty: '', LineNumber: '', Shift: '', SorterID: '', WAPIS: '', Glazed: '', UnPolished: '', Rectified: '', PTypeID: 0, SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "", PrintersDropdownData: [], printdesc: "", LabelTypeID: 0, LabelDropdownData: [], P_PrintQty: 0, selectedColumns: [] });
        }
    }
    handleChange1 = (e: any, key: any, label: any) => {
        const isChecked = e.target.checked;
        let updatedColumns = [...this.state.selectedColumns];
        if (isChecked) {
            updatedColumns.push({ key, label });
        } else {
            updatedColumns = updatedColumns.filter(item => item.key !== key);
        }
        this.setState({
            ...this.state,
            selectedColumns: updatedColumns
        });
    };
    handleLabeltypeCheck = (e: any) => {
        this.setState({
            ...this.state,
            isSecondaryLabelprint: e.target.checked
        });
    };
    componentDidMount = async () => {
        this.setState({ ...this.state, DesignName: '', Series: '', BoxQty: '', LineNumber: '', Shift: '', SorterID: '', WAPIS: '', Glazed: '', UnPolished: '', Rectified: '', PTypeID: 0, SelectPrintType: `${this.props.t('MaterialMasterList_StickyMsg.Use_Default_Printer')}`, sticky_show: false, PrintersPort: 0, PrinterIP: "0", PrinterName: "", PrintersDropdownData: [], printdesc: "", LabelTypeID: 0, LabelDropdownData: [], P_PrintQty: 0, selectedColumns: [] });
        const res: any = await this.CommonAutocompleteServiceobj.GetSecondLabelInputs('')
        var SecondLabelData = JSON.parse(res.data.result);
        this.setState({ ...this.state, SecondLabelData });
    }
    render() {
        const { SecondLabelData } = this.state;
        return (
            <div>
                {/* <Card> */}
                <Row gutter={16}>
                    <Col span={24}>
                        <Checkbox onChange={(e: any) => this.handleLabeltypeCheck(e)}>Second Label</Checkbox>
                    </Col>
                </Row>
                {this.props.Is2ndLabelDataRequired !== 1 && !this.state.isSecondaryLabelprint ?
                    <Row gutter={16}>
                        {SecondLabelData?.Table8 && SecondLabelData.Table8.length > 0 ? (
                            Object.entries(SecondLabelData.Table8[0]).map(([key, label], index) => (
                                <Col key={key} span={6}>
                                    <Checkbox
                                        value={key}
                                        onChange={(e) => this.handleChange1?.(e, key, label)}
                                        defaultChecked={false} // You can replace this with your logic
                                        disabled={false} // Set conditionally if needed
                                        style={{ paddingRight: "5px" }}
                                    >
                                        {label}
                                    </Checkbox>
                                </Col>
                            ))
                        ) : null}
                    </Row>
                    : <></>
                }
                <Row gutter={16}>
                    {/* <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <input type="text" required
                                name="DesignName"
                                autoComplete="off"
                                onChange={this.handleChange}
                                value={this.state.DesignName || ""}
                            />
                            <label>Tile Name</label>
                            <span className="required-label"></span>
                        </div>
                    </Col> */}
                    {this.props.Is2ndLabelDataRequired !== 1 && !this.state.isSecondaryLabelprint ?
                        <>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Series') ?
                                        <>
                                            <input type="text" required
                                                name="Series"
                                                onChange={this.handleChange}
                                            />
                                            <label>Series</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.SeriesDropdownData}
                                                onValueSelect={this.onSelectSeries}
                                                defaultValue={this.state.Series || ""}
                                                AutocompleteOnChange={this.SeriesAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.Series}
                                                label='Series'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Qty.Box') ?
                                        <>
                                            <input type="text" required
                                                name="BoxQty"
                                                onChange={this.handleChange}
                                            />
                                            <label>Qty.Box</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.BoxQtyDropdownData}
                                                onValueSelect={this.onSelectBoxQty}
                                                defaultValue={this.state.BoxQty || ""}
                                                AutocompleteOnChange={this.BoxQtyAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.BoxQty}
                                                label='Qty.Box'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Line Number') ?
                                        <>
                                            <input type="text" required
                                                name="LineNumber"
                                                onChange={this.handleChange}
                                            />
                                            <label>Line Number</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.LineNumberDropdownData}
                                                onValueSelect={this.onSelectLineNumber}
                                                defaultValue={this.state.LineNumber || ""}
                                                AutocompleteOnChange={this.LineNumberAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.LineNumber}
                                                label='Line Number'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Shift Time') ?
                                        <>
                                            <input type="text" required
                                                name="Shift"
                                                onChange={this.handleChange}
                                            />
                                            <label>Shift Time</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.ShiftDropdownData}
                                                onValueSelect={this.onSelectShift}
                                                defaultValue={this.state.Shift || ""}
                                                AutocompleteOnChange={this.ShiftAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.Shift}
                                                label='Shift Time'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    <input type="text" required
                                        name="SorterID"
                                        autoComplete="off"
                                        maxLength={12}
                                        onChange={this.handleChange}
                                        value={this.state.SorterID || ""}
                                    />
                                    <label>Sorter ID:</label>
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'WAPIS') ?
                                        <>
                                            <input type="text" required
                                                name="WAPIS"
                                                onChange={this.handleChange}
                                            />
                                            <label>WAPIS</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.WAPISDropdownData}
                                                onValueSelect={this.onSelectWAPIS}
                                                defaultValue={this.state.WAPIS || ""}
                                                AutocompleteOnChange={this.WAPISAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.WAPIS}
                                                label='WAPIS'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Glazed') ?
                                        <>
                                            <input type="text" required
                                                name="Glazed"
                                                onChange={this.handleChange}
                                            />
                                            <label>Glazed</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.GlazedDropdownData}
                                                onValueSelect={this.onSelectGlazed}
                                                defaultValue={this.state.Glazed || ""}
                                                AutocompleteOnChange={this.GlazedAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.Glazed}
                                                label='Glazed'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'UnPolished') ?
                                        <>
                                            <input type="text" required
                                                name="UnPolished"
                                                onChange={this.handleChange}
                                            />
                                            <label>UnPolished</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.UnPolishedDropdownData}
                                                onValueSelect={this.onSelectUnPolished}
                                                defaultValue={this.state.UnPolished || ""}
                                                AutocompleteOnChange={this.UnPolishedAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.UnPolished}
                                                label='UnPolished'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                            <Col className="gutter-row" span={6}>
                                <div className="divFlex">
                                    {this.state.selectedColumns.some((selected: any) => selected.label === 'Rectified') ?
                                        <>
                                            <input type="text" required
                                                name="Rectified"
                                                onChange={this.handleChange}
                                            />
                                            <label>Rectified</label>
                                        </> :
                                        <>
                                            <Autocomplete
                                                options={this.state.RectifiedDropdownData}
                                                onValueSelect={this.onSelectRectified}
                                                defaultValue={this.state.Rectified || ""}
                                                AutocompleteOnChange={this.RectifiedAutoComplete}
                                                aPICallRequired={true}
                                                PrefixMinLenght={0}
                                                key={this.state.Rectified}
                                                label='Rectified'
                                            />
                                            <SearchOutlined className="Icon_Align" />
                                        </>}
                                    <span className="required-label"></span>
                                </div>
                            </Col>
                        </>
                        : null
                    }
                    <Col className="gutter-row" span={6}>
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
                            <Col className="gutter-row" span={6}>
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
                            <Col className="gutter-row" span={6}>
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
                            <Col className="gutter-row" span={6}>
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
                            <Col className="gutter-row" span={6}>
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
                    <Col className="gutter-row" span={6}>
                        <div className="divFlex">
                            <Autocomplete
                                options={this.state.LabelDropdownData}
                                onValueSelect={this.onSelectLabel1}
                                defaultValue={this.state.printdesc}
                                AutocompleteOnChange={this.LBAutoComplete}
                                aPICallRequired={true}
                                PrefixMinLenght={0}
                                key={this.state.printdesc}
                                label={t('RTReport.Label_Type')}
                            />
                            <SearchOutlined className="Icon_Align" />
                            <span className="required-label"></span>
                        </div>
                    </Col>
                    {this.props.IsPrintQtyRequired === 1 ?
                        <Col className="gutter-row" span={6}>
                            <div className="divFlex">
                                <input
                                    type="text"
                                    required
                                    autoComplete='off'
                                    name="P_PrintQty"
                                    value={this.state.P_PrintQty === 0 ? "" : this.state.P_PrintQty}
                                    onChange={(e) => { this.handleChangeQty(e) }}
                                />
                                <label>Print Qty</label>
                                <span className="required-label"></span>
                            </div>
                        </Col>
                        : <></>}
                        <Col className="gutter-row button-alignment " span={24}>
                        <div className="NavBar">
                            <Button onClick={() => this.handlePrint()}>Print <PrinterFilled />
                            </Button>
                        </div>
                    </Col>
                </Row>
                {/* </Card> */}
            </div>
        )
    }
}
export default withTranslation()(PrintLabelCommonComponent)
