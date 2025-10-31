import React from 'react';
import { Excel } from '../../../Auth/Api/Env';
import XLSX from 'xlsx-color';
import StickyText from '../../../common/StickyText/StickyText';
import { Content } from 'antd/lib/layout/layout';
import { observer } from 'mobx-react';
import { ErrorDetails } from './ErrorUtils';
import { ErrorNewStore } from './ErrorStore.store';

@observer
export default class Error extends React.Component<any, ErrorDetails> {
    ExcelDownloadEntityObject: any = [];
    constructor(props: any) {
        super(props);
        this.state = {
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: '',
        }
    }
    Export = async () => {
        this.ExcelDownloadEntityObject = {
            // "POHeaderID": Number(this.props.match.params.poid)
        }
        const res: any = await ErrorNewStore.ErrorExportStore(this.ExcelDownloadEntityObject);
        // 
        if (res === 1) {
            this.stickyText(true, 'warning', 'Warning', 'No items found to download excel');
        }
        else {
            if (res.length) {
                const workSheet = XLSX.utils.json_to_sheet(res);
                const workBook = XLSX.utils.book_new()
                var len = Object.keys(res[0]).length + 65;
                for (let i = 65; i < len; i++) {
                    workSheet[`${String.fromCharCode(i)}1`].s = { fill: { patternType: "solid", fgColor: { rgb: Excel.ExcelHeaderBGColor } }, font: { bold: true } }
                }
                workSheet['!cols'] = [{ width: 10 }, { width: 30 }, { width: 12 }, { width: 13 },
                { width: 10 }, { width: 10 }, { width: 140 }, { width: 13 }, { width: 220 }];
                XLSX.utils.book_append_sheet(workBook, workSheet, "Error")
                XLSX.write(workBook, { bookType: "xlsx", type: "binary" })
                XLSX.writeFile(workBook, "Error.xlsx")
            }
            else {
                this.stickyText(true, 'warning', 'Warning', 'No data')
            }
        }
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
    public render() {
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
                        <button onClick={() => this.Export()}>Export</button>
                    </div>
                </Content>
            </div>
        );
    }
}