import { Col, Popover, Row } from 'antd';
import { Component } from 'react'
import openBoxFilledActive from '../../../Assets/Images/open-box-filled-active.png';
import openBoxFilledInActive from '../../../Assets/Images/open_box_filled_inactive.png';
import doNotDropActive from '../../../Assets/Images/do-not-drop-filled-active.png';
import doNotDropInActive from '../../../Assets/Images/do_not_drop_filled_inactive.png';
import ExerciseInActive from '../../../Assets/Images/exercise_filled_inactive.png';
import ExerciseActive from '../../../Assets/Images/exercise-filled-active.png';
import { withTranslation } from 'react-i18next';

interface IState {
    data: any;
    FilterData: string;
    black: boolean;
}
class Bincomponent extends Component<any, IState>{
    constructor(props: any) {
        super(props)
        this.state = {
            data: [],
            FilterData: "",
            black: false,
        }
    }
    selectButton = (binData: any) => {
        this.setState({ black: !this.state.black })
        this.props.sendData(binData)
    }
    componentDidMount() {
        // this.setState({black: !this.state.black})
    }
    // export = async (BinRowData: any[]) => {
    //     var tempData = [];
    //     for (var x = 0; x < BinRowData.length; x++) {
    //         tempData.push({
    //             "SKU": BinRowData[x][0],
    //             "SKU Description": BinRowData[x][6],
    //             "SLoc": BinRowData[x][5],
    //             "Avl Qty": BinRowData[x][2],
    //             "In OnHold": BinRowData[x][3],
    //             "Out OnHold": BinRowData[x][4]
    //         })
    //     }
    //     const workSheet = XLSX.utils.json_to_sheet(tempData);
    //     const workBook = XLSX.utils.book_new()
    //     var len = Object.keys(tempData[0]).length + 65;
    //     for (let i = 65; i < len; i++) {
    //         workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
    //     }
    //     workSheet['!cols'] = [{ width: 30 }, { width: 60 }, { width: 15 }, { width: 15 }, { width: 25 }, { width: 25 }];
    //     XLSX.utils.book_append_sheet(workBook, workSheet, "Bin Data")
    //     XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
    //     XLSX.writeFile(workBook, `${this.props.data.FullLocation}.xlsx`)

