import { Button } from 'antd';
import InboundImports from './../../Assets/Documents/InboundImportsExcel.xlsx';
import { DownloadOutlined } from '@ant-design/icons';
export const  InwardExcelSampleTemplate =(props) => {
    // 
    return (
        <>
            <Button><a href={InboundImports} download="InboundExcel">{props.text}<DownloadOutlined /></a></Button>
        </>
    );
}