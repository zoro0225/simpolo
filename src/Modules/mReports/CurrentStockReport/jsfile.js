import React from "react"
import ReactDOM from "react-dom";
import { Row, Col, Tooltip, Pagination, Card, Empty } from 'antd';
import { pageSizeOptions } from '../../../Auth/Api/Env';
import { FileExcelOutlined, PrinterOutlined } from '@ant-design/icons';
export default class Application111 extends React.Component {
    constructor(props) {
        super();
        this.state = {
            isActive: 1,
            PageIndex: 1,
            PageSize: 25
        }
    }
    render() {
        return (
            <div>
                <h1>ReactJS Resizable Panels</h1>
                <ResizablePanels>
                    <div className='CurrenStockRow'>
                        <div className='CurrenStockCol1'>
                            <Card className='CurrenStockCard1 CurrentStockTable'>
                                <div className='Table1'>
                                    {
                                        this.props.CurrentStockReport.length !== 0 ?
                                            <Row>
                                                <Col span={24} className="">
                                                    <table className="table" style={{ tableLayout: "auto" }}>
                                                        <thead className="ant-table-thead">
                                                            <tr>
                                                                {

                                                                    this.props.CurrentStockDataKeys ?
                                                                        this.props.CurrentStockDataKeys.map((colName, i) =>
                                                                            <>
                                                                                {
                                                                                    colName === "TenantID" || colName === "MaterialMasterID" || colName === "RID" ?
                                                                                        null :
                                                                                        colName === "Available Qty." ?
                                                                                            <Tooltip title='Available Qty.'>
                                                                                                <th key={i}>Open Qty.</th>
                                                                                            </Tooltip>
                                                                                            :
                                                                                            colName === "GRNPending Qty." ?
                                                                                                <Tooltip title='GRN Pending Qty.'>
                                                                                                    <th key={i}>In Qty.</th>
                                                                                                </Tooltip>
                                                                                                :
                                                                                                colName === "Reserved Qty." ?
                                                                                                    <Tooltip title='Reserved Qty.'>
                                                                                                        <th key={i}>Out Qty.</th>
                                                                                                    </Tooltip>
                                                                                                    :
                                                                                                    <th key={i}>{colName}</th>
                                                                                }
                                                                            </>
                                                                        ) : null

                                                                }
                                                            </tr>
                                                        </thead>
                                                        <tbody className="ant-table-tbody">
                                                            {
                                                                this.props.CurrentStckData.map((rowData, i1) => {
                                                                    // 
                                                                    return (
                                                                        <tr
                                                                            style={
                                                                                this.state.isActive === i1
                                                                                    ? { backgroundColor: '#9dca9c', cursor: 'pointer' }
                                                                                    : { background: 'none', cursor: 'pointer' }
                                                                            }
                                                                            key={i1}
                                                                            onClick={(event) => this.onClickSKU(rowData, i1)}
                                                                        // onClick={() => this.toggleActive(i)}
                                                                        >
                                                                            {
                                                                                this.props.CurrentStockDataKeys ?
                                                                                    this.props.CurrentStockDataKeys.map((colName, i) => {
                                                                                        return (
                                                                                            <>
                                                                                                {
                                                                                                    colName === "TenantID" || colName === "MaterialMasterID" || colName === "RID" ?
                                                                                                        null :
                                                                                                        colName === "SKU" ?
                                                                                                            <td key={i}>
                                                                                                                <span className="CurrentStockPart" onClick={(event) => this.onClickSKU(rowData, i1)}>{rowData[colName]}</span>
                                                                                                            </td>
                                                                                                            :
                                                                                                            colName === "Available Qty." || colName === "GRNPending Qty." || colName === "Reserved Qty." ?
                                                                                                                <th key={i} className='bold_column'>{rowData[colName]}</th>
                                                                                                                :
                                                                                                                <td key={i}> {rowData[colName]}</td>
                                                                                                    // colName === "SKU" ? <td key={i}><span className="CurrentStockPart" onClick={(event) => this.showKSUModal(rowData)}>{rowData[colName]}</span></td> : <td key={i}> {rowData[colName]}</td>

                                                                                                }
                                                                                            </>
                                                                                        )
                                                                                    }
                                                                                    ) : null

                                                                            }
                                                                        </tr>
                                                                    );
                                                                })
                                                            }
                                                        </tbody>
                                                    </table>
                                                </Col>
                                            </Row>
                                            : null
                                    }
                                </div>
                                {
                                    this.props.TotalCount < 25 ? <div style={{ height: '36px' }}></div> :
                                        <Pagination
                                            total={this.props.TotalCount}
                                            defaultPageSize={this.state.PageSize}
                                            defaultCurrent={this.state.PageIndex}
                                            onChange={this.onChangePagination}
                                            pageSizeOptions={pageSizeOptions}
                                            //disabled={TotalCount < 10}
                                            showSizeChanger
                                        />
                                }
                            </Card>
                        </div>

                    </div>
                    <div className='CurrenStockRow'>
                        <div className='CurrenStockCol2'>
                            {
                                this.props.CurrentStockReport.length !== 0 ?
                                    <Card className='CurrenStockCard2 CurrentStockTable'>
                                        <div className='Table2'>
                                            {
                                                this.props.CurrentStockReport1.length !== 0 ?
                                                    <table className="table table-striped-rows" style={{ tableLayout: "auto" }}>
                                                        <thead className="currentstock-table-thead">
                                                            <tr>
                                                                <th className='ExcelIcon' onClick={() => this.export1()}>
                                                                    <Tooltip title='Excel Export'>
                                                                        <FileExcelOutlined />
                                                                    </Tooltip>
                                                                </th>
                                                                {
                                                                    this.props.CurrentStockDataKeys1 ?
                                                                        this.props.CurrentStockDataKeys1.map((colName, i) =>
                                                                            <>
                                                                                {
                                                                                    colName === "TenantID" || colName === "MaterialMasterID" || colName === "RID" || colName === "Tenant" || colName === "SKU" ?
                                                                                        null :
                                                                                        colName === "Available Qty." ?
                                                                                            <Tooltip title='Available Qty.'>
                                                                                                <th key={i}>Open Qty.</th>
                                                                                            </Tooltip>
                                                                                            :
                                                                                            colName === "GRN Pending Qty." ?
                                                                                                <Tooltip title='GRN Pending Qty.'>
                                                                                                    <th key={i}>In Qty.</th>
                                                                                                </Tooltip>
                                                                                                :
                                                                                                colName === "Reserved Qty." ?
                                                                                                    <Tooltip title='Reserved Qty.'>
                                                                                                        <th key={i}>Out Qty.</th>
                                                                                                    </Tooltip>
                                                                                                    : <th key={i}>{colName}</th>

                                                                                }
                                                                            </>
                                                                        ) : null

                                                                }
                                                                <th>Print</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="currentstock-table-tbody">
                                                            {
                                                                this.props.CurrentStckData1.map((rowData, i) => {
                                                                    // 
                                                                    return (
                                                                        <tr key={i}>
                                                                            <td></td>
                                                                            {
                                                                                this.props.CurrentStockDataKeys1 ?
                                                                                    this.props.CurrentStockDataKeys1.map((colName, i) => {
                                                                                        return (
                                                                                            <>
                                                                                                {
                                                                                                    colName === "TenantID" || colName === "MaterialMasterID" || colName === "RID" || colName === "Tenant" || colName === "SKU" ?
                                                                                                        null :
                                                                                                        colName === "Available Qty." || colName === "GRN Pending Qty." || colName === "Reserved Qty." ?
                                                                                                            <th key={i} className='bold_column'>{rowData[colName]}</th>
                                                                                                            :
                                                                                                            <td key={i}> {rowData[colName]}</td>

                                                                                                }
                                                                                            </>
                                                                                        )
                                                                                    }
                                                                                    ) : null
                                                                            }
                                                                            <td>
                                                                                <span>
                                                                                    <Tooltip placement="left" title="Print">
                                                                                        <PrinterOutlined onClick={(event) => this.showPrintModal(rowData)} />
                                                                                    </Tooltip>
                                                                                </span>
                                                                            </td>
                                                                        </tr>
                                                                    );
                                                                })
                                                            }
                                                        </tbody>
                                                    </table>
                                                    :
                                                    <div className='EmptyData'>
                                                        <Empty />
                                                    </div>
                                            }
                                        </div>
                                        {
                                            this.props.TotalCount1 < 25 ? <div style={{ height: '36px' }}></div> :
                                                <Pagination
                                                    total={this.props.TotalCount1}
                                                    defaultPageSize={this.state.PageSize}
                                                    defaultCurrent={this.state.PageIndex}
                                                    onChange={this.onChangePagination1}
                                                    pageSizeOptions={pageSizeOptions}
                                                    //disabled={TotalCount < 10}
                                                    showSizeChanger
                                                />
                                        }
                                    </Card>
                                    : null
                            }
                        </div>
                    </div>
                </ResizablePanels>
            </div>
        )
    }
}