    // }
    render() {
        var spanbinclass = "";
        //let btn_class = this.props.data.bindata ? "blackButton" : "";
        let btn_class = this.state.black ? "blackButton" : "";
        var BinData = this.props.data.bindata.split("#");
        var BinRowData: any = [];

        for (var i = 0; i < BinData.length; i++) {
            BinData[i] = BinData[i].replace(/@@@/g, '@');
            BinRowData[i] = BinData[i].split("@");
        }
        if (this.props.FilterDataType === 1) {
            if (this.props.TenantID === Number(this.props.data.TenantID) && this.props.TenantID !== 0) {
                spanbinclass = "TenantFilter";
            }
        }
        else if (this.props.FilterDataType === 2) {
            for (var j = 0; j < BinData.length; j++) {
                // BinData[j] = BinData[i].replace(/@@@/g, '@');
                // BinRowData[j] = BinData[i].split("@");
                var MCode = BinRowData[j][0].replace(/^ /, '');//replace(/ /g, "")
                if (this.props.MCode === MCode && this.props.MCode !== "") {
                    spanbinclass = "TenantFilter";
                }
            }
        }
        else {
            spanbinclass = "";
        }
        BinRowData.sort((a: any, b: any) => Number(a.BinName) - Number(b.BinName));
        let IsFastMoving = this.props.data.IsFastMoving === 1 || this.props.data.IsFastMoving === true ? <img src={ExerciseActive} alt="" /> : <img src={ExerciseInActive} alt="" />;
        let IsMixedMaterialOK = this.props.data.IsMixedMaterialOK === 1 || this.props.data.IsMixedMaterialOK === true ? <img src={doNotDropActive} alt="" /> : <img src={doNotDropInActive} alt="" />;
        let IsQuarantine = this.props.data.IsQuarantine === 1 || this.props.data.IsQuarantine === true ? <img src={openBoxFilledActive} alt="" /> : <img src={openBoxFilledInActive} alt="" />;
        //   
        return (
            <Popover placement="right" content={
                <Row>
                    <Col>
                        <div className="LocationImage"> {IsFastMoving} </div>
                        <div className="LocationImage"> {IsMixedMaterialOK} </div>
                        <div className="LocationImage"> {IsQuarantine} </div>
                    </Col>
                    <Col>
                        <div style={{ height: '200px', overflowY: 'scroll' }}>
                            {/* {
                                (BinRowData[0].length !== 1) ?
                                    <Button style={{ float: 'right' }} onClick={() => this.export(BinRowData)} >Export<DownloadOutlined /></Button>
                                    :
                                    ""
                            } */}

                            <table className="table" style={{ tableLayout: "auto" }}>
                                <thead className="ant-table-thead">
                                    <tr>
                                        <th>S. No.</th>
                                        <th>{this.props.t('LocationManger.SKU')}</th>
                                        <th>{this.props.t('LocationManger.Tenant')}</th>
                                        <th>{this.props.t('LocationManger.SLoc')}</th>
                                        <th>{this.props.t('LocationManger.Avl_Qty')}</th>
                                        <th>GRN Pending</th>
                                        <th>Reserved Stock</th>
                                    </tr>
                                </thead>
                                <tbody className="ant-table-tbody">
                                    {
                                        BinRowData[0].length !== 1 ? BinRowData.map((item: any, index: any) => (
                                            <tr>
                                                <td key={index}>{index + 1}</td>
                                                <td key={index}>{item[0]}<br /> ( <span className="ant-table-item ant-table-item-desc"> {item[1]}</span> )</td >
                                                <td key={index}>{item[7]}</td>
                                                <td key={index}>{item[6]}</td>
                                                <td key={index}>{item[3]}</td>
                                                <td key={index}>{item[4]}</td>
                                                <td key={index}>{item[5]}</td>
                                            </tr>
                                        ))
                                            :
                                            <tr><span className=""> {" "}</span></tr>
                                    }
                                </tbody>
                            </table>
                            {BinRowData[0].length !== 1 ? "" :
                                <div className='NoDataFoundLM'><span> {this.props.t('LocationManger.No_Found')} </span></div>
                            }
                        </div>
                        <span className="ant-table-down">{this.props.t('LocationManger.Bin_Replenishment_Data')}</span>
                        <table className="table" style={{ tableLayout: "auto" }}>
                            <thead className="ant-table-thead">
                                <tr>
                                    <th>S. No.</th>
                                    <th>{this.props.t('LocationManger.SKU')}</th>
                                    <th>{this.props.t('LocationManger.Min')}</th>
                                    <th>{this.props.t('LocationManger.Max')}</th>
                                    <th>{this.props.t('LocationManger.Vol')}</th>
                                    <th>{this.props.t('LocationManger.Weight')}</th>
                                </tr>
                            </thead>
                            <tbody className="ant-table-tbody">
                                {

                                }
                            </tbody>
                        </table>
                        <span className="ant-table-down1">{this.props.t('LocationManger.Supplier')}</span>
                    </Col>
                </Row>
            }
                title={<><span className="ant-table-header">
                    {this.props.data.FullLocation}<span style={{ marginLeft: 20, marginRight: 10,/* color: '#ffa500',*/ float: 'right' }}>Bin Capacity : {this.props?.data?.CapacityPerBin}</span>
                    {/* <> <ShoppingCartOutlined style={{ float: 'right' }} /></> */}
                </span></>}
            >
                {/* {
                    this.props.data.flag === "1" ?
                        <button
                            data-id={this.props.data.TenantID}
                            key={this.props.data.FullLocation}
                            className={BinRowData[0].length !== 1 ? `LMB_Y ${spanbinclass} ${btn_class}` : `LMB_N ${spanbinclass} ${btn_class}`}
                            onClick={() => this.selectButton(this.props.data)}
                        >
                            {this.props.data.BinName}
                        </button>
                        :
                        <button style={{ visibility: 'hidden' }}
                            data-id={this.props.data.TenantID}
                            key={this.props.data.FullLocation}
                            className={BinRowData[0].length !== 1 ? `LMB_Y ${spanbinclass} ${btn_class}` : `LMB_N ${spanbinclass} ${btn_class}`}
                            onClick={() => this.selectButton(this.props.data)}
                        >
                            {this.props.data.BinName}
                        </button>
                } */}
                <button
                            data-id={this.props.data.TenantID}
                            key={this.props.data.FullLocation}
                            className={BinRowData[0].length !== 1 ? `LMB_Y ${spanbinclass} ${btn_class}` : `LMB_N ${spanbinclass} ${btn_class}`}
                            onClick={() => this.selectButton(this.props.data)}
                        >
                            {this.props.data.BinName}
                        </button>
                

            </Popover>
        )
    }
}
export default withTranslation()(Bincomponent)