class ResizablePanels extends React.Component {
    eventHandler = null

    constructor() {
        super()

        this.state = {
            isDragging: false,
            panels: [30, 70]
        }
    }

    componentDidMount() {
        ReactDOM.findDOMNode(this).addEventListener('mousemove', this.resizePanel)
        ReactDOM.findDOMNode(this).addEventListener('mouseup', this.stopResize)
        ReactDOM.findDOMNode(this).addEventListener('mouseleave', this.stopResize)
    }

    startResize = (event, index) => {
        this.setState({
            isDragging: true,
            currentPanel: index,
            initialPos: event.clientX
        })
    }

    stopResize = () => {
        if (this.state.isDragging) {
            console.log(this.state)
            this.setState(({ panels, currentPanel, delta }) => ({
                isDragging: false,
                panels: {
                    ...panels,
                    [currentPanel]: (panels[currentPanel] || 0) - delta,
                    [currentPanel - 1]: (panels[currentPanel - 1] || 0) + delta
                },
                delta: 0,
                currentPanel: null
            }))
        }
    }

    resizePanel = (event) => {

        if (this.state.isDragging) {
             
            const delta = event.clientX - this.state.initialPos
            this.setState({
                delta: delta
            })
        }
    }

    render() {
        const rest = this.props.children.slice(1)
        return (
            <div className="panel-container" onMouseUp={() => this.stopResize()}>
                <div className="panel" style={{ width: 'auto' }}> 
                {/* `calc(100% - ${this.state.panels[1]}%` */}
                    {this.props.children[0]}
                </div>
                {[].concat(...rest.map((child, i) => {
                    return [
                        <div onMouseDown={(e) => this.startResize(e, i + 1)}
                            key={"resizer_" + i}
                            style={this.state.currentPanel === i + 1 ? { left: this.state.delta } : {}}
                            className="resizer"></div>,
                        <div key={"panel_" + i} className="panel" style={{ width: 'auto' }}>
                            {/* this.state.panels[i + 1] */}
                            {child}
                        </div>
                    ]
                }))}
            </div>
        )
    }
}